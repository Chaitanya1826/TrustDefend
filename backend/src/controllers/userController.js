const User = require('../models/User');
const Verification = require('../models/Verification');
const speakeasy = require('speakeasy');
const qrcode = require('qrcode');

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            user.name = req.body.name || user.name;
            // Ignore email updates: user.email = req.body.email || user.email;
            
            if (req.body.username && req.body.username !== user.username) {
                const existingUser = await User.findOne({ username: req.body.username });
                if (existingUser) {
                    const suggestion1 = req.body.username + Math.floor(Math.random() * 1000);
                    const suggestion2 = req.body.username + Math.floor(Math.random() * 1000);
                    return res.status(400).json({ 
                        message: `Username '${req.body.username}' is taken. Try: ${suggestion1} or ${suggestion2}` 
                    });
                }
                user.username = req.body.username;
            }
            
            if (req.body.phone !== undefined) user.phone = req.body.phone;
            if (req.body.dob !== undefined) {
                user.dob = req.body.dob === '' ? null : req.body.dob;
            }
            if (req.body.gender !== undefined) {
                user.gender = req.body.gender === '' ? undefined : req.body.gender;
            }

            // Note: If you implement password change, you'd handle it here
            // user.password = req.body.password; // Need to hash it first if modifying

            const updatedUser = await user.save();

            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                username: updatedUser.username,
                phone: updatedUser.phone,
                dob: updatedUser.dob,
                gender: updatedUser.gender,
                profilePicture: updatedUser.profilePicture,
                role: updatedUser.role,
                token: req.headers.authorization.split(' ')[1] // return existing token
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error('Profile update error:', error);
        res.status(500).json({ message: error.message || 'Error updating profile' });
    }
};

// @desc    Delete user account
// @route   DELETE /api/users/profile
// @access  Private
const deleteUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            // Delete associated data (Verifications, Feedback, etc.) if needed here
            await Verification.deleteMany({ user: user._id });
            // For now just delete user
            await user.deleteOne();
            res.json({ message: 'User removed' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error deleting account' });
    }
};

// @desc    Get user platform statistics
// @route   GET /api/users/stats
// @access  Private
const getUserStats = async (req, res) => {
    try {
        const verifications = await Verification.find({ user: req.user._id });
        
        const totalScans = verifications.length;
        const totalScamsFound = verifications.filter(v => v.riskScore >= 70).length;
        const avgRiskScore = totalScans > 0 
            ? Math.round(verifications.reduce((acc, curr) => acc + curr.riskScore, 0) / totalScans) 
            : 0;

        res.json({
            totalScans,
            totalScamsFound,
            avgRiskScore
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching stats' });
    }
};

// @desc    Update password
// @route   PUT /api/users/security/password
// @access  Private
const updatePassword = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (user) {
            const { currentPassword, newPassword } = req.body;
            if (!currentPassword || !newPassword) {
                return res.status(400).json({ message: 'Please provide both current and new password' });
            }
            // Check password
            const isMatch = await user.comparePassword(currentPassword);
            if (!isMatch) {
                return res.status(401).json({ message: 'Current password is incorrect' });
            }
            user.password = newPassword;
            await user.save();
            res.json({ message: 'Password updated successfully' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error updating password' });
    }
};

// @desc    Generate 2FA Secret
// @route   POST /api/users/security/2fa/generate
// @access  Private
const generate2FA = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (user) {
            const secret = speakeasy.generateSecret({
                name: `TrustDefend (${user.email})`
            });
            user.twoFactorSecret = secret.base32;
            await user.save();
            
            qrcode.toDataURL(secret.otpauth_url, (err, data_url) => {
                if (err) return res.status(500).json({ message: 'Error generating QR code' });
                res.json({ secret: secret.base32, qrCode: data_url });
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error generating 2FA' });
    }
};

// @desc    Verify 2FA and Enable
// @route   POST /api/users/security/2fa/verify
// @access  Private
const verify2FA = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (user) {
            const { token } = req.body;
            const verified = speakeasy.totp.verify({
                secret: user.twoFactorSecret,
                encoding: 'base32',
                token: token
            });

            if (verified) {
                user.is2FAEnabled = true;
                await user.save();
                res.json({
                    is2FAEnabled: true,
                    message: '2FA enabled successfully',
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    username: user.username,
                    is2FAEnabled: user.is2FAEnabled
                });
            } else {
                res.status(400).json({ message: 'Invalid 2FA code' });
            }
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error verifying 2FA' });
    }
};

// @desc    Disable 2FA
// @route   POST /api/users/security/2fa/disable
// @access  Private
const disable2FA = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (user) {
            user.is2FAEnabled = false;
            user.twoFactorSecret = undefined;
            await user.save();
            res.json({ is2FAEnabled: false, message: '2FA disabled successfully' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error disabling 2FA' });
    }
};

// @desc    Logout from all devices
// @route   PUT /api/users/security/logout-all
// @access  Private
const logoutAllDevices = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (user) {
            // Re-add current device to keep track of this session
            const currentDeviceId = req.user.devices.id(req.user._id); // This is not reliable if we don't pass deviceId from token payload
            // Instead, find the current device from JWT payload if available
            // Let's get it from the req.headers.authorization
            const jwtLib = require('jsonwebtoken');
            const token = req.headers.authorization.split(' ')[1];
            const decoded = jwtLib.verify(token, process.env.JWT_SECRET);
            const currentDevice = decoded.deviceId ? user.devices.id(decoded.deviceId) : null;

            user.devices = [];
            
            if (currentDevice) {
                user.devices.push(currentDevice);
            } else {
                const ip = req.ip || req.connection.remoteAddress;
                const userAgent = req.headers['user-agent'] || 'Unknown Device';
                user.devices.push({ deviceType: userAgent, ip, lastLogin: new Date() });
            }

            const activeDeviceId = user.devices[0]._id;
            user.sessionVersion += 1;
            await user.save();

            const newToken = jwtLib.sign({ id: user._id, version: user.sessionVersion, deviceId: activeDeviceId }, process.env.JWT_SECRET, {
                expiresIn: process.env.JWT_EXPIRES_IN,
            });

            res.json({ 
                message: 'Logged out of all other devices successfully',
                token: newToken,
                devices: user.devices
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error logging out of devices' });
    }
};

// @desc    Revoke a specific device
// @route   DELETE /api/users/security/devices/:deviceId
// @access  Private
const revokeDevice = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (user) {
            user.devices.pull(req.params.deviceId);
            await user.save();

            res.json({ 
                success: true, 
                message: 'Device session revoked',
                devices: user.devices
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error revoking device' });
    }
};

module.exports = { updateUserProfile, getUserStats, deleteUserProfile, updatePassword, generate2FA, verify2FA, disable2FA, logoutAllDevices, revokeDevice };
