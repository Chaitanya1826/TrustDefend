require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function test() {
    const riskScore = 100;
    const redFlags = ['processing fee'];
    const prompt = `
      You are TrustDefend's NLP Analysis Assistant.
      
      Our proprietary mathematical heuristic engine has already analyzed this job opportunity and calculated a BASELINE RISK SCORE of 100/100.
      It identified the following mathematical red flags:
      processing fee
      
      YOUR TASK:
      Output the final combined results as a JSON object matching this exact schema:
      {
        "riskScore": (number, MUST BE >= 100 and <= 100),
        "verdict": (string),
        "redFlags": (array of strings),
        "explanation": (string),
        "recommendations": (array of strings)
      }
    `;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      console.log("Raw:", response.text);
      let rawText = response.text;
      rawText = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
      let result = JSON.parse(rawText);
      console.log("Parsed:", result);
    } catch(e) {
      console.error(e);
    }
}
test();
