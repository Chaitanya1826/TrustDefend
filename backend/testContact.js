require('dotenv').config();
const mongoose = require('mongoose');
const ContactMessage = require('./src/models/ContactMessage');
const { sendContactEmail } = require('./src/utils/sendEmail');

async function test() {
  await mongoose.connect(process.env.MONGODB_URI);
  try {
    const name = "Chaitanya Reddy";
    const email = "chaitanya01826@gmail.com";
    const message = "Subject: hi\n\nwelcome";
    
    const newContact = await ContactMessage.create({ name, email, message });
    console.log("Created in DB:", newContact._id);
    
    const emailResult = await sendContactEmail(name, email, message);
    console.log("Email Result:", emailResult);
  } catch(e) {
    console.error("Error:", e.message || e);
  }
  process.exit(0);
}
test();
