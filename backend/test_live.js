const axios = require('axios');

async function testEngine() {
  try {
    console.log("Logging in...");
    const loginRes = await axios.post('http://localhost:5000/api/users/login', {
      email: 'bchaitan@gitam.in',
      password: 'Chaitu@1826'
    });
    const token = loginRes.data.token;
    console.log("Login successful. Token acquired.");

    console.log("Testing verification engine...");
    const verifyRes = await axios.post('http://localhost:5000/api/verifications/analyze', {
      companyName: 'TCS',
      jobDescription: 'pay 10k for fee.',
      roleTitle: 'Software Engineer',
      location: 'India'
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log("RESPONSE DATA:");
    console.log(JSON.stringify(verifyRes.data, null, 2));

  } catch (error) {
    console.error("TEST FAILED:");
    if (error.response) {
      console.error(error.response.data);
    } else {
      console.error(error.message);
    }
  }
}

testEngine();
