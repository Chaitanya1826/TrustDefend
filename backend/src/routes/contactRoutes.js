const express = require('express');
const router = express.Router();
const ContactMessage = require('../models/ContactMessage');
const { sendContactEmail } = require('../utils/sendEmail');

// @desc    Submit a contact form message
// @route   POST /api/contact
// @access  Public
router.post('/', async (req, res) => {
    try {
        const { name, email, message } = req.body;
        
        if (!name || !email || !message) {
            return res.status(400).json({ message: 'Please provide name, email, and message' });
        }

        const newContact = await ContactMessage.create({ name, email, message });
        
        // Also send email to the admin
        await sendContactEmail(name, email, message);
        
        res.status(201).json({ success: true, message: 'Message received successfully!' });
    } catch (error) {
        console.error('Contact error:', error);
        res.status(500).json({ message: 'Failed to send message' });
    }
});

module.exports = router;
