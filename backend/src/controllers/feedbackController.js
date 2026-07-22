const Feedback = require('../models/feedbackModel');
const Notification = require('../models/notificationModel');

// @desc    Get user feedback submissions
// @route   GET /api/feedback
// @access  Private
const getUserFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(feedback);
  } catch (error) {
    console.error('Get Feedback Error:', error);
    res.status(500).json({ message: 'Server Error fetching feedback' });
  }
};

// @desc    Submit user feedback
// @route   POST /api/feedback
// @access  Private
const submitFeedback = async (req, res) => {
  try {
    const { category, priority, subject, message } = req.body;

    if (!category || !priority || !subject || !message) {
      return res.status(400).json({ message: 'Please provide all fields' });
    }

    const feedback = await Feedback.create({
      user: req.user._id,
      category,
      priority,
      subject,
      message,
    });

    // Notify Admins
    await Notification.create({
        type: 'alert',
        title: 'New Feedback Submitted',
        message: `User has submitted new feedback (${category}) with a priority of ${priority}.`,
        targetRole: 'Admin',
        link: '/admin/feedback'
    });

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully',
      feedback
    });
  } catch (error) {
    console.error('Submit Feedback Error:', error);
    res.status(500).json({ message: 'Server Error handling feedback' });
  }
};

// @desc    Reply to an existing feedback thread
// @route   POST /api/feedback/:id/reply
// @access  Private
const userReplyToFeedback = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ message: 'Message is required' });

    const feedback = await Feedback.findOne({ _id: req.params.id, user: req.user._id });
    if (!feedback) return res.status(404).json({ message: 'Feedback not found' });

    feedback.replies.push({
      message,
      from: 'User',
      user: req.user._id
    });

    await feedback.save();

    res.json({ success: true, message: 'Reply sent', feedback });
  } catch (error) {
    console.error('User Feedback Reply Error:', error);
    res.status(500).json({ message: 'Server Error adding reply' });
  }
};

module.exports = {
  getUserFeedback,
  submitFeedback,
  userReplyToFeedback
};
