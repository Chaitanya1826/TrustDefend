const User = require('../models/User');

const admin = async (req, res, next) => {
    try {
        if (req.user && (req.user.role === 'Admin' || req.user.role === 'Super Admin')) {
            next();
        } else {
            res.status(403).json({ message: 'Not authorized as an admin' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error verifying admin role' });
    }
};

module.exports = { admin };
