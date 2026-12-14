import mongoose from "mongoose";

const interviewReportSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  role: { type: String, required: true },
  category: { type: String, required: true },
  difficulty: { type: String, required: true },
  score: { type: Number, min: 0, max: 100, required: true },
  feedback: { type: String, required: true },
  strengths: { type: [String], default: [] },
  improvements: { type: [String], default: [] },
  questionsAnswered: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("InterviewReport", interviewReportSchema);
