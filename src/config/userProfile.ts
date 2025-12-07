import { UserProfile } from "./types";


export const userProfile: UserProfile = {
  name: "Ibadet Ismayilov",
  title: "Full Stack Developer",
  summary:
    "Frontend-focused full stack engineer with experience in React, Node.js, Express, and modern web tooling.",
  skills: [
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "MongoDB",
    "TypeScript",
    "TailwindCSS",
    "REST APIs",
  ],
  experience: [
    {
      company: "TechCorp",
      role: "Frontend Developer",
      period: "2022 - Present",
      bullets: [
        "Built UI with React + TailwindCSS",
        "Implemented reusable components and custom hooks",
        "Optimized rendering, improving performance by 30%",
      ],
    },
  ],
  projects: [
    {
      name: "Portfolio Platform",
      description: "A JAMStack platform for developers to showcase work",
      tech: ["React", "Next.js", "TailwindCSS"],
    },
  ],
  education: {
    school: "Budapest Tech University",
    degree: "BSc Computer Science",
    year: "2020",
  },
};
