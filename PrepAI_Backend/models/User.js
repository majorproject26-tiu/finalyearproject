import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 8, select: false },
  education: { type: String, default: "" },
  jobRole: { type: String, default: "" }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
