import { userProfile } from "../config/userProfile";
import { geminiModel } from "./gemini";

export async function generateResume(jobDescription: string) {
  const prompt = `
    You are an expert technical resume writer.
    Use my REAL background below. DO NOT invent fake experience.
    You may reword, rephrase, and reorganize my history to match the job.

    MY BACKGROUND:
    ${JSON.stringify(userProfile, null, 2)}

    JOB DESCRIPTION:
    ${jobDescription}

    TASK:
    Create a tailored resume in JSON format:

    {
    "name": "",
    "title": "",
    "summary": "",
    "skills": [],
    "experience": [],
    "projects": [],
    "education": {}
    }

    IMPORTANT:
    - Use my real experience only
    - Rephrase to match job keywords
    - Keep everything truthful
    - Write with strong action verbs
    - Output ONLY valid JSON
  `;

  const response = await geminiModel.generateContent(prompt);

  return response.response.text();
}
