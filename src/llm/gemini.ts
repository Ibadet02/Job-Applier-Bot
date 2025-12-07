import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

export const geminiModel = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY as string
).getGenerativeModel({
  model: "gemini-2.5-flash"
});

