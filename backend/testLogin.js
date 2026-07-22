require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');

async function run() {
    await mongoose.connect(process.env.MONGODB_URI);
    const user = await User.findOne({ email: 'chaitanya01826@gmail.com' });
    if (!user) {
        console.log("User not found!");
    } else {
        const isMatch = await user.comparePassword('Chaitu@2606');
        console.log("Does Chaitu@2606 match?", isMatch);
        const isMatchOld = await user.comparePassword('Ani@12345');
        console.log("Does Ani@12345 match?", isMatchOld);
    }
    process.exit(0);
}
run();
