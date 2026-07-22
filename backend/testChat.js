require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function test() {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ role: 'user', parts: [{ text: 'How did you calculate this?' }] }],
      config: {
        systemInstruction: "You are an AI.",
      }
    });
    console.log(response.text);
  } catch (error) {
    console.error("Error:", error);
  }
}
test();
