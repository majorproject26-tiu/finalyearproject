
import mongoose from "mongoose";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.error("MONGODB_URI is missing from PrepAI_Backend/.env");
    return;
  }

  let retryDelay = 5000;

  while (mongoose.connection.readyState !== 1) {
    try {
      await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 10000
      });

      console.log(`MongoDB connected: ${mongoose.connection.host}`);
      return;
    } catch (error) {
      console.error("MongoDB connection failed:", error.message);
      console.log(`Retrying MongoDB connection in ${retryDelay / 1000} seconds...`);

      await delay(retryDelay);
      retryDelay = Math.min(retryDelay * 2, 30000);
    }
  }
}
