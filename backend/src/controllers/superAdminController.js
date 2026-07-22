const User = require('../models/User');
const AuditLog = require('../models/AuditLog');
const Blacklist = require('../models/Blacklist');
const SystemAlert = require('../models/SystemAlert');
const SystemSettings = require('../models/SystemSettings');
const Verification = require('../models/Verification');
const crypto = require('crypto');
const { logAudit } = require('../utils/auditLogger');
const { sendMaintenanceEmail } = require('../utils/sendEmail');

// @desc    Create a new Admin account
// @route   POST /api/super-admin/admins
// @access  Super Admin Only
const createAdmin = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide name, email, and password' });
        }

        const userExists = await User.findOne({ email: email.toLowerCase() });
        if (userExists) {
            return res.status(400).json({ success: false, message: 'Email already exists in the system' });
        }

        // Generate a random username since we only collect name/email in this form
        const username = email.split('@')[0] + Math.floor(Math.random() * 1000);

        const newAdmin = await User.create({
            name,
            email: email.toLowerCase(),
            password,
            username,
            role: 'Admin',
            isEmailVerified: true // Admins created by Super Admin are auto-verified
        });

        // Log the creation
        const ip = req.ip || req.connection.remoteAddress;
        await logAudit(req.user._id, 'CREATE_ADMIN', `Created new admin account for ${email}`, newAdmin._id, ip);

        res.status(201).json({
            success: true,
            message: 'Admin account created successfully',
            admin: {
                _id: newAdmin._id,
                name: newAdmin.name,
                email: newAdmin.email,
                role: newAdmin.role
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete an Admin account
// @route   DELETE /api/super-admin/admins/:id
// @access  Super Admin Only
const deleteAdmin = async (req, res) => {
    try {
        const adminId = req.params.id;

        // Prevent self-deletion
        if (adminId === req.user._id.toString()) {
            return res.status(400).json({ success: false, message: 'You cannot delete your own Super Admin account' });
        }

        const adminToDelete = await User.findById(adminId);
        
        if (!adminToDelete) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        // Optional: Ensure they are only deleting an Admin (or normal user) and not another Super Admin
        if (adminToDelete.role === 'Super Admin') {
             return res.status(403).json({ success: false, message: 'You cannot delete another Super Admin' });
        }
        
        if (adminToDelete.email && adminToDelete.email.toLowerCase() === 'chaitanya01826@gmail.com') {
             return res.status(403).json({ success: false, message: 'This Founder account is strictly protected' });
        }

        await adminToDelete.deleteOne();

        // Log the deletion
        const ip = req.ip || req.connection.remoteAddress;
        await logAudit(req.user._id, 'DELETE_ADMIN', `Deleted user account ${adminToDelete.email}`, adminId, ip);

        res.json({ success: true, message: 'Admin account deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get all users separated by role
// @route   GET /api/super-admin/users-separated
// @access  Super Admin Only
const getUsersSeparated = async (req, res) => {
    try {
        const users = await User.find().select('-password -twoFactorSecret -otp -resetPasswordOtp').sort({ createdAt: -1 });
        
        const admins = users.filter(u => u.role === 'Admin' || u.role === 'Super Admin');
        const standardUsers = users.filter(u => ['User', 'Free', 'Premium'].includes(u.role));

        res.json({ success: true, admins, users: standardUsers });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get system audit logs
// @route   GET /api/super-admin/audit-logs
// @access  Super Admin Only
const getAuditLogs = async (req, res) => {
    try {
        // Find all admins and super admins
        const adminUsers = await User.find({ role: { $in: ['Admin', 'Super Admin'] } }).select('_id');
        const adminUserIds = adminUsers.map(user => user._id);

        const logs = await AuditLog.find({ actor: { $in: adminUserIds } })
            .populate('actor', 'name email role profilePicture')
            .sort({ createdAt: -1 })
            .limit(200); // Last 200 activities

        res.json({ success: true, logs });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get Threat Intelligence Data
// @route   GET /api/super-admin/threat-intel
// @access  Private/SuperAdmin
const getThreatIntelligence = async (req, res) => {
    try {
        const totalBlacklisted = await Blacklist.countDocuments({ isActive: true });
        
        const recentBlacklists = await Blacklist.find({ isActive: true })
            .sort({ createdAt: -1 })
            .limit(10)
            .populate('addedBy', 'name email');

        res.json({
            success: true,
            stats: {
                totalBlacklisted
            },
            recentBlacklists
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Remove an item from the blacklist manually
// @route   DELETE /api/super-admin/blacklist/:id
// @access  Private/SuperAdmin
const removeBlacklistItem = async (req, res) => {
    try {
        const item = await Blacklist.findById(req.params.id);
        if (!item) {
            return res.status(404).json({ success: false, message: 'Item not found' });
        }
        item.isActive = false;
        await item.save();

        await logAudit(req.user._id, 'SYSTEM_UPDATE', `Removed ${item.value} from blacklist`, null, req.ip);
        res.json({ success: true, message: 'Removed from blacklist' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Create a Global System Alert
// @route   POST /api/super-admin/alerts
// @access  Private/SuperAdmin
const createSystemAlert = async (req, res) => {
    try {
        const { message, severity } = req.body;
        
        // Deactivate old alerts
        await SystemAlert.updateMany({}, { isActive: false });

        const newAlert = await SystemAlert.create({
            message,
            severity: severity || 'CRITICAL',
            createdBy: req.user._id,
            isActive: true
        });

        await logAudit(req.user._id, 'SYSTEM_UPDATE', `Created Global Alert: ${message}`, newAlert._id, req.ip);
        res.json({ success: true, alert: newAlert });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Clear active Global System Alert
// @route   DELETE /api/super-admin/alerts
// @access  Private/SuperAdmin
const clearSystemAlert = async (req, res) => {
    try {
        await SystemAlert.updateMany({}, { isActive: false });
        await logAudit(req.user._id, 'SYSTEM_UPDATE', `Cleared global alert`, null, req.ip);
        res.json({ success: true, message: 'Alerts cleared' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get System Health (Scan volumes over last 7 days)
// @route   GET /api/super-admin/health
// @access  Super Admin Only
const getSystemHealth = async (req, res) => {
    try {
        // Simple aggregate for last 7 days scan volume
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        sevenDaysAgo.setHours(0, 0, 0, 0);

        const dailyScans = await Verification.aggregate([
            { $match: { createdAt: { $gte: sevenDaysAgo } } },
            { $group: {
                _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                count: { $sum: 1 }
            }},
            { $sort: { _id: 1 } }
        ]);

        res.json({ success: true, dailyScans });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get System Settings
// @route   GET /api/super-admin/settings
// @access  Super Admin Only
const getSystemSettings = async (req, res) => {
    try {
        let settings = await SystemSettings.findOne();
        if (!settings) {
            settings = await SystemSettings.create({});
        }
        res.json({ success: true, settings });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update System Settings
// @route   PUT /api/super-admin/settings
// @access  Super Admin Only
const updateSystemSettings = async (req, res) => {
    try {
        const { maintenanceMode, maintenanceMessage, globalRateLimit, allowNewRegistrations, notifyUsers } = req.body;
        
        let settings = await SystemSettings.findOne();
        if (!settings) {
            settings = new SystemSettings({});
        }

        const maintenanceFlippedToOn = !settings.maintenanceMode && maintenanceMode === true;
        const maintenanceFlippedToOff = settings.maintenanceMode && maintenanceMode === false;
        
        settings.maintenanceMode = maintenanceMode !== undefined ? maintenanceMode : settings.maintenanceMode;
        settings.maintenanceMessage = maintenanceMessage !== undefined ? maintenanceMessage : settings.maintenanceMessage;
        settings.globalRateLimit = globalRateLimit !== undefined ? globalRateLimit : settings.globalRateLimit;
        settings.allowNewRegistrations = allowNewRegistrations !== undefined ? allowNewRegistrations : settings.allowNewRegistrations;
        
        await settings.save();
        
        const ip = req.ip || req.connection.remoteAddress;
        await logAudit(req.user._id, 'SYSTEM_UPDATE', `Updated global system settings`, settings._id, ip);

        // Run email blast in the background if requested
        if (notifyUsers) {
            if (maintenanceFlippedToOn) {
                sendMaintenanceEmailBlast(true, settings.maintenanceMessage);
            } else if (maintenanceFlippedToOff) {
                sendMaintenanceEmailBlast(false);
            }
        }

        res.json({ success: true, settings });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Background helper for email blast
const sendMaintenanceEmailBlast = async (isOn, message = '') => {
    try {
        const users = await User.find({ isEmailVerified: true }).select('email');
        let count = 0;
        for (const user of users) {
            if (user.email) {
                // Send individually to avoid bcc spam filters (ideally use a bulk email provider API)
                await sendMaintenanceEmail(user.email, isOn, message);
                count++;
            }
        }
        console.log(`Maintenance blast sent to ${count} users. (isOn: ${isOn})`);
    } catch (error) {
        console.error('Error in background email blast:', error);
    }
};

// @desc    Update User Role
// @route   PUT /api/super-admin/users/:id/role
// @access  Super Admin Only
const updateUserRole = async (req, res) => {
    try {
        const userId = req.params.id;
        const { newRole } = req.body;
        
        if (!['User', 'Admin', 'Super Admin'].includes(newRole)) {
            return res.status(400).json({ success: false, message: 'Invalid role specified' });
        }
        
        if (userId === req.user._id.toString()) {
             return res.status(400).json({ success: false, message: 'You cannot change your own role' });
        }
        
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        
        if (user.email && user.email.toLowerCase() === 'chaitanya01826@gmail.com') {
             return res.status(403).json({ success: false, message: 'This Founder account is strictly protected' });
        }
        
        const oldRole = user.role;
        user.role = newRole;
        await user.save();
        
        const ip = req.ip || req.connection.remoteAddress;
        await logAudit(req.user._id, 'UPDATE_ROLE', `Changed user ${user.email} role from ${oldRole} to ${newRole}`, user._id, ip);

        res.json({ success: true, message: `User role updated to ${newRole}`, user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Export entire database
// @route   GET /api/super-admin/database/export
// @access  Super Admin Only
const exportDatabase = async (req, res) => {
    try {
        const users = await User.find({});
        const verifications = await Verification.find({});
        const blacklists = await Blacklist.find({});
        const auditLogs = await AuditLog.find({});
        const systemAlerts = await SystemAlert.find({});
        const systemSettings = await SystemSettings.find({});

        const backupData = {
            metadata: {
                exportedAt: new Date(),
                exportedBy: req.user.email,
                totalUsers: users.length,
                totalVerifications: verifications.length
            },
            data: {
                users,
                verifications,
                blacklists,
                auditLogs,
                systemAlerts,
                systemSettings
            }
        };

        const ip = req.ip || req.connection.remoteAddress;
        await logAudit(req.user._id, 'SYSTEM_UPDATE', 'Exported full database backup', null, ip);

        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Content-Disposition', `attachment; filename=trustdefend_backup_${new Date().toISOString().split('T')[0]}.json`);
        res.send(JSON.stringify(backupData, null, 2));
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    createAdmin,
    deleteAdmin,
    getUsersSeparated,
    getAuditLogs,
    getThreatIntelligence,
    removeBlacklistItem,
    createSystemAlert,
    clearSystemAlert,
    getSystemHealth,
    getSystemSettings,
    updateSystemSettings,
    updateUserRole,
    exportDatabase
};
