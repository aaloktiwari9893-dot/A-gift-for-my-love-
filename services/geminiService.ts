
import { GoogleGenAI } from "@google/genai";

export const generateLoveNote = async (sender: string, receiver: string): Promise<string> => {
  // Always initialize with { apiKey: process.env.API_KEY } as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a very short, deeply romantic, and poetic Valentine's note from ${sender} to ${receiver}. Use emojis. Keep it under 50 words.`,
      config: {
        temperature: 1.0,
      },
    });
    // Use the .text property directly instead of calling it as a method
    return response.text || "I love you more than words can say. ❤️";
  } catch (error) {
    console.error("Error generating love note:", error);
    return `Dearest ${receiver}, every moment with you is a dream come true. Love, ${sender} ❤️`;
  }
};
