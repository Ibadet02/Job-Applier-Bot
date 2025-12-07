import dotenv from "dotenv";
import { generateCoverLetter } from "./llm/coverLetter";
import { generateResume } from "./llm/resume";

dotenv.config();

async function main() {
  console.log("App is starting...");

  const jobDescription = `We are seeking a Frontend React Developer with experience in modern UI development,
  REST APIs, TypeScript, and component architecture.`;

  const coverLetter = await generateCoverLetter(jobDescription);
  const resume = await generateResume(jobDescription);

  console.log("========== RESUME ==========");
  console.log(JSON.stringify(resume, null, 2));

  console.log("\n========== COVER LETTER ==========");
  console.log(coverLetter);
}

main();
