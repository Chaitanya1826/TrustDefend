const express = require('express');
const router = express.Router();
const { updateUserProfile, getUserStats, deleteUserProfile, updatePassword, generate2FA, verify2FA, disable2FA, logoutAllDevices, revokeDevice } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const SystemAlert = require('../models/SystemAlert');

// @desc    Get active system alert
// @route   GET /api/users/system-alert
// @access  Private
router.get('/system-alert', protect, async (req, res) => {
    try {
        const alert = await SystemAlert.findOne({ isActive: true }).sort({ createdAt: -1 });
        res.json({ success: true, alert });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

router.put('/profile', protect, updateUserProfile);
router.delete('/profile', protect, deleteUserProfile);
router.get('/stats', protect, getUserStats);

router.put('/security/password', protect, updatePassword);
router.post('/security/2fa/generate', protect, generate2FA);
router.post('/security/2fa/verify', protect, verify2FA);
router.post('/security/2fa/disable', protect, disable2FA);
router.put('/security/logout-all', protect, logoutAllDevices);
router.delete('/security/devices/:deviceId', protect, revokeDevice);

module.exports = router;
