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
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// @desc    Authenticate a user via Google
// @route   POST /api/auth/google
// @access  Public
const googleAuth = async (req, res) => {
    try {
        const { credential } = req.body;
        if (!credential) {
            return res.status(400).json({ success: false, message: 'Google credential missing' });
        }

        const ticket = await client.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID,
        });

        const payload = ticket.getPayload();
        const { email, name, picture, sub } = payload;

        // Check if user exists
        let user = await User.findOne({ email });

        if (!user) {
            // Create a new user from Google payload
            user = await User.create({
                username: email.split('@')[0] + Math.floor(Math.random() * 1000), // Generate unique username
                name: name,
                email: email,
                profilePicture: picture,
                googleId: sub,
                isEmailVerified: true // Google accounts are already verified
            });
            
            await Notification.create({
                user: user._id,
                type: 'milestone',
                title: 'Welcome to TrustDefend! 🎉',
                message: 'Thank you for joining our community. We are excited to help you stay safe from scams and fraudulent opportunities. Head over to the Verification Dashboard to start analyzing.',
                link: '/dashboard'
            });
        } else if (!user.googleId) {
            // Update existing user with googleId
            user.googleId = sub;
            user.isEmailVerified = true; // Ensure they are marked verified since Google confirmed it
            if (!user.profilePicture) user.profilePicture = picture;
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

        // Update device array
        const ip = req.ip || req.connection.remoteAddress;
        const userAgent = req.headers['user-agent'] || 'Unknown Device';
        user.devices.push({ deviceType: userAgent, ip, lastLogin: new Date() });
        const currentDeviceId = user.devices[user.devices.length - 1]._id;
        user.lastLogin = new Date();
        await user.save();
        
        await logAudit(user._id, 'LOGIN', `${user.role} ${user.email} logged in via Google`, user._id, ip);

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
        console.error('Google Auth Error:', error);
        res.status(500).json({ success: false, message: 'Google authentication failed' });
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
