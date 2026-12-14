import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import requireAuth from "../middleware/requireAuth.js";
import {
  analyzeResume,
  evaluateChallenge,
  evaluateInterview,
  generateChallenge,
  generateInterview,
  generateQuestionBank,
  getInterviewReports,
  improveResumeText
} from "../controllers/aiController.js";

const router = Router();
router.use(requireAuth, rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: "draft-7", legacyHeaders: false }));
router.post("/interviews/questions", generateInterview);
router.post("/interviews/evaluate", evaluateInterview);
router.get("/interviews/reports", getInterviewReports);
router.post("/resumes/analyze", analyzeResume);
router.post("/resumes/improve", improveResumeText);
router.post("/challenges/generate", generateChallenge);
router.post("/challenges/evaluate", evaluateChallenge);
router.post("/questions/generate", generateQuestionBank);

export default router;
