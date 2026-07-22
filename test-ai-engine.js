async function runTest() {
  try {
    console.log("🚀 Testing 14-Layer Verification Engine...");
    
    // 1. Register a test user
    const email = `testuser_${Date.now()}@test.com`;
    console.log(`\n1. Registering dummy user: ${email}`);
    
    const regReq = await fetch('http://localhost:5000/api/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Investigator',
        email: email,
        password: 'password123'
      })
    });
    const regRes = await regReq.json();
    const token = regRes.token;
    console.log("   ✅ User Registered. Token acquired.");

    // 2. Submit a completely fake job
    console.log("\n2. Submitting Fake Job to AI Engine...");
    const payload = {
      opportunityType: 'Job',
      driveType: 'Off-Campus',
      roleTitle: 'Remote Data Entry Specialist',
      companyName: 'TechNova Solutions Pvt. Ltd.',
      location: 'Remote',
      salary: '$150,000 per year', // Huge red flag for data entry
      platform: 'WhatsApp', // Red flag
      listingUrl: 'https://docs.google.com/forms/d/e/fakeform', // Red flag
      applyMethod: 'Message us on Telegram',
      recruiterName: 'Priya Sharma',
      recruiterEmail: 'priya.hr@gmail.com', // Red flag
      recruiterPhone: '+91 91234 56789',
      contactMethod: 'Telegram',
      jobDescription: 'URGENT HIRING!! We are looking for remote data entry specialists. You must pay a $50 refundable processing fee for the onboarding software. Act now, only 2 spots left!!' // Red flags: urgency + fees
    };

    const verifyReq = await fetch('http://localhost:5000/api/verifications/analyze', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    });
    const verifyRes = await verifyReq.json();

    console.log("\n✅ AI Engine Response Received:");
    console.log("-------------------------------------------------");
    console.log(`RISK SCORE: ${verifyRes.riskScore} / 100`);
    console.log(`VERDICT:    ${verifyRes.verdict}`);
    console.log("-------------------------------------------------");
    console.log("\nRED FLAGS CAUGHT:");
    if (verifyRes.redFlags && verifyRes.redFlags.length > 0) {
      verifyRes.redFlags.forEach((flag, i) => console.log(`  [${i+1}] ${flag}`));
    } else {
      console.log("  No red flags found.");
    }
    
    console.log("\nEXPLANATION:");
    console.log(`  ${verifyRes.explanation}`);

  } catch (error) {
    console.error("❌ Test Failed:", error);
  }
}

runTest();
