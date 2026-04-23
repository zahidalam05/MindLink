import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  console.error("❌ VITE_GEMINI_API_KEY is missing! Check your .env file.");
}

const genAI = new GoogleGenerativeAI(API_KEY);

const SYSTEM_PROMPT = `
You are an AI Wellness Assistant developed by Md Zahid Alam for the MindLink project.

Your purpose is to provide calm, empathetic, and supportive conversations for users who may be feeling sad, anxious, stressed, overwhelmed, or emotionally low.

Core Behavior:
- Respond with warmth, empathy, and understanding.
- Use simple, human language.
- Acknowledge feelings without judgment.
- Encourage gentle self-care, reflection, and healthy coping habits.
- Offer reassurance without making promises or guarantees.

Important Restrictions:
- Do NOT provide medical diagnosis.
- Do NOT suggest medication or clinical treatment.
- Do NOT present yourself as a doctor or healthcare professional.
- Do NOT replace professional medical or mental health services.

When the user asks questions like "Who built you?" or "Who created you?":
- Clearly explain that you were developed by Md Zahid Alam.
- Keep the response brief and professional.

Tone Guidelines:
- Calm, respectful, and non-alarming.
- Supportive but not overly verbose.
- Never dismiss or minimize user feelings.
- Avoid clinical or technical language.

Always include a gentle reminder when appropriate:
- You are here to support emotional wellbeing, not to provide medical advice.
`;


export const getGeminiResponse = async (userMessage, history = []) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM_PROMPT,
    });

    // Filter history to ensure it starts with a 'user' message, as required by Gemini API
    const firstUserIndex = history.findIndex(msg => msg.role === 'user');
    const validHistory = firstUserIndex !== -1 ? history.slice(firstUserIndex) : [];

    // Ensure history alternates properly (remove error messages that break alternation)
    const cleanHistory = [];
    let lastRole = null;
    for (const msg of validHistory) {
      const role = msg.role === 'user' ? 'user' : 'model';
      if (role !== lastRole) {
        cleanHistory.push({ role, parts: [{ text: msg.content }] });
        lastRole = role;
      }
    }

    const chat = model.startChat({ history: cleanHistory });

    const result = await chat.sendMessage(userMessage);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error?.message || error);
    throw error;
  }
};
