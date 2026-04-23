import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config({ path: "d:/BACKEND/MindLink/mind-connect/frontend/.env" });

const API_KEY = process.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  console.error("❌ VITE_GEMINI_API_KEY is missing! Check your .env file.");
  process.exit(1);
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

const getGeminiResponse = async (userMessage, history = []) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM_PROMPT,
    });

    const firstUserIndex = history.findIndex(msg => msg.role === 'user');
    const validHistory = firstUserIndex !== -1 ? history.slice(firstUserIndex) : [];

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
    console.error("Gemini API Error Details:", error);
    throw error;
  }
};

async function test() {
  const history = [
    { role: 'user', content: "Hello there. It's nice to hear from you." },
    { role: 'model', content: "How are you feeling today? I'm here to listen if you'd like to share anything that's on your mind." }
  ];
  try {
    const res = await getGeminiResponse("who built you?", history);
    console.log("Response:", res);
  } catch (e) {
    console.log("Failed test 1");
  }

  const history2 = [
    { role: 'user', content: "Hello there. It's nice to hear from you." },
    { role: 'model', content: "How are you feeling today? I'm here to listen if you'd like to share anything that's on your mind." },
    { role: 'user', content: "who built you?" },
    { role: 'model', content: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment." },
    { role: 'user', content: "i am feel sadness?" },
    { role: 'model', content: "I hear you. Feeling sadness can be really heavy, and it's completely okay to feel that way.\n\nSometimes just acknowledging it can be a first step. Would you like to talk a little bit about what's making you feel sad, or would you prefer to just sit with the feeling for a bit? I'm here to listen without judgment.\n\nRemember, I'm here to support your emotional well-being." }
  ];

  try {
    const res2 = await getGeminiResponse("wha i shoud do ??", history2);
    console.log("Response 2:", res2);
  } catch (e) {
    console.log("Failed test 2");
  }
}

test();
