const Verification = require('../models/Verification');

// @desc    Search across verifications and community posts
// @route   GET /api/verifications/search?q=query
// @access  Private
const searchGlobal = async (req, res) => {
  try {
    const query = req.query.q;
    if (!query) return res.json([]);

    const searchRegex = new RegExp(query, 'i');

    // Find in user's history OR any community post
    const results = await Verification.find({
      $or: [
        { 
          user: req.user._id,
          $or: [
            { textToAnalyze: searchRegex },
            { fileType: searchRegex },
            { 'analysis.summary': searchRegex }
          ]
        },
        {
          isCommunityScam: true,
          $or: [
            { textToAnalyze: searchRegex },
            { 'analysis.summary': searchRegex }
          ]
        }
      ]
    })
    .sort({ createdAt: -1 })
    .limit(5)
    .populate('user', 'name profilePicture');

    res.json(results);
  } catch (error) {
    console.error('Search Error:', error);
    res.status(500).json({ message: 'Server error during search' });
  }
};

module.exports = {
  searchGlobal
};
