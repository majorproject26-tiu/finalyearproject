import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

function createToken(userId) {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is missing from backend/.env");
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d"
  });
}

export async function register(req, res) {
  try {
    const { fullName, email, password, education = "", jobRole = "" } = req.body;
    if (!fullName?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ message: "Full name, email and password are required." });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: "Password must contain at least 8 characters." });
    }
    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) return res.status(409).json({ message: "An account with this email already exists." });

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({
      fullName: fullName.trim(), email: normalizedEmail,
      password: hashedPassword, education, jobRole
    });
    const token = createToken(user._id);
    return res.status(201).json({
      message: "Account created successfully.", token,
      user: { id: user._id, fullName: user.fullName, email: user.email, education: user.education, jobRole: user.jobRole }
    });
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({ message: "Unable to create account. Please try again." });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email?.trim() || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid email or password." });
    }
    const token = createToken(user._id);
    return res.json({
      message: "Login successful.", token,
      user: { id: user._id, fullName: user.fullName, email: user.email, education: user.education, jobRole: user.jobRole }
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Unable to log in. Please try again." });
  }
}
