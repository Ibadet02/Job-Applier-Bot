import { userProfile } from "../config/userProfile";
import { geminiModel } from "./gemini";


export async function generateCoverLetter(jobDescription: string) {
    const prompt = `
        Write a tailored cover letter using my real background.

        MY BACKGROUND:
        ${JSON.stringify(userProfile, null, 2)}

        JOB DESCRIPTION:
        ${jobDescription}

        GUIDELINES:
        - 150-200 words
        - Professional, confident tone
        - Use my actual experience (NO FABRICATION)
        - Focus on relevant achievements
        - Output ONLY the letter text
    `

    const response = await geminiModel.generateContent(prompt);

    return response.response.text();
}