const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
    actor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    actionType: {
        type: String,
        required: true,
        enum: ['LOGIN', 'CREATE_ADMIN', 'DELETE_ADMIN', 'SCAN_URL', 'SCAN_IMAGE', 'REPORT_SCAM', 'UPDATE_ROLE', 'SYSTEM_UPDATE']
    },
    description: {
        type: String,
        required: true
    },
    resourceId: {
        type: mongoose.Schema.Types.ObjectId, // Optional ID of the affected resource (User, Verification, etc.)
    },
    ipAddress: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('AuditLog', auditLogSchema);
