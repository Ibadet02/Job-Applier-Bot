import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

export const geminiModel = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY as string
);

async function listModels() {
  const models = geminiModel.getGenerativeModel({
    model: "xxx",
  });
  console.log(models);
}

listModels();
