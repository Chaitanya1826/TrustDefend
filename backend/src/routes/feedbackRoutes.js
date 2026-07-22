const express = require('express');
const router = express.Router();
const { submitFeedback, getUserFeedback, userReplyToFeedback } = require('../controllers/feedbackController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getUserFeedback);
router.post('/', protect, submitFeedback);
router.post('/:id/reply', protect, userReplyToFeedback);

module.exports = router;
