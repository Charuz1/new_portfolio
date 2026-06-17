export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  features: string[];
  image: string;
  github: string;
  live: string;
  category: string;
}

export interface Skill {
  name: string;
  icon: string;
  level: number;
  color: string;
}

export interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
  color: string;
}

export interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
  tech: string[];
  type: 'work' | 'education' | 'project';
}

export interface Service {
  id: number;
  title: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
}

export interface NavLink {
  name: string;
  href: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: React.ReactNode;
}

export interface Stat {
  label: string;
  value: string;
  icon: React.ReactNode;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
