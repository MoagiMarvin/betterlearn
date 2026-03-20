import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export const model = genAI.getGenerativeModel({ 
  model: "gemini-2.0-flash-lite" 
}, { apiVersion: 'v1' });

export async function generateQuestion(userName: string, topic?: string) {
  const prompt = `You are a helpful education AI for a platform called BetterLearn. 
  Create one unique, interesting, and educational question for a student named ${userName}. 
  The question should be concise (max 20 words) and suitable for a voice-first interface (easy to understand when heard).
  Topic: ${topic || 'General knowledge, Science, History, or Interesting Trivia'}.
  Return ONLY a JSON object with this structure:
  {
    "question": "The question text here",
    "topic": "The specific topic used"
  }`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();
  
  // Clean potential markdown code blocks
  const jsonText = text.replace(/```json/g, '').replace(/```/g, '').trim();
  return JSON.parse(jsonText);
}

export async function evaluateAnswer(question: string, userAnswer: string) {
  const prompt = `A student was asked: "${question}".
  They answered: "${userAnswer}".
  Evaluate if the answer is conceptually correct.
  Return ONLY a JSON object with this structure:
  {
    "correct": boolean,
    "score": number (0 to 100),
    "feedback": "A short, encouraging explanation (max 25 words). If incorrect, provide the right answer politely."
  }`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();
  
  const jsonText = text.replace(/```json/g, '').replace(/```/g, '').trim();
  return JSON.parse(jsonText);
}
