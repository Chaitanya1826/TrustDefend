const fetch = require('node-fetch');

async function testFeatures() {
  console.log("1. Logging in...");
  
  // You might need to change node-fetch to standard fetch if using Node 18+
  // Since this is Node 24, global fetch is available. Let's use global fetch.
  
  try {
    const loginRes = await fetch('http://localhost:5000/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'anikethr493@gmail.com', password: 'Ani@12345' })
    });
    
    if (!loginRes.ok) {
        console.log("Login failed:", await loginRes.text());
        return;
    }
    
    const userData = await loginRes.json();
    const token = userData.token;
    console.log("Login successful! Token acquired.");

    console.log("\n2. Testing Enterprise Features (Salary Check, WHOIS, Remote Location, Web Search)...");
    
    const analyzeRes = await fetch('http://localhost:5000/api/verifications/analyze', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        opportunityType: 'Job',
        driveType: 'Off-Campus',
        roleTitle: 'Remote Data Entry Clerk',
        companyName: 'Google',
        jobDescription: 'Urgent hiring! Work from home for 2 hours a day and earn massive money. No experience needed! Message us on Telegram. Pay a ₹2000 processing fee.',
        location: 'Remote',
        salary: '₹10,00,000 per month',
        platform: 'WhatsApp',
        listingUrl: 'https://recentlyregisteredscamdomainexample.xyz',
        applyMethod: 'Telegram',
        recruiterName: 'John Scam',
        recruiterEmail: 'hr@recentlyregisteredscamdomainexample.xyz',
        recruiterPhone: '9999999999',
        contactMethod: 'Telegram',
        fileData: null,
        fileMimeType: null
      })
    });

    if (!analyzeRes.ok) {
        console.log("Analyze failed:", await analyzeRes.text());
        return;
    }

    const report = await analyzeRes.json();
    console.log("\n--- VERIFICATION REPORT GENERATED ---");
    console.log(`Risk Score: ${report.riskScore}/100`);
    console.log(`Verdict: ${report.verdict}`);
    console.log(`Explanation: ${report.explanation}`);
    console.log(`\nRed Flags Detected (${report.redFlags.length}):`);
    report.redFlags.forEach((flag, i) => console.log(`  ${i+1}. ${flag}`));
    console.log(`\nOfficial Contact Info Pulled for 'Remote':`);
    console.log(JSON.stringify(report.officialContact, null, 2));

  } catch (err) {
    console.error("Test script error:", err);
  }
}

testFeatures();
