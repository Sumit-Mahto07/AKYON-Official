export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  href: string;
}

export interface Industry {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  client: string;
  industry: string;
  services: string[];
  image: string;
  href: string;
  results: ProjectResult[];
}

export interface ProjectResult {
  metric: string;
  value: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  social: SocialLinks;
}

export interface SocialLinks {
  linkedin?: string;
  twitter?: string;
  github?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  image: string;
  href: string;
  readTime: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  suffix?: string;
  prefix?: string;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  href: string;
}

export interface ProcessStep {
  id: string;
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface Technology {
  id: string;
  name: string;
  category: string;
  icon: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
}

export interface AIMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}
