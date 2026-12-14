import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import express from "express";
import jwt from "jsonwebtoken";
import { rateLimit } from "express-rate-limit";
import User from "../models/User.js";
import InterviewReport from "../models/InterviewReport.js";
import authRoutes from "../routes/authRoutes.js";
import aiRoutes from "../routes/aiRoutes.js";
import { setGeminiClientForTests } from "../services/gemini.js";

process.env.JWT_SECRET = "route-test-jwt-secret";
process.env.RECAPTCHA_SECRET_KEY = "route-test-recaptcha-secret";
process.env.GEMINI_API_KEY = "route-test-gemini-key";
process.env.GEMINI_MODEL = "gemini-3.8-flash";

const originalFetch = globalThis.fetch;
const originalFindOne = User.findOne;
const originalCreate = User.create;
const originalReportCreate = InterviewReport.create;
const originalReportFind = InterviewReport.find;
const createdUserId = "64b000000000000000000001";
let server;
let baseUrl;
let userRecord = null;
let lastGeminiCall;

const fakeClient = {
  interactions: {
    async create(request) {
      lastGeminiCall = request;
      const properties = request.response_format.schema.properties;
      let output;
      if (properties.title) {
        output = { title: "AI challenge", category: "Python", difficulty: "Easy", points: 20, duration: "10 min", question: "Reverse a string", hint: "Use a loop", solution: "Return the reversed value" };
      } else if (properties.summary) {
        output = { score: 88, summary: "Clear resume with useful project details.", skills: ["JavaScript", "React"], strengths: ["Projects are relevant"], improvements: ["Add measurable outcomes"] };
      } else if (properties.text) {
        output = { text: "Improved professional summary." };
      } else if (properties.strengths) {
        output = { score: 82, feedback: "Clear and relevant answers.", strengths: ["Good examples"], improvements: ["Add more detail"] };
      } else if (properties.feedback) {
        output = { score: 80, feedback: "The core solution is correct.", improvements: ["Handle empty input"] };
      } else if (properties.questions.items.type === "string") {
        output = { questions: ["What is a closure?", "How do you test a component?"] };
      } else {
        output = { questions: [{ question: "What is a closure?", answer: "A function with its lexical scope.", category: "JavaScript", difficulty: "Beginner" }] };
      }
      return { output_text: JSON.stringify(output) };
    }
  }
};

async function post(path, body, token) {
  return originalFetch(`${baseUrl}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: JSON.stringify(body)
  });
}

before(async () => {
  setGeminiClientForTests(fakeClient);
  globalThis.fetch = async (_url, options) => {
    const verificationToken = new URLSearchParams(options.body).get("response");
    return {
      ok: true,
      async json() {
        return { success: true, action: verificationToken === "register-token" ? "register" : "login", score: 0.9, hostname: "localhost" };
      }
    };
  };
  User.findOne = (query) => {
    const result = userRecord?.email === query.email ? userRecord : null;
    return Object.assign(Promise.resolve(result), { select: async () => result });
  };
  User.create = async (data) => {
    userRecord = { ...data, _id: createdUserId };
    return userRecord;
  };
  InterviewReport.create = async (data) => ({ ...data, id: "test-report-id", createdAt: new Date("2026-12-14T00:00:00Z") });
  InterviewReport.find = () => ({ sort() { return this; }, limit() { return this; }, async lean() { return []; } });

  const app = express();
  app.use(express.json({ limit: "8mb" }));
  app.use("/api/auth", rateLimit({ windowMs: 60_000, limit: 50 }), authRoutes);
  app.use("/api/ai", aiRoutes);
  server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  globalThis.fetch = originalFetch;
  User.findOne = originalFindOne;
  User.create = originalCreate;
  InterviewReport.create = originalReportCreate;
  InterviewReport.find = originalReportFind;
  setGeminiClientForTests(null);
});

test("auth registration and login routes still issue a JWT", async () => {
  const registration = await post("/api/auth/register", {
    fullName: "Test User", email: "test@example.com", password: "password123",
    education: "Undergraduate", jobRole: "Web Developer", recaptchaToken: "register-token"
  });
  assert.equal(registration.status, 201);

  const login = await post("/api/auth/login", {
    email: "test@example.com", password: "password123", recaptchaToken: "login-token"
  });
  assert.equal(login.status, 200);
  const data = await login.json();
  assert.equal(jwt.verify(data.token, process.env.JWT_SECRET).id, createdUserId);
});

test("AI endpoints reject unauthenticated callers", async () => {
  const response = await post("/api/ai/interviews/questions", { role: "Developer", category: "Technical", difficulty: "Easy" });
  assert.equal(response.status, 401);
});

test("all authenticated AI routes return their expected data", async () => {
  const token = jwt.sign({ id: createdUserId }, process.env.JWT_SECRET);

  const questionsResponse = await post("/api/ai/interviews/questions", { role: "Developer", category: "Technical", difficulty: "Easy" }, token);
  assert.equal(questionsResponse.status, 200);
  assert.equal((await questionsResponse.json()).questions.length, 2);
  assert.equal(lastGeminiCall.model, "gemini-3.8-flash");
  assert.equal(lastGeminiCall.response_format.mime_type, "application/json");

  const evaluationResponse = await post("/api/ai/interviews/evaluate", { role: "Developer", category: "Technical", difficulty: "Easy", answers: [{ question: "Q?", answer: "A." }] }, token);
  assert.equal(evaluationResponse.status, 200);
  assert.equal((await evaluationResponse.json()).score, 82);

  const reportsResponse = await originalFetch(`${baseUrl}/api/ai/interviews/reports`, { headers: { Authorization: `Bearer ${token}` } });
  assert.equal(reportsResponse.status, 200);

  const resumeResponse = await post("/api/ai/resumes/analyze", { fileName: "cv.pdf", fileData: "data:application/pdf;base64,JVBERi0x", role: "Developer" }, token);
  assert.equal(resumeResponse.status, 200);
  assert.equal((await resumeResponse.json()).score, 88);
  assert.equal(lastGeminiCall.input[1].mime_type, "application/pdf");

  const improveResponse = await post("/api/ai/resumes/improve", { section: "summary", text: "I build apps", role: "Developer" }, token);
  assert.equal(improveResponse.status, 200);
  assert.equal((await improveResponse.json()).text, "Improved professional summary.");

  const challengeResponse = await post("/api/ai/challenges/generate", { category: "Python", difficulty: "Easy" }, token);
  assert.equal(challengeResponse.status, 200);
  assert.equal((await challengeResponse.json()).title, "AI challenge");

  const gradeResponse = await post("/api/ai/challenges/evaluate", { category: "Python", question: "Reverse a string", answer: "Use slicing" }, token);
  assert.equal(gradeResponse.status, 200);
  assert.equal((await gradeResponse.json()).passed, true);

  const bankResponse = await post("/api/ai/questions/generate", { category: "JavaScript", difficulty: "Beginner", count: 1 }, token);
  assert.equal(bankResponse.status, 200);
  assert.equal((await bankResponse.json()).questions[0].answer, "A function with its lexical scope.");
});
