const mongoose = require('mongoose');

const systemAlertSchema = new mongoose.Schema({
    message: { type: String, required: true },
    severity: { type: String, enum: ['INFO', 'WARNING', 'CRITICAL'], default: 'CRITICAL' },
    isActive: { type: Boolean, default: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    expiresAt: { type: Date }
}, {
    timestamps: true
});

module.exports = mongoose.model('SystemAlert', systemAlertSchema);
