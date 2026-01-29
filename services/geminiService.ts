
import { GoogleGenAI, Type } from "@google/genai";
import { QuizState, RecommendationResult } from "../types";

export const getPersonalizedRoutine = async (quiz: QuizState): Promise<RecommendationResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `Based on the following skin profile, provide a personalized skin care routine.
  Skin Type: ${quiz.skinType}
  Concerns: ${quiz.concerns.join(', ')}
  Main Goal: ${quiz.goals}
  
  Provide the response in a calming, expert voice.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          routineName: { type: Type.STRING },
          description: { type: Type.STRING },
          steps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                action: { type: Type.STRING },
                productHint: { type: Type.STRING }
              },
              required: ["title", "action", "productHint"]
            }
          },
          expertTip: { type: Type.STRING }
        },
        required: ["routineName", "description", "steps", "expertTip"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};
