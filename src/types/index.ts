export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "leetcode" | "mail";
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  tag: string;
  description: string;
  problem: string;
  impact: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  status: "shipped" | "in-progress";
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  org: string;
  period: string;
  summary: string;
  points: string[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
