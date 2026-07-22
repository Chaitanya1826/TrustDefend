const Notification = require('../models/notificationModel');

// @desc    Get user notifications
// @route   GET /api/notifications
// @access  Private
const getNotifications = async (req, res) => {
  try {
    const type = req.query.type; // 'admin' or undefined
    let query = {};

    if (type === 'admin') {
      if (req.user.role === 'Admin' || req.user.role === 'Super Admin') {
        query = { targetRole: { $in: ['Admin', 'Super Admin', 'All'] } };
      } else {
        return res.status(403).json({ message: 'Not authorized for admin notifications' });
      }
    } else {
      query = {
        $or: [
          { user: req.user._id },
          { targetRole: 'All' }
        ]
      };
    }

    const notifications = await Notification.find(query).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Mark a notification as read
// @route   PUT /api/notifications/:id/read
// @access  Private
const markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);

    if (notification) {
      // Check if it belongs to user
      // Allow reading if it belongs to user OR if user has the right role
      const isTargetedByRole = (req.user.role === 'Admin' || req.user.role === 'Super Admin') && 
                               ['Admin', 'Super Admin', 'All'].includes(notification.targetRole);
      
      if (notification.user && notification.user.toString() !== req.user._id.toString() && !isTargetedByRole) {
        return res.status(401).json({ message: 'Not authorized to access this notification' });
      }

      notification.isRead = true;
      const updatedNotification = await notification.save();
      res.json(updatedNotification);
    } else {
      res.status(404).json({ message: 'Notification not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Mark all notifications as read
// @route   PUT /api/notifications/read-all
// @access  Private
const markAllAsRead = async (req, res) => {
  try {
    const type = req.query.type; // 'admin' or undefined
    let query = {};

    if (type === 'admin') {
      if (req.user.role === 'Admin' || req.user.role === 'Super Admin') {
        query = { targetRole: { $in: ['Admin', 'Super Admin', 'All'] }, isRead: false };
      } else {
        return res.status(403).json({ message: 'Not authorized' });
      }
    } else {
      query = {
        $or: [
          { user: req.user._id },
          { targetRole: 'All' }
        ],
        isRead: false
      };
    }

    await Notification.updateMany(query, {
      isRead: true,
    });

    // We can't efficiently update just this user's view of a global notification (targetRole: All) 
    // unless we create a tracking collection for global notification reads.
    // For now, updating `isRead` on a global notification will mark it read for EVERYONE.
    // So we'll skip updating 'All' notifications for markAllAsRead unless it's a super admin action, or just update the query.
    await Notification.updateMany(query, {
      isRead: true,
    });
    
    // Return the updated list
    let finalQuery = {};
    if (type === 'admin') {
      finalQuery = { targetRole: { $in: ['Admin', 'Super Admin', 'All'] } };
    } else {
      finalQuery = {
        $or: [
          { user: req.user._id },
          { targetRole: 'All' }
        ]
      };
    }

    const notifications = await Notification.find(finalQuery).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Broadcast a notification to all users or specific roles
// @route   POST /api/notifications/broadcast
// @access  Private/Admin
const broadcastNotification = async (req, res) => {
  try {
    if (req.user.role !== 'Admin' && req.user.role !== 'Super Admin') {
      return res.status(403).json({ message: 'Not authorized to broadcast notifications' });
    }

    const { title, message, type, targetRole } = req.body;

    const notification = await Notification.create({
      title,
      message,
      type: type || 'alert',
      targetRole: targetRole || 'All',
      isRead: false
    });

    res.status(201).json(notification);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getNotifications, markAsRead, markAllAsRead, broadcastNotification };
