export interface Project {
  title: string;
  description: string;
  techStack: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  status: string;
  expectedGraduation: string;
}

export interface Skills {
  languages: string[];
  machineLearning: string[];
  dataVisualization: string[];
  tools: string[];
  strengths: string[];
}

export interface ResumeData {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  objective: string;
  education: Education;
  skills: Skills;
  projects: Project[];
  certifications: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "model" | "system";
  text: string;
  timestamp: Date;
}
