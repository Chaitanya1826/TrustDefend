const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');
const { getDashboardStats, getUsers, deleteUser, toggleUserStatus, getFeedback, updateFeedbackStatus, broadcastNotification, addFeedbackNote, addFeedbackReply } = require('../controllers/adminController');

// All routes require authentication AND admin privileges
router.use(protect, admin);

router.route('/stats').get(getDashboardStats);
router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);
router.put('/users/:id/status', toggleUserStatus);
router.get('/feedback', getFeedback);
router.put('/feedback/:id/status', updateFeedbackStatus);
router.post('/feedback/:id/notes', addFeedbackNote);
router.post('/feedback/:id/reply', addFeedbackReply);
router.post('/notifications/broadcast', broadcastNotification);

module.exports = router;
