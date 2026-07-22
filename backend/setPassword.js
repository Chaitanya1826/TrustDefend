require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./src/models/User');

async function run() {
    await mongoose.connect(process.env.MONGODB_URI);
    const user = await User.findOne({ email: 'chaitanya01826@gmail.com' });
    if (user) {
        user.password = 'Chaitu@2606'; // Set to what the user wants
        await user.save(); // Triggers the pre-save hook to hash the password
        console.log("Password updated successfully!");
    } else {
        console.log("User not found!");
    }
    process.exit(0);
}
run();
