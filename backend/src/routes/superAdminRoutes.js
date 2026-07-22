const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');
const { createAdmin, deleteAdmin, getUsersSeparated, getAuditLogs, getThreatIntelligence, removeBlacklistItem, createSystemAlert, clearSystemAlert, getSystemHealth, getSystemSettings, updateSystemSettings, updateUserRole, exportDatabase } = require('../controllers/superAdminController');

// Super Admin authorization middleware
const superAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'Super Admin') {
        next();
    } else {
        res.status(403).json({ success: false, message: 'Access denied: Super Admin privileges required.' });
    }
};

// All routes require authentication AND Super Admin privileges
router.use(protect);
router.use(superAdmin);

router.post('/admins', createAdmin);
router.delete('/admins/:id', deleteAdmin);
router.get('/users-separated', getUsersSeparated);
router.get('/audit-logs', getAuditLogs);

// Threat Intelligence & Blacklist
router.get('/threat-intel', getThreatIntelligence);
router.delete('/blacklist/:id', removeBlacklistItem);

// System Alerts (Emergency Broadcast)
router.post('/alerts', createSystemAlert);
router.delete('/alerts', clearSystemAlert);

// System Settings & Diagnostics
router.get('/health', getSystemHealth);
router.get('/settings', getSystemSettings);
router.put('/settings', updateSystemSettings);

// Data Management
router.get('/database/export', exportDatabase);

router.put('/users/:id/role', updateUserRole);

module.exports = router;
