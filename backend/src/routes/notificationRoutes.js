const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  getNotifications,
  markAsRead,
  markAllAsRead,
  broadcastNotification
} = require('../controllers/notificationController');

const router = express.Router();

router.route('/').get(protect, getNotifications);
router.route('/broadcast').post(protect, broadcastNotification);
router.route('/read-all').put(protect, markAllAsRead);
router.route('/:id/read').put(protect, markAsRead);

module.exports = router;
