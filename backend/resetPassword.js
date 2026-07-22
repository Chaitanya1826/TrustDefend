require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./src/models/User');

async function test() {
  await mongoose.connect(process.env.MONGODB_URI);
  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('Ani@12345', salt);
    
    await User.updateOne({ email: 'chaitanya01826@gmail.com' }, { password: hashedPassword });
    console.log("Password reset successfully for chaitanya01826@gmail.com");
  } catch(e) {
    console.error(e);
  }
  process.exit(0);
}
test();
