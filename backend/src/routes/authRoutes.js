const express = require('express');
const router = express.Router();
const { registerUser, loginUser, googleAuth, verifyOtp, resendOtp, forgotPassword, resetPassword, verify2FALogin } = require('../controllers/authController');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/google', googleAuth);
router.post('/verify-otp', verifyOtp);
router.post('/resend-otp', resendOtp);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.post('/login/2fa', verify2FALogin);

module.exports = router;
