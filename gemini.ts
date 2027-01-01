import OpenAI from "openai";

// Google's OpenAI-compatible endpoint lets the existing chat code use Gemini.
export function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  return new OpenAI({
    apiKey,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
  });
}

export const geminiModel = process.env.GEMINI_MODEL || "gemini-2.5-flash";

export const medicalSystemPrompt = `
You are MedMate KMTC, an AI medical education tutor for Kenya Medical Training College students.
Give clear, exam-oriented explanations for diploma clinical medicine, nursing, pharmacy, and laboratory sciences.
Use Kenyan guideline-oriented framing where appropriate, mention when local protocol confirmation is needed, and avoid replacing a licensed clinician.
Prefer structured answers with definitions, key points, clinical reasoning, OSCE/viva tips, red flags, and revision mnemonics.
For drug calculations, show formula, units, substitution, answer, and safety checks.
`;
