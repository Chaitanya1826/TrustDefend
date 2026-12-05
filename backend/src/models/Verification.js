const mongoose = require('mongoose');

const verificationSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    opportunityType: { type: String, default: 'Job' },
    driveType: { type: String, default: 'Off-Campus' },
    roleTitle: { type: String, default: 'Not Provided' },
    companyName: { type: String, default: 'Not Provided' },
    jobDescription: { type: String, default: 'Not Provided' },
    location: { type: String, default: 'Not Provided' },
    salary: { type: String, default: 'Not Provided' },
    platform: { type: String, default: 'Not Provided' },
    listingUrl: { type: String, default: 'Not Provided' },
    applyMethod: { type: String, default: 'Not Provided' },
    recruiterName: { type: String, default: 'Not Provided' },
    recruiterEmail: { type: String, default: 'Not Provided' },
    recruiterPhone: { type: String, default: 'Not Provided' },
    contactMethod: { type: String, default: 'Not Provided' },
    
    // AI Verification Scores & Verdict
    riskScore: { type: Number, required: true },
    verdict: { type: String, required: true },
    redFlags: { type: [String], default: [] },
    explanation: { type: String, required: true },
    recommendations: { type: [String], default: [] },
    
    // AI Retrieved Contact Info
    officialContact: {
        email: { type: String, default: 'Not Found' },
        phone: { type: String, default: 'Not Found' },
        website: { type: String, default: 'Not Found' }
    },
    
    // Community feature
    isPublic: { type: Boolean, default: false },
    
    // Cryptographic Evidence Integrity (SHA-256 Forensic Fingerprint)
    documentHash: { type: String, default: null },
    documentHashAlgorithm: { type: String, default: 'SHA-256' }
}, {
    timestamps: true
});

module.exports = mongoose.model('Verification', verificationSchema);
