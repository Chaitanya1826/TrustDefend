require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');

async function run() {
    await mongoose.connect(process.env.MONGODB_URI);
    const users = await User.find({ email: 'chaitanya01826@gmail.com' });
    console.log(`Found ${users.length} users with this email`);
    for(let user of users) {
        console.log(`User ID: ${user._id}`);
        console.log(`Username: ${user.username}`);
        console.log(`Password hash length: ${user.password ? user.password.length : 'none'}`);
        console.log(`Google ID: ${user.googleId || 'none'}`);
        console.log(`Role: ${user.role}`);
        const isMatch = await user.comparePassword('Chaitu@2606');
        console.log(`Does Chaitu@2606 match? ${isMatch}`);
        console.log("------------------------");
    }
    process.exit(0);
}
run();
