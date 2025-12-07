export interface Experience {
  company: string;
  role: string;
  period: string;
  bullets: string[];
}

export interface Project {
  name: string;
  description: string;
  tech: string[];
}

export interface Education {
  school: string;
  degree: string;
  year: string;
}

export interface UserProfile {
  name: string;
  title: string;
  summary: string;
  skills: string[];
  experience: Experience[];
  projects: Project[];
  education: Education;
}