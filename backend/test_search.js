const { GoogleGenAI } = require('@google/genai');
require('dotenv').config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function testSearch() {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: 'Does Google have a Software Engineer opening in Hyderabad?',
      tools: [{ googleSearch: {} }] // Trying standard googleSearch tool syntax
    });
    console.log(response.text);
    if (response.candidates[0].groundingMetadata) {
      console.log('Search Grounding Metadata found!');
    }
  } catch (error) {
    console.error(error);
  }
}
testSearch();
