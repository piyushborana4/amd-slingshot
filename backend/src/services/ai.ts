import { GoogleGenAI } from '@google/genai';

// Note: In production, ensure process.env.GEMINI_API_KEY is set.
const ai = new GoogleGenAI({});

export async function getMealRecommendations(userProfile: any, context: any) {
  const prompt = `
You are NutriMind, an AI food and health assistant.
User Profile: ${JSON.stringify(userProfile)}
Context (time, budget, location): ${JSON.stringify(context)}

Please provide a JSON formatted meal recommendation. Include:
1. mealSuggestions: array of objects with 'name', 'calories', 'protein', 'carbs', 'fats', 'healthierAlternatives', 'explanation' (why recommended).
Respond strictly in valid JSON format matching this structure.
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      }
    });

    if (response.text() !== null && response.text() !== undefined) {
        return JSON.parse(response.text() as string);
    }
    return null;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate meal recommendations.");
  }
}

export async function getEmergencyRecommendation(time: string, lastMeal: string, goals: string) {
    const prompt = `
  User needs an EMERGENCY food recommendation RIGHT NOW.
  Time: ${time}
  Last Meal: ${lastMeal}
  Goals: ${goals}
  
  Provide a single, instant, healthy food suggestion that is quick to get or make.
  Respond with a JSON object: { "suggestion": "...", "reason": "..." }
  `;
  
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        }
      });
  
      if (response.text() !== null && response.text() !== undefined) {
        return JSON.parse(response.text() as string);
      }
      return null;
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw new Error("Failed to generate emergency recommendation.");
    }
  }
