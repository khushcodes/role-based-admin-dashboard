import { GoogleGenAI } from "@google/genai";
import { AI_SYSTEM_INSTRUCTION } from "../constants";

export const generateDashboardInsights = async (data: object): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key not found");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // We use the flash model for speed on dashboard interactions
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze this dashboard data: ${JSON.stringify(data)}`,
      config: {
        systemInstruction: AI_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "No insights generated.";
  } catch (error) {
    console.error("Error generating insights:", error);
    return "Unable to generate insights at this time. Please check your API key configuration.";
  }
};
