
import { GoogleGenAI, Type } from "@google/genai";

export const geminiService = {
  // Fix: Re-initialize GoogleGenAI inside method for up-to-date API key and follow guidelines
  async analyzeDesignImage(base64Image: string) {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      // Fix: Ensure contents follows correct structure { parts: [...] } for multiple inputs
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: base64Image
              }
            },
            {
              text: "Describe this henna design professionally. Identify the style (Arabic, Indian, etc.), key motifs, and recommend a fair market price (MRP) in USD and INR for a professional artist."
            }
          ]
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              style: { type: Type.STRING },
              motifs: { type: Type.ARRAY, items: { type: Type.STRING } },
              suggestedMRP_INR: { type: Type.NUMBER },
              complexity: { type: Type.STRING }
            }
          }
        }
      });
      // Fix: Direct access to response.text (not a method call)
      const jsonStr = response.text || '{}';
      return JSON.parse(jsonStr);
    } catch (error) {
      console.error("Gemini analysis error:", error);
      return null;
    }
  },

  // Fix: Added missing getDesignSuggestions method for AiDesignScout component
  async getDesignSuggestions(occasion: string, style: string) {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      // Fix: Direct access to response.text property and using recommended model
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Recommend a detailed henna design for the occasion: "${occasion}" in the style: "${style}". Include specific motifs, pattern placement, and complexity level.`,
      });
      return response.text || "No recommendation available.";
    } catch (error) {
      console.error("Gemini suggestion error:", error);
      return "Could not generate suggestion.";
    }
  }
};
