require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function test() {
  const modelsToTry = ['gemini-2.5-flash', 'gemini-1.5-flash', 'gemini-1.5-pro'];
  
  for (const model of modelsToTry) {
    console.log(`\nTesting ${model}...`);
    try {
      const response = await ai.models.generateContent({
        model: model,
        contents: "Return a JSON object with a single key 'status' set to 'ok'.",
        config: {
          responseMimeType: "application/json"
        }
      });
      console.log(`${model} SUCCESS! Response:`, response.text);
    } catch (err) {
      console.error(`${model} FAILED:`, err.message);
    }
  }
}

test();
