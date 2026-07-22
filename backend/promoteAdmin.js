require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');

async function run() {
    await mongoose.connect(process.env.MONGODB_URI);
    const user = await User.findOneAndUpdate(
        { email: 'chaitanya01826@gmail.com' },
        { role: 'Super Admin' },
        { new: true }
    );
    console.log("Updated User Role:", user.role);
    process.exit(0);
}
run();
