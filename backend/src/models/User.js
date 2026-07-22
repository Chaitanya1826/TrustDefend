const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: function() { return !this.googleId && !this.githubId; } },
    phone: { type: String },
    dob: { type: Date },
    gender: { type: String, enum: ['Male', 'Female', 'Other', 'Prefer not to say'] },
    profilePicture: { type: String, default: '' },
    role: { type: String, enum: ['User', 'Free', 'Premium', 'Admin', 'Super Admin'], default: 'User' },
    verificationsRemaining: { type: Number, default: 1000 }, // Generous limit for free platform
    trustScore: { type: Number, default: 50, min: 0, max: 100 }, // For the Karma system
    sessionVersion: { type: Number, default: 0 },
    is2FAEnabled: { type: Boolean, default: false },
    twoFactorSecret: { type: String },
    googleId: { type: String },
    githubId: { type: String },
    devices: [{
        deviceType: String,
        ip: String,
        lastLogin: Date
    }],
    isActive: { type: Boolean, default: true },
    isEmailVerified: { type: Boolean, default: false },
    lastLogin: { type: Date },
    otp: { type: String },
    otpExpires: { type: Date },
    resetPasswordOtp: { type: String },
    resetPasswordExpire: { type: Date }
}, {
    timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function() {
    if (!this.isModified('password')) return;
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
    if (!this.password) return false;
    return await bcrypt.compare(candidatePassword, this.password);
};

// Add TTL index to automatically delete unverified users after 2 hours (7200 seconds)
userSchema.index(
    { createdAt: 1 },
    { expireAfterSeconds: 7200, partialFilterExpression: { isEmailVerified: false } }
);

module.exports = mongoose.model('User', userSchema);
