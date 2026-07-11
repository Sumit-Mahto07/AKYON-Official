import { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "medai-platform",
    title: "MedAI Diagnostic Platform",
    description: "AI-powered medical imaging analysis platform that reduces diagnostic time by 60% for radiologists.",
    client: "HealthFirst Systems",
    industry: "Healthcare",
    services: ["AI & Machine Learning", "Cloud Solutions", "Web Development"],
    image: "/images/projects/medai.jpg",
    href: "/projects/medai-platform",
    results: [
      { metric: "Diagnostic Speed", value: "60%", description: "Faster diagnosis" },
      { metric: "Accuracy", value: "98.5%", description: "Detection accuracy" },
      { metric: "ROI", value: "340%", description: "Return on investment" },
    ],
  },
  {
    id: "finflow-trading",
    title: "FinFlow Trading Engine",
    description: "High-frequency trading platform processing 1M+ transactions per second with sub-millisecond latency.",
    client: "Capital Dynamics",
    industry: "Finance",
    services: ["Cloud Solutions", "Data Analytics", "Cybersecurity"],
    image: "/images/projects/finflow.jpg",
    href: "/projects/finflow-trading",
    results: [
      { metric: "Throughput", value: "1M+", description: "Transactions/second" },
      { metric: "Latency", value: "<1ms", description: "Processing time" },
      { metric: "Uptime", value: "99.99%", description: "System availability" },
    ],
  },
  {
    id: "shopverse-ecommerce",
    title: "ShopVerse Commerce Platform",
    description: "AI-personalized e-commerce platform serving 50M+ users with real-time recommendation engine.",
    client: "RetailX Global",
    industry: "E-Commerce",
    services: ["Web Development", "AI & Machine Learning", "Data Analytics"],
    image: "/images/projects/shopverse.jpg",
    href: "/projects/shopverse-ecommerce",
    results: [
      { metric: "Conversion", value: "45%", description: "Increase in conversions" },
      { metric: "Users", value: "50M+", description: "Active users" },
      { metric: "Revenue", value: "220%", description: "Revenue growth" },
    ],
  },
  {
    id: "edulearn-platform",
    title: "EduLearn AI Tutor",
    description: "Adaptive learning platform with AI tutoring that personalizes education for 2M+ students globally.",
    client: "EduTech Innovations",
    industry: "Education",
    services: ["AI & Machine Learning", "Mobile Development", "Web Development"],
    image: "/images/projects/edulearn.jpg",
    href: "/projects/edulearn-platform",
    results: [
      { metric: "Engagement", value: "85%", description: "Student engagement increase" },
      { metric: "Students", value: "2M+", description: "Active learners" },
      { metric: "Outcomes", value: "40%", description: "Better learning outcomes" },
    ],
  },
];
