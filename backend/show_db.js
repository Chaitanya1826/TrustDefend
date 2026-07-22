require('dotenv').config();
const mongoose = require('mongoose');

const connectAndPrint = async () => {
    try {
        console.log("Connecting to Database...");
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("✅ Successfully Connected!");
        
        const db = mongoose.connection.db;
        
        console.log("\n==========================================");
        console.log("🧑‍💻 ALL REGISTERED USERS IN DATABASE");
        console.log("==========================================\n");
        const users = await db.collection('users').find({}).toArray();
        if (users.length === 0) console.log("No users found.");
        else console.dir(users, { depth: null, colors: true });

        console.log("\n==========================================");
        console.log("📄 ALL GENERATED SCAM REPORTS IN DATABASE");
        console.log("==========================================\n");
        const verifications = await db.collection('verifications').find({}).toArray();
        if (verifications.length === 0) console.log("No reports found.");
        else console.dir(verifications, { depth: null, colors: true });

        process.exit(0);
    } catch (err) {
        console.error("Error connecting:", err);
        process.exit(1);
    }
};

connectAndPrint();
