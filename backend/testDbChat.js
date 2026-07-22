require('dotenv').config();
const mongoose = require('mongoose');
const { GoogleGenAI } = require('@google/genai');
const Verification = require('./src/models/Verification');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function test() {
  await mongoose.connect(process.env.MONGODB_URI);
  try {
    const verification = await Verification.findOne().sort({createdAt: -1});
    console.log("Found:", verification.companyName);

    const message = "why this score";
    
    const systemInstruction = `
            You are TrustDefend's Hybrid Career Advisor AI. 
            The user is asking a follow-up question about a specific job/opportunity they analyzed.
            
            Here is the context of the opportunity:
            Company: ${verification.companyName}
            Description: ${verification.jobDescription}
            Your previous Hybrid Verdict: ${verification.verdict} (Risk Score: ${verification.riskScore})
            Your previous Red Flags: ${verification.redFlags ? verification.redFlags.join(', ') : ''}
            
            Please answer the user's question directly and concisely based on this context. 
            Explain how the heuristic math combined with NLP to reach this conclusion.
            Do not use markdown code blocks like \`\`\`json, just return normal conversational text.
        `;

    const contents = [];
    contents.push({ role: 'user', parts: [{ text: message }] });

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents,
        config: {
            systemInstruction: systemInstruction,
        }
    });

    console.log("Success:", response.text);
  } catch (error) {
    console.error("Chat API Error:", error.message || error);
    if(error.response) console.error(JSON.stringify(error.response));
  }
  process.exit(0);
}
test();
