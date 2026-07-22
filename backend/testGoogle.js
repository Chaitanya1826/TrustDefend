require('dotenv').config();
const { OAuth2Client } = require('google-auth-library');
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

async function test() {
  try {
    const ticket = await client.verifyIdToken({
      idToken: "fake_token_just_to_see_the_error",
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    console.log("Success");
  } catch (err) {
    console.error("Google Auth Error:", err.message);
  }
}
test();
