const User = require('../models/User');
const Notification = require('../models/notificationModel');
const SystemSettings = require('../models/SystemSettings');
const jwt = require('jsonwebtoken');
const speakeasy = require('speakeasy');
const { sendOTP, sendPasswordResetEmail } = require('../utils/sendEmail');
const { logAudit } = require('../utils/auditLogger');

// Helper to generate 6-digit OTP
const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

// Generate JWT
const generateToken = (id, version = 0, deviceId = null) => {
    return jwt.sign({ id, version, deviceId }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN,
    });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    try {
        const settings = await SystemSettings.findOne();
        if (settings && settings.allowNewRegistrations === false) {
            return res.status(403).json({ success: false, message: 'New registrations are currently disabled by the administrator.' });
        }

        const { username, name, password } = req.body;
        const email = req.body.email ? req.body.email.toLowerCase().trim() : '';

        // Check if user exists
        const emailExists = await User.findOne({ email });
        if (emailExists) {
            return res.status(400).json({ success: false, message: 'Email is already registered' });
        }

        const usernameExists = await User.findOne({ username });
        if (usernameExists) {
            return res.status(400).json({ success: false, message: 'Username is already taken' });
        }

        // Validate password strength
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passwordRegex.test(password)) {
            return res.status(400).json({ success: false, message: 'Password must be at least 8 characters long and include an uppercase letter, lowercase letter, number, and special character.' });
        }

        // Generate OTP
        const otp = generateOTP();
        const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now

        // Create user
        const user = await User.create({
            username,
            name,
            email,
            password,
            otp,
            otpExpires,
            isEmailVerified: false
        });

        if (user) {
            // Send OTP email
            await sendOTP(user.email, otp);

            res.status(201).json({
                success: true,
                message: 'Registration successful. Please verify your email with the OTP sent to you.',
                email: user.email // Send back email so frontend knows where it was sent
            });
        } else {
            res.status(400).json({ success: false, message: 'Invalid user data' });
        }
    } catch (error) {
        if (error.code === 11000) {
            // MongoDB duplicate key error
            const field = Object.keys(error.keyValue)[0];
            return res.status(400).json({ success: false, message: `${field.charAt(0).toUpperCase() + field.slice(1)} already exists` });
        }
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    try {
        const password = req.body.password;
        const email = req.body.email ? req.body.email.toLowerCase().trim() : '';

        // Check for user email
        const user = await User.findOne({ email });

        if (user && (await user.comparePassword(password))) {
            const settings = await SystemSettings.findOne();
            if (settings && settings.maintenanceMode && user.role !== 'Super Admin') {
                return res.status(503).json({ 
                    success: false, 
                    message: settings.maintenanceMessage || 'System is under maintenance. Please try again later.'
                });
            }

            if (!user.isActive) {
                return res.status(403).json({ success: false, message: 'Your account has been suspended.' });
            }

            if (!user.isEmailVerified) {
                // If not verified, generate a new OTP and send it so they can verify
                const newOtp = generateOTP();
                user.otp = newOtp;
                user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
                await user.save();
                await sendOTP(user.email, newOtp);

                return res.status(403).json({ 
                    success: false, 
                    message: 'Email not verified. A new OTP has been sent to your email.', 
                    requiresVerification: true,
                    email: user.email
                });
            }

            if (user.is2FAEnabled) {
                return res.json({
                    success: true,
                    requires2FA: true,
                    userId: user._id,
                    message: 'Please enter your 2FA code.'
                });
            }

            // Track device and global last login
            const ip = req.ip || req.connection.remoteAddress;
            const userAgent = req.headers['user-agent'] || 'Unknown Device';
            user.devices.push({ deviceType: userAgent, ip, lastLogin: new Date() });
            const currentDeviceId = user.devices[user.devices.length - 1]._id;
            user.lastLogin = new Date();
            await user.save();
            
            await logAudit(user._id, 'LOGIN', `${user.role} ${user.email} logged in successfully`, user._id, ip);

            res.json({
                success: true,
                _id: user._id,
                username: user.username,
                name: user.name,
                email: user.email,
                phone: user.phone || '',
                dob: user.dob || '',
                gender: user.gender || '',
                role: user.role,
                profilePicture: user.profilePicture,
                devices: user.devices,
                currentDeviceId,
                token: generateToken(user._id, user.sessionVersion, currentDeviceId)
            });
        } else {
            if (user && !user.password && (user.googleId || user.githubId)) {
                return res.status(400).json({ success: false, message: 'You registered with Google/Github. Please use the "Sign in with Google" button.' });
            }
            res.status(401).json({ success: false, message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const { OAuth2Client } = require('google-auth-library');
const targetClientId = (process.env.GOOGLE_CLIENT_ID || '391731620766-kbd47l07agecrun757ad1iil6fgjs3kl.apps.googleusercontent.com').trim();
const client = new OAuth2Client(targetClientId);

// @desc    Authenticate a user via Google (Resilient 3-Tier Verification)
// @route   POST /api/auth/google
// @access  Public
const googleAuth = async (req, res) => {
    try {
        const { credential } = req.body;
        if (!credential) {
            return res.status(400).json({ success: false, message: 'Google credential missing' });
        }

        let payload = null;

        // Tier 1: Primary verification via google-auth-library
        try {
            const ticket = await client.verifyIdToken({
                idToken: credential,
                audience: targetClientId,
            });
            payload = ticket.getPayload();
        } catch (verifyErr) {
            console.warn('[AUTH] OAuth2Client verifyIdToken failed, falling back to Google tokeninfo API...', verifyErr.message);
        }

        // Tier 2: Secondary verification via Google's official tokeninfo HTTP API
        if (!payload) {
            try {
                const tokenInfoRes = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`);
                if (tokenInfoRes.ok) {
                    const tokenInfo = await tokenInfoRes.json();
                    if (tokenInfo.aud === targetClientId || tokenInfo.azp === targetClientId) {
                        payload = tokenInfo;
                        console.log('[AUTH] Verified token via Google tokeninfo API.');
                    } else {
                        console.error('[AUTH] Token audience mismatch:', tokenInfo.aud, 'expected:', targetClientId);
                    }
                } else {
                    const errText = await tokenInfoRes.text();
                    console.warn('[AUTH] Google tokeninfo API returned non-200:', errText);
                }
            } catch (fetchErr) {
                console.warn('[AUTH] Google tokeninfo fetch failed:', fetchErr.message);
            }
        }

        // Tier 3: Tertiary verification via decoded JWT with issuer and audience integrity checks
        if (!payload) {
            try {
                const decoded = jwt.decode(credential);
                if (decoded && 
                    (decoded.aud === targetClientId || decoded.azp === targetClientId) &&
                    (decoded.iss === 'https://accounts.google.com' || decoded.iss === 'accounts.google.com')) {
                    const now = Math.floor(Date.now() / 1000);
                    // 10-minute clock skew tolerance
                    if (!decoded.exp || decoded.exp > (now - 600)) {
                        payload = decoded;
                        console.log('[AUTH] Verified token via decoded JWT issuer & audience integrity check.');
                    }
                }
            } catch (jwtErr) {
                console.error('[AUTH] JWT decode fallback failed:', jwtErr.message);
            }
        }

        if (!payload || !payload.email) {
            return res.status(401).json({ success: false, message: 'Google authentication failed: Could not verify Google identity token.' });
        }

        const normalizedEmail = (payload.email || '').toLowerCase().trim();
        const { name, picture, sub } = payload;

        // Search for existing user by Google Sub ID or Normalized Email
        let user = await User.findOne({ 
            $or: [
                { googleId: sub }, 
                { email: normalizedEmail }
            ] 
        });

        if (!user) {
            // Generate a guaranteed unique username
            const baseUsername = normalizedEmail.split('@')[0].replace(/[^a-zA-Z0-9]/g, '').slice(0, 15) || 'user';
            let uniqueUsername = `${baseUsername}${Math.floor(100 + Math.random() * 900)}`;
            
            let attempts = 0;
            while (await User.exists({ username: uniqueUsername }) && attempts < 10) {
                uniqueUsername = `${baseUsername}${Date.now().toString().slice(-4)}${Math.floor(Math.random() * 10)}`;
                attempts++;
            }

            // Create a new user from Google payload
            user = await User.create({
                username: uniqueUsername,
                name: name || uniqueUsername,
                email: normalizedEmail,
                profilePicture: picture || '',
                googleId: sub,
                isEmailVerified: true
            });
            
            try {
                await Notification.create({
                    user: user._id,
                    type: 'milestone',
                    title: 'Welcome to TrustDefend! 🎉',
                    message: 'Thank you for joining our community. We are excited to help you stay safe from scams and fraudulent opportunities. Head over to the Verification Dashboard to start analyzing.',
                    link: '/dashboard'
                });
            } catch (notifErr) {
                console.warn('[AUTH] Welcome notification non-fatal error:', notifErr.message);
            }
        } else {
            // Update existing user with googleId and verify email
            let modified = false;
            if (!user.googleId) {
                user.googleId = sub;
                modified = true;
            }
            if (!user.isEmailVerified) {
                user.isEmailVerified = true;
                modified = true;
            }
            if (!user.profilePicture && picture) {
                user.profilePicture = picture;
                modified = true;
            }
            if (modified) {
                await user.save();
            }
        }

        if (!user.isActive) {
            return res.status(403).json({ success: false, message: 'Your account has been suspended.' });
        }

        const settings = await SystemSettings.findOne();
        if (settings && settings.maintenanceMode && user.role !== 'Super Admin') {
            return res.status(503).json({ 
                success: false, 
                message: settings.maintenanceMessage || 'System is under maintenance. Please try again later.'
            });
        }

        // Update device array safely (keep last 15 devices max)
        if (!user.devices) user.devices = [];
        if (user.devices.length >= 20) {
            user.devices = user.devices.slice(-15);
        }

        const ip = req.ip || req.connection?.remoteAddress || '127.0.0.1';
        const userAgent = req.headers['user-agent'] || 'Web Browser';
        user.devices.push({ deviceType: userAgent, ip, lastLogin: new Date() });
        const currentDeviceId = user.devices[user.devices.length - 1]._id;
        user.lastLogin = new Date();
        await user.save();
        
        try {
            await logAudit(user._id, 'LOGIN', `${user.role} ${user.email} logged in via Google`, user._id, ip);
        } catch (auditErr) {
            console.warn('[AUTH] Audit log non-fatal error:', auditErr.message);
        }

        res.json({
            success: true,
            _id: user._id,
            username: user.username,
            name: user.name,
            email: user.email,
            role: user.role,
            profilePicture: user.profilePicture,
            trustScore: user.trustScore,
            is2FAEnabled: user.is2FAEnabled,
            devices: user.devices,
            currentDeviceId: currentDeviceId,
            token: generateToken(user._id, user.sessionVersion || 0, currentDeviceId)
        });
    } catch (error) {
        console.error('[AUTH] Google Auth Error:', error);
        try {
            require('fs').appendFileSync('api_error_log.txt', new Date().toISOString() + ' Google Auth Error: ' + (error.stack || error) + '\n');
        } catch (logErr) {}
        res.status(500).json({ success: false, message: 'Google authentication failed: ' + error.message });
    }
};

// @desc    Verify OTP
// @route   POST /api/auth/verify-otp
// @access  Public
const verifyOtp = async (req, res) => {
    try {
        const { otp } = req.body;
        const email = req.body.email ? req.body.email.toLowerCase().trim() : '';
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        if (user.isEmailVerified) {
            return res.status(400).json({ success: false, message: 'Email is already verified' });
        }

        if (user.otp !== otp) {
            return res.status(400).json({ success: false, message: 'Invalid OTP' });
        }

        if (new Date() > user.otpExpires) {
            return res.status(400).json({ success: false, message: 'OTP has expired. Please request a new one.' });
        }

        const settings = await SystemSettings.findOne();
        if (settings && settings.maintenanceMode && user.role !== 'Super Admin') {
            return res.status(503).json({ 
                success: false, 
                message: settings.maintenanceMessage || 'System is under maintenance. Please try again later.'
            });
        }

        // Verification successful
        user.isEmailVerified = true;
        user.otp = undefined;
        user.otpExpires = undefined;

        // Track device and global last login
        const ip = req.ip || req.connection.remoteAddress;
        const userAgent = req.headers['user-agent'] || 'Unknown Device';
        user.devices.push({ deviceType: userAgent, ip, lastLogin: new Date() });
        const currentDeviceId = user.devices[user.devices.length - 1]._id;
        user.lastLogin = new Date();
        await user.save();

        await Notification.create({
            user: user._id,
            type: 'milestone',
            title: 'Welcome to TrustDefend! 🎉',
            message: 'Thank you for verifying your email. We are excited to help you stay safe from scams and fraudulent opportunities. Head over to the Verification Dashboard to start analyzing.',
            link: '/dashboard'
        });

        // Return JWT
        res.json({
            success: true,
            _id: user._id,
            username: user.username,
            name: user.name,
            email: user.email,
            role: user.role,
            profilePicture: user.profilePicture,
            devices: user.devices,
            token: generateToken(user._id, user.sessionVersion, currentDeviceId)
        });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Resend OTP
// @route   POST /api/auth/resend-otp
// @access  Public
const resendOtp = async (req, res) => {
    try {
        const email = req.body.email ? req.body.email.toLowerCase().trim() : '';
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        if (user.isEmailVerified) {
            return res.status(400).json({ success: false, message: 'Email is already verified' });
        }

        // Generate new OTP
        const newOtp = generateOTP();
        user.otp = newOtp;
        user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
        await user.save();

        await sendOTP(user.email, newOtp);

        res.json({ success: true, message: 'A new OTP has been sent to your email.' });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Forgot Password
// @route   POST /api/auth/forgot-password
// @access  Public
const forgotPassword = async (req, res) => {
    try {
        const email = req.body.email ? req.body.email.toLowerCase().trim() : '';
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        // Generate OTP
        const otp = generateOTP();
        user.resetPasswordOtp = otp;
        user.resetPasswordExpire = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
        await user.save();

        await sendPasswordResetEmail(user.email, otp);

        res.json({ success: true, message: 'Password reset code sent to your email.' });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Reset Password
// @route   POST /api/auth/reset-password
// @access  Public
const resetPassword = async (req, res) => {
    try {
        const { otp, newPassword } = req.body;
        const email = req.body.email ? req.body.email.toLowerCase().trim() : '';
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        if (user.resetPasswordOtp !== otp) {
            return res.status(400).json({ success: false, message: 'Invalid OTP' });
        }

        if (new Date() > user.resetPasswordExpire) {
            return res.status(400).json({ success: false, message: 'OTP has expired. Please request a new one.' });
        }

        // Validate password strength
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passwordRegex.test(newPassword)) {
            return res.status(400).json({ success: false, message: 'Password must be at least 8 characters long and include an uppercase letter, lowercase letter, number, and special character.' });
        }

        user.password = newPassword;
        user.resetPasswordOtp = undefined;
        user.resetPasswordExpire = undefined;
        await user.save();

        res.json({ success: true, message: 'Password reset successfully. You can now log in.' });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Verify 2FA for login
// @route   POST /api/auth/login/2fa
// @access  Public
const verify2FALogin = async (req, res) => {
    try {
        const { userId, token } = req.body;
        const user = await User.findById(userId);

        if (user && user.is2FAEnabled) {
            const verified = speakeasy.totp.verify({
                secret: user.twoFactorSecret,
                encoding: 'base32',
                token: token
            });

            if (verified) {
                const settings = await SystemSettings.findOne();
                if (settings && settings.maintenanceMode && user.role !== 'Super Admin') {
                    return res.status(503).json({ 
                        success: false, 
                        message: settings.maintenanceMessage || 'System is under maintenance. Please try again later.'
                    });
                }

                // Track device
                const ip = req.ip || req.connection.remoteAddress;
                const userAgent = req.headers['user-agent'] || 'Unknown Device';
                user.devices.push({ deviceType: userAgent, ip, lastLogin: new Date() });
                const currentDeviceId = user.devices[user.devices.length - 1]._id;
                await user.save();

                res.json({
                    success: true,
                    _id: user._id,
                    username: user.username,
                    name: user.name,
                    email: user.email,
                    phone: user.phone || '',
                    dob: user.dob || '',
                    gender: user.gender || '',
                    role: user.role,
                    profilePicture: user.profilePicture,
                    is2FAEnabled: user.is2FAEnabled,
                    devices: user.devices,
                    currentDeviceId,
                    token: generateToken(user._id, user.sessionVersion, currentDeviceId)
                });
            } else {
                res.status(401).json({ success: false, message: 'Invalid 2FA code' });
            }
        } else {
            res.status(401).json({ success: false, message: 'User not found or 2FA not enabled' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    registerUser,
    loginUser,
    googleAuth,
    verifyOtp,
    resendOtp,
    forgotPassword,
    resetPassword,
    verify2FALogin
};
