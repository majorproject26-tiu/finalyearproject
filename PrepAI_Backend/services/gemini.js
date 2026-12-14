import { GoogleGenAI } from "@google/genai";

let clientOverride;

export function setGeminiClientForTests(client) {
  clientOverride = client;
}

const jsonObject = (properties, required = Object.keys(properties)) => ({
  type: "object",
  properties,
  required,
  additionalProperties: false
});

export const aiSchemas = {
  interviewQuestions: jsonObject({ questions: { type: "array", items: { type: "string" } } }),
  interviewEvaluation: jsonObject({
    score: { type: "integer" },
    feedback: { type: "string" },
    strengths: { type: "array", items: { type: "string" } },
    improvements: { type: "array", items: { type: "string" } }
  }),
  resumeAnalysis: jsonObject({
    score: { type: "integer" },
    summary: { type: "string" },
    skills: { type: "array", items: { type: "string" } },
    strengths: { type: "array", items: { type: "string" } },
    improvements: { type: "array", items: { type: "string" } }
  }),
  challenge: jsonObject({
    title: { type: "string" },
    category: { type: "string" },
    difficulty: { type: "string" },
    points: { type: "integer" },
    duration: { type: "string" },
    question: { type: "string" },
    hint: { type: "string" },
    solution: { type: "string" }
  }),
  challengeEvaluation: jsonObject({
    score: { type: "integer" },
    feedback: { type: "string" },
    improvements: { type: "array", items: { type: "string" } }
  }),
  questionBank: jsonObject({
    questions: {
      type: "array",
      items: jsonObject({
        question: { type: "string" },
        answer: { type: "string" },
        category: { type: "string" },
        difficulty: { type: "string" }
      })
    }
  }),
  resumeText: jsonObject({ text: { type: "string" } })
};

function getGeminiClient() {
  if (clientOverride) return clientOverride;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const error = new Error("AI is not configured. Add GEMINI_API_KEY to PrepAI_Backend/.env and restart the backend.");
    error.status = 503;
    throw error;
  }
  return new GoogleGenAI({ apiKey });
}

export async function generateJSON({ instructions, input, schema, pdfBase64, maxOutputTokens = 1400 }) {
  const client = getGeminiClient();
  const prompt = `Instructions:\n${instructions}\n\nRequest:\n${input}`;
  const contents = pdfBase64
    ? [
        { type: "text", text: prompt },
        { type: "document", mime_type: "application/pdf", data: pdfBase64 }
      ]
    : prompt;

  try {
    const response = await client.interactions.create({
      model: process.env.GEMINI_MODEL || "gemini-3.8-flash",
      input: contents,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema
      },
      generation_config: {
        max_output_tokens: maxOutputTokens,
        temperature: 0.3
      },
      store: false
    });
    const text = response.output_text;
    if (!text) {
      const error = new Error("Gemini returned an empty response. Please try again.");
      error.status = 502;
      throw error;
    }
    try {
      return JSON.parse(text);
    } catch {
      const error = new Error("Gemini returned an unreadable response. Please try again.");
      error.status = 502;
      throw error;
    }
  } catch (error) {
    if (error.status) throw error;
    const status = Number(error.status || error.code);
    const mapped = new Error(
      status === 401 || status === 403
        ? "Gemini rejected the API key or model. Check GEMINI_API_KEY and GEMINI_MODEL in the backend .env file."
        : status === 429
          ? "Gemini API quota or rate limit reached. Check Google AI Studio usage and limits."
          : "The Gemini service could not complete this request. Please try again."
    );
    mapped.status = status === 429 ? 429 : status === 401 || status === 403 ? 503 : 502;
    console.error("Gemini request failed with status:", status || error.name || "unknown");
    throw mapped;
  }
}
