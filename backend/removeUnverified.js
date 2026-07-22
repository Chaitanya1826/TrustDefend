const mongoose = require('mongoose');
const User = require('./src/models/User');
require('dotenv').config();

async function cleanDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to DB');
        
        const result = await User.deleteMany({ isEmailVerified: false });
        console.log(`Deleted ${result.deletedCount} unverified users.`);
        
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

cleanDB();
