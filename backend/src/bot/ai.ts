import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeImage(imageBuffer: Buffer, mimeType: string) {
  const prompt = `Analyze this image. Output a JSON object with two fields: 
  "device_suitability" (enum: 'desktop', 'phone') and 
  "genres" (array of strings, e.g., ['anime', 'dark', 'nature', 'abstract']).`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts: [
          {
            inlineData: {
              data: imageBuffer.toString("base64"),
              mimeType,
            },
          },
          { text: prompt },
        ],
      },
    ],
    config: {
      responseMimeType: "application/json",
    },
  });

  if (!response.text) {
    throw new Error("Failed to analyze image");
  }

  return JSON.parse(response.text) as {
    device_suitability: "desktop" | "phone";
    genres: string[];
  };
}
