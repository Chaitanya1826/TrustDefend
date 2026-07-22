require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');

async function test() {
  await mongoose.connect(process.env.MONGODB_URI);
  try {
    const users = await User.find({});
    console.log("Users in DB:");
    users.forEach(u => console.log(u.email));
  } catch(e) {
    console.error(e);
  }
  process.exit(0);
}
test();
