require('dotenv').config();
const mongoose = require('mongoose');
const Notification = require('../src/models/notificationModel');
const User = require('../src/models/User');
const connectDB = require('../src/config/db');

const pushNotification = async () => {
  try {
    await connectDB();
    console.log('Connected to DB');

    const users = await User.find({});
    
    for (const user of users) {
      await Notification.create({
        user: user._id,
        type: 'admin',
        title: 'New Feature: Notifications! 🎉',
        message: 'The new TrustDefend notification system is now live. We will use this to keep you updated on critical security alerts and major platform updates.',
        link: '/notifications'
      });
    }

    console.log(`Pushed admin notification to ${users.length} users.`);
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

pushNotification();
