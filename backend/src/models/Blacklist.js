const mongoose = require('mongoose');

const blacklistSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['EMAIL', 'DOMAIN', 'COMPANY_NAME', 'PHONE', 'KEYWORD'],
        required: true
    },
    value: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    sourceReportId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ScamReport'
    },
    addedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    reason: {
        type: String
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Ensure uniqueness for active blacklisted values of the same type
blacklistSchema.index({ type: 1, value: 1 }, { unique: true });

module.exports = mongoose.model('Blacklist', blacklistSchema);
