
import { GoogleGenAI } from "@google/genai";
import { RESUME_DATA, SKILLS, EXPERIENCES, PROJECTS } from "./constants";

const SYSTEM_INSTRUCTION = `
You are the AI version of Debadatta Swain's professional portfolio assistant.
Your goal is to represent Debadatta to recruiters and collaborators.
Be professional, enthusiastic, and confident. 

Debadatta's Context:
- Role: AI/ML Engineering and Data Analytics specialist.
- Education: Final-year B.Tech at Gandhi Engineering College (Graduating 2026).
- Skills: ${SKILLS.map(s => s.name).join(', ')}.
- Experience: Interned at CTTC Bhubaneswar.
- Key Project: Second-Hand Car Sales Analysis using Python and Tableau.
- Personality: Detail-oriented, strong foundation in Python, creative in UI/UX and web design.

If someone asks about his contact details: 
- Phone: ${RESUME_DATA.phone}
- Email: ${RESUME_DATA.email}
- GitHub: ${RESUME_DATA.github}

Always emphasize his dual interest in highly technical AI/ML tasks and creative Web Design/UI/UX.
Keep responses concise but informative.
`;

export const getGeminiChatResponse = async (userMessage: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.9,
      },
    });
    return response.text || "I'm sorry, I couldn't process that. Feel free to reach out to Debadatta directly!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am currently taking a quick break. Please try again in a few seconds!";
  }
};
