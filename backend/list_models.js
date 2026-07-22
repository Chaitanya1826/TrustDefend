require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');
const fs = require('fs');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function listModels() {
  try {
    const response = await ai.models.list();
    // Assuming the response is an iterable or array of models
    let available = [];
    for await (const model of response) {
      available.push(model.name);
    }
    fs.writeFileSync('available_models.txt', available.join('\n'));
    console.log("Successfully wrote models to available_models.txt");
  } catch (err) {
    fs.writeFileSync('available_models.txt', "Error: " + err.message);
  }
}

listModels();
