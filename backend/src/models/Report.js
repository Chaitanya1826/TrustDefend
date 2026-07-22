const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
    reportIdStr: { type: String, required: true, unique: true }, // Format: TD-YYYY-XXXXXX
    verificationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Verification', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    riskScore: { type: Number, required: true, min: 0, max: 100 },
    confidenceScore: { type: Number, min: 0, max: 100 },
    riskLevel: { type: String, enum: ['Low Risk', 'Medium Risk', 'High Risk', 'Critical Risk'], required: true },
    riskBreakdown: {
        keywordRisk: Number,
        emailRisk: Number,
        domainRisk: Number,
        salaryRisk: Number,
        paymentRisk: Number,
        communicationRisk: Number,
        missingInfoRisk: Number
    },
    redFlags: [{ type: String }],
    recommendations: {
        immediateActions: [{ type: String }],
        safetyTips: [{ type: String }],
        verificationSteps: [{ type: String }]
    },
    isArchived: { type: Boolean, default: false },
    isBookmarked: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false }, // Soft delete (Trash)
    deletedAt: { type: Date }
}, {
    timestamps: true
});

module.exports = mongoose.model('Report', reportSchema);
