const jwt = require('jsonwebtoken');
const User = require('../models/User');
const SystemSettings = require('../models/SystemSettings');

const protect = async (req, res, next) => {
  let token;

  if (
    (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) ||
    req.query.token
  ) {
    try {
      // Get token from header or query
      token = req.headers.authorization 
        ? req.headers.authorization.split(' ')[1] 
        : req.query.token;

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');

      // Get user from the token
      req.user = await User.findById(decoded.id).select('-password');

      if (req.user.sessionVersion !== decoded.version) {
        return res.status(401).json({ message: 'Session expired. Please log in again.' });
      }

      if (decoded.deviceId) {
        const deviceExists = req.user.devices.id(decoded.deviceId);
        if (!deviceExists) {
          return res.status(401).json({ message: 'Session revoked. Please log in again.' });
        }
      }

      // Check maintenance mode
      const settings = await SystemSettings.findOne();
      if (settings && settings.maintenanceMode) {
        if (req.user.role !== 'Super Admin') {
          return res.status(503).json({ 
            success: false, 
            message: settings.maintenanceMessage || 'System is under maintenance. Please try again later.'
          });
        }
      }

      next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

module.exports = { protect };
