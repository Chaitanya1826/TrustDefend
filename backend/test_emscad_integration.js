const { predictJobScam } = require('./src/ml/emscadScorer');
const fs = require('fs');
const path = require('path');

console.log("================== TESTING EMSCAD ML SCORER IN NODE ==================");

// Test 1: Real-world scam job post
const scamJob = "Immediate opening for Data Entry Specialist. Work from home and earn $600 daily. Candidate must transfer refundable equipment insurance deposit to begin.";
const scamResult = predictJobScam(scamJob);
console.log("\n[TEST 1] Scam Sample Result:");
console.log(scamResult);

// Test 2: Legitimate software engineering job post
const legitJob = "Senior Full Stack Software Engineer at technology startup. Responsibilities include designing scalable React frontends and Node.js REST APIs. Requirements: Bachelor's degree in CS and 3+ years experience in web development.";
const legitResult = predictJobScam(legitJob);
console.log("\n[TEST 2] Legit Sample Result:");
console.log(legitResult);

// Test 3: Company reputation reviews check
const reviewsPath = path.join(__dirname, 'src/utils/company_reputation_reviews.json');
if (fs.existsSync(reviewsPath)) {
    const reviews = JSON.parse(fs.readFileSync(reviewsPath, 'utf8'));
    console.log(`\n[TEST 3] Company Reviews Index: Loaded ${Object.keys(reviews).length} companies.`);
    
    // Test some lookups
    const sampleCompanies = ['corcoran sawyer smith', 'amazon', 'google', 'unknown fake enterprise 999'];
    sampleCompanies.forEach(c => {
        console.log(`  Reviews for "${c}":`, reviews[c] !== undefined ? `${reviews[c]} reviews` : "Not in dataset (0 reviews)");
    });
}

console.log("\n================== ALL TESTS FINISHED ==================");
