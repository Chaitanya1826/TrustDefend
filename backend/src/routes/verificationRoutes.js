const express = require('express');
const router = express.Router();
const { 
  analyzeOpportunity, 
  getUserVerifications, 
  chatWithVerification, 
  publishVerification, 
  getCommunityVerifications, 
  downloadPdf,
  scanJobTextStandalone,
  getLiveSearchSecurityStatus
} = require('../controllers/verificationController');
const { protect } = require('../middleware/authMiddleware');

router.get('/security-status', getLiveSearchSecurityStatus); // Public audit endpoint for Guide / Examiners
router.post('/analyze', protect, analyzeOpportunity);
router.post('/scan-text', scanJobTextStandalone); // Instant EMSCAD Neural Text Scanner
router.post('/download-pdf', downloadPdf); // Unprotected so HTML forms can POST to it
router.get('/', protect, getUserVerifications);

// Community Routes
router.get('/community', protect, getCommunityVerifications); // Putting it before /:id/chat to avoid route conflict
router.put('/:id/publish', protect, publishVerification);

router.post('/:id/chat', protect, chatWithVerification);

module.exports = router;
