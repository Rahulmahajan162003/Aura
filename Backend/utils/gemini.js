import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";

// This will now safely check the key
const apiKey = process.env.GEMINI_API_KEY;
console.log("What key is Gemini trying to use?", apiKey ? `A key ending in... ${apiKey.slice(-5)}` : "IT IS UNDEFINED");

// 1. Initialize the Google Generative AI client
const genAI = new GoogleGenerativeAI(apiKey);

/**
 * Gets a response from the Gemini API.
 * @param {string} message - The user's message.
 * @returns {Promise<string>} - The AI's text response.
 */
export const getGeminiAPIResponse = async (message) => {
  try {
    // ***** FIX: Changed model to gemini-1.5-flash-latest *****
    const model = genAI.getGenerativeModel({ model: "gemini-1.0-pro" });

    // Send the user's message to the model
    const result = await model.generateContent(message);
    const response = await result.response;
    
    // Get the text from the response
    const text = response.text();
    
    return text;

  } catch (err) {
    console.error("GEMINI API ERROR:", err);
    return "Sorry, I'm having trouble connecting to the AI right now.";
  }
};