const mongoose = require('mongoose');

const systemSettingsSchema = new mongoose.Schema({
    maintenanceMode: { type: Boolean, default: false },
    maintenanceMessage: { type: String, default: 'System is currently undergoing maintenance. Please try again later.' },
    allowNewRegistrations: { type: Boolean, default: true },
    globalRateLimit: { type: Number, default: 100 } // allowed scans per hour
}, {
    timestamps: true
});

module.exports = mongoose.model('SystemSettings', systemSettingsSchema);
