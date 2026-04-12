// import {
//     GoogleGenAI,
//     createUserContent,
//     createPartFromUri,
// } from "@google/genai";
// import dotenv from "dotenv";

// dotenv.config();
// const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// async function main() {
//     const image = await ai.files.upload({
//         file: "./src/assets/ear.jpg",
//     });
//     const response = await ai.models.generateContent({
//         model: "gemini-3-flash-preview",
//         contents: [
//             createUserContent([
//                 "Analyze the uploaded food image and return a JSON object with the following fields:\n" +
//                 "- name: the name of the dish\n" +
//                 "- weight_grams: approximate weight of the dish in grams\n" +
//                 "- calories: estimated calories\n" +
//                 "- protein: grams of protein\n" +
//                 "- fat: grams of fat\n" +
//                 "- carbs: grams of carbohydrates\n" +
//                 "Make sure the JSON is valid and contains only these keys.\n\n" +
//                 "Example:\n" +
//                 "{\n" +
//                 '  "name": "Chicken Salad",\n' +
//                 '  "weight_grams": 350,\n' +
//                 '  "calories": 400,\n' +
//                 '  "protein": 30,\n' +
//                 '  "fat": 15,\n' +
//                 '  "carbs": 25\n' +
//                 "}",
//                 createPartFromUri(image.uri, image.mimeType),
//             ]),
//         ],
//         config: {
//             systemInstruction: "You are an assistant specialized in analyzing food images. Always respond in valid JSON format with the following keys: name, weight_grams, calories, protein, fat, carbs. Do not include any extra text, explanations, or comments. Only return JSON.",
//         },
//     });
//     console.log(response.text);
// }

// await main();
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

export const analyzeFoodImage = async (imageUrl) => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: [
                {
                    role: "user",
                    parts: [
                        {
                            fileData: {
                                fileUri: imageUrl,
                                mimeType: "image/jpeg",
                            },
                        },
                        {
                            text: `
You are a food recognition AI.

Analyze the image and return ONLY valid JSON:

{
  "name": string,
  "weight_grams": number,
  "calories": number,
  "protein": number,
  "fat": number,
  "carbs": number
}

Rules:
- Be accurate (do NOT guess random dishes)
- If it's simple food (e.g. tomato, cucumber) — say it directly
- No markdown
- No explanation
- Only JSON
              `,
                        },
                    ],
                },
            ],
            config: {
                temperature: 0.2, // 🔥 менше фантазії
            },
        });

        return response.text;
    } catch (error) {
        console.log("Gemini error:", error);
        throw error;
    }
};