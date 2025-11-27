import { GoogleGenAI } from "@google/genai";
import { ANALYSIS_PROMPT } from "../constants";
import { AnalysisResponse } from "../types";

export const analyzeSkinImage = async (base64Image: string): Promise<AnalysisResponse> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key not found");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Clean base64 string if it contains metadata header
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, "");

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: cleanBase64,
            },
          },
          {
            text: ANALYSIS_PROMPT,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const data = JSON.parse(text);
    
    // Validate shape
    if (typeof data.estimatedAge !== 'number') throw new Error("Invalid response format");

    return {
      metrics: {
        fineLines: data.fineLines || 0,
        textureElasticity: data.textureElasticity || 0,
        volumeSagging: data.volumeSagging || 0,
        eyeArea: data.eyeArea || 0,
        pigmentation: data.pigmentation || 0,
        estimatedAge: data.estimatedAge,
      },
      summary: data.summary || "Analysis complete."
    };

  } catch (error) {
    console.error("Skin Analysis Failed:", error);
    throw error;
  }
};
