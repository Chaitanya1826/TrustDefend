const User = require('../models/User');
const Verification = require('../models/Verification');
const Feedback = require('../models/feedbackModel');
const ContactMessage = require('../models/ContactMessage');
const Notification = require('../models/notificationModel');
const { logAudit } = require('../utils/auditLogger');

// @desc    Get dashboard metrics
// @route   GET /api/admin/stats
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
    try {
        const { timeframe = '7d' } = req.query; // '7d', '30d', '6m', '1y'

        const now = new Date();
        let startDate = new Date();
        switch (timeframe) {
            case '1d': startDate.setDate(now.getDate() - 1); break;
            case '7d': startDate.setDate(now.getDate() - 7); break;
            case '30d': startDate.setDate(now.getDate() - 30); break;
            case '6m': startDate.setMonth(now.getMonth() - 6); break;
            case '1y': startDate.setFullYear(now.getFullYear() - 1); break;
            default: startDate.setDate(now.getDate() - 7);
        }
        
        const dateFormat = (timeframe === '6m' || timeframe === '1y') ? "%Y-%m" : "%Y-%m-%d";

        const totalUsers = await User.countDocuments({ isEmailVerified: true });
        const totalVerifications = await Verification.countDocuments();
        const flaggedScams = await Verification.countDocuments({ riskScore: { $gte: 70 } });
        const totalFeedback = await Feedback.countDocuments();
        const unreadMessages = await ContactMessage.countDocuments();

        // Get recent signups
        const recentUsers = await User.find({ isEmailVerified: true })
            .select('name email role createdAt')
            .sort({ createdAt: -1 })
            .limit(5);
        
        // Get recent high risk verifications
        const recentHighRisk = await Verification.find({ riskScore: { $gte: 70 } })
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('user', 'name email');

        // Aggregation for User Growth
        const userGrowthRaw = await User.aggregate([
            { $match: { isEmailVerified: true, createdAt: { $gte: startDate } } },
            { $group: { _id: { $dateToString: { format: dateFormat, date: "$createdAt" } }, users: { $sum: 1 } } },
            { $sort: { _id: 1 } }
        ]);
        const userGrowth = userGrowthRaw.map(item => ({ date: item._id, users: item.users }));

        // Aggregation for Role Distribution
        const roleDistributionRaw = await User.aggregate([
            { $match: { isEmailVerified: true, role: { $ne: 'Free' } } },
            { $group: { _id: "$role", value: { $sum: 1 } } }
        ]);
        const roleDistribution = roleDistributionRaw.map(item => ({ name: item._id, value: item.value }));

        // Aggregation for Verification Activity
        const verificationActivityRaw = await Verification.aggregate([
            { $match: { createdAt: { $gte: startDate } } },
            { $group: { 
                _id: { $dateToString: { format: dateFormat, date: "$createdAt" } }, 
                total: { $sum: 1 }, 
                flagged: { $sum: { $cond: [{ $gte: ["$riskScore", 70] }, 1, 0] } } 
            } },
            { $sort: { _id: 1 } }
        ]);
        const verificationActivity = verificationActivityRaw.map(item => ({ date: item._id, total: item.total, flagged: item.flagged }));

        res.json({
            stats: {
                totalUsers,
                totalVerifications,
                flaggedScams,
                totalFeedback,
                messages: unreadMessages
            },
            recentUsers,
            recentHighRisk,
            charts: {
                userGrowth,
                roleDistribution,
                verificationActivity
            }
        });
    } catch (error) {
        console.error('Error fetching admin stats:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res) => {
    try {
        const users = await User.find({ isEmailVerified: true }).select('-password').sort({ createdAt: -1 });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Toggle user active status (Suspend/Activate)
// @route   PUT /api/admin/users/:id/status
// @access  Private/Admin
const toggleUserStatus = async (req, res) => {
    try {
        const userId = req.params.id;
        
        const userToToggle = await User.findById(userId);
        if (!userToToggle) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        if (userToToggle.role === 'Admin' || userToToggle.role === 'Super Admin') {
            return res.status(403).json({ message: 'Cannot suspend Admins from this dashboard' });
        }
        
        if (userToToggle.email && userToToggle.email.toLowerCase() === 'chaitanya01826@gmail.com') {
            return res.status(403).json({ message: 'This Founder account is strictly protected' });
        }

        userToToggle.isActive = !userToToggle.isActive;
        await userToToggle.save();

        const ip = req.ip || req.connection.remoteAddress;
        await logAudit(req.user._id, 'UPDATE_STATUS', `Toggled user ${userToToggle.email} status to ${userToToggle.isActive ? 'Active' : 'Suspended'}`, userToToggle._id, ip);

        res.json({ 
            success: true, 
            message: `User account has been ${userToToggle.isActive ? 'activated' : 'suspended'}`,
            isActive: userToToggle.isActive
        });
    } catch (error) {
        console.error('Toggle User Status Error:', error);
        res.status(500).json({ message: 'Server Error toggling user status' });
    }
};

// @desc    Delete a user completely
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;
        
        // Ensure they aren't deleting themselves or another admin
        const userToDelete = await User.findById(userId);
        if (!userToDelete) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        if (userToDelete.role === 'Admin' || userToDelete.role === 'Super Admin') {
            return res.status(403).json({ message: 'Cannot delete Admins from this dashboard' });
        }
        
        if (userToDelete.email && userToDelete.email.toLowerCase() === 'chaitanya01826@gmail.com') {
            return res.status(403).json({ message: 'This Founder account is strictly protected' });
        }

        // Hard Delete Cascade
        await Verification.deleteMany({ user: userId });
        await Feedback.deleteMany({ user: userId });
        await Notification.deleteMany({ user: userId });
        await User.findByIdAndDelete(userId);

        const ip = req.ip || req.connection.remoteAddress;
        await logAudit(req.user._id, 'DELETE_USER', `Deleted user ${userToDelete.email}`, userId, ip);

        res.json({ success: true, message: 'User completely deleted' });
    } catch (error) {
        console.error('Delete User Error:', error);
        res.status(500).json({ message: 'Server Error deleting user' });
    }
};

// @desc    Get all feedback
// @route   GET /api/admin/feedback
// @access  Private/Admin
const getFeedback = async (req, res) => {
    try {
        const feedbackList = await Feedback.find({})
            .populate('user', 'name email')
            .populate('adminNotes.addedBy', 'name email')
            .populate('replies.user', 'name email role')
            .sort({ createdAt: -1 });
        res.json(feedbackList);
    } catch (error) {
        res.status(500).json({ message: 'Server Error fetching feedback' });
    }
};

// @desc    Update feedback status
// @route   PUT /api/admin/feedback/:id/status
// @access  Private/Admin
const updateFeedbackStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const feedback = await Feedback.findById(req.params.id);

        if (!feedback) {
            return res.status(404).json({ message: 'Feedback not found' });
        }

        const validStatuses = ['New', 'In Progress', 'Resolved'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const oldStatus = feedback.status;
        feedback.status = status;
        await feedback.save();

        // Create notification if status changed to Resolved
        if (oldStatus !== 'Resolved' && status === 'Resolved') {
            await Notification.create({
                user: feedback.user,
                title: 'Feedback Resolved',
                message: `Your feedback regarding "${feedback.subject}" has been reviewed and marked as resolved. Thank you for your contribution!`,
                type: 'system'
            });
        }

        const ip = req.ip || req.connection.remoteAddress;
        await logAudit(req.user._id, 'UPDATE_FEEDBACK', `Updated feedback status to ${status}`, feedback._id, ip);

        res.json({ success: true, message: 'Status updated', feedback });
    } catch (error) {
        res.status(500).json({ message: 'Server Error updating feedback status' });
    }
};

// @desc    Add a reply to a feedback thread
// @route   POST /api/admin/feedback/:id/reply
// @access  Private/Admin
const addFeedbackReply = async (req, res) => {
    try {
        const { message } = req.body;
        if (!message) return res.status(400).json({ message: 'Message is required' });

        const feedback = await Feedback.findById(req.params.id);
        if (!feedback) return res.status(404).json({ message: 'Feedback not found' });

        feedback.replies.push({
            message,
            from: 'Admin',
            user: req.user._id
        });

        // Automatically update status to 'In Progress' if it was 'New'
        if (feedback.status === 'New') {
            feedback.status = 'In Progress';
        }

        await feedback.save();

        // Notify user
        await Notification.create({
            user: feedback.user,
            title: 'New Reply to your Feedback',
            message: `An admin has replied to your feedback: "${feedback.subject}".`,
            type: 'system'
        });

        const updatedFeedback = await Feedback.findById(req.params.id)
            .populate('user', 'name email')
            .populate('adminNotes.addedBy', 'name email')
            .populate('replies.user', 'name email role');

        res.json({ success: true, message: 'Reply sent', feedback: updatedFeedback });
    } catch (error) {
        console.error('Feedback Reply Error:', error);
        res.status(500).json({ message: 'Server Error adding reply' });
    }
};

// @desc    Broadcast a global notification to all users
// @route   POST /api/admin/notifications/broadcast
// @access  Private/Admin
const broadcastNotification = async (req, res) => {
    try {
        const { title, message, type = 'system', targetGroup = 'all' } = req.body;

        if (!title || !message) {
            return res.status(400).json({ message: 'Please provide title and message' });
        }

        let query = {};

        if (targetGroup === 'new_users') {
            const sevenDaysAgo = new Date();
            sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
            query = { createdAt: { $gte: sevenDaysAgo } };
        } else if (targetGroup === 'high_risk') {
            const highRiskVerifications = await Verification.find({ riskScore: { $gte: 70 } }).select('user');
            const highRiskUserIds = highRiskVerifications.map(v => v.user);
            query = { _id: { $in: highRiskUserIds } };
        }

        // Find matching users
        const users = await User.find(query).select('_id');
        
        if (users.length === 0) {
            return res.status(400).json({ message: 'No users found matching the selected target group.' });
        }

        // Create notifications for all
        const notifications = users.map(user => ({
            user: user._id,
            title,
            message,
            type,
            createdAt: new Date(),
            updatedAt: new Date()
        }));

        await Notification.insertMany(notifications);

        res.status(201).json({ success: true, message: `Broadcast sent to ${users.length} user(s).` });
    } catch (error) {
        res.status(500).json({ message: 'Server Error broadcasting notification' });
    }
};

// @desc    Add an internal note to a feedback item
// @route   POST /api/admin/feedback/:id/notes
// @access  Private/Admin
const addFeedbackNote = async (req, res) => {
    try {
        const { text } = req.body;
        
        if (!text) {
            return res.status(400).json({ message: 'Please provide note text' });
        }

        const feedback = await Feedback.findById(req.params.id);

        if (!feedback) {
            return res.status(404).json({ message: 'Feedback not found' });
        }

        feedback.adminNotes.push({
            text,
            addedBy: req.user._id
        });

        await feedback.save();

        const updatedFeedback = await Feedback.findById(req.params.id)
            .populate('user', 'name email')
            .populate('adminNotes.addedBy', 'name email');

        res.status(201).json({ success: true, message: 'Note added', feedback: updatedFeedback });
    } catch (error) {
        res.status(500).json({ message: 'Server Error adding feedback note' });
    }
};

module.exports = {
    getDashboardStats,
    getUsers,
    toggleUserStatus,
    deleteUser,
    getFeedback,
    updateFeedbackStatus,
    broadcastNotification,
    addFeedbackNote,
    addFeedbackReply
};
