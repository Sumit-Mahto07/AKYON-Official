import { Service } from "@/types";

export const SERVICES: Service[] = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description: "Transform your business with intelligent automation, predictive analytics, and custom AI solutions that drive measurable outcomes.",
    icon: "Brain",
    features: ["Custom ML Models", "NLP Solutions", "Computer Vision", "Predictive Analytics", "AI Strategy Consulting"],
    href: "/services#ai-ml",
  },
  {
    id: "web-development",
    title: "Web Development",
    description: "Build scalable, performant web applications with modern frameworks and best practices for exceptional user experiences.",
    icon: "Globe",
    features: ["React/Next.js", "Full-Stack Development", "E-Commerce Platforms", "Progressive Web Apps", "API Development"],
    href: "/services#web-development",
  },
  {
    id: "mobile",
    title: "Mobile Development",
    description: "Create native and cross-platform mobile applications that deliver seamless experiences across all devices.",
    icon: "Smartphone",
    features: ["iOS Development", "Android Development", "React Native", "Flutter", "App Store Optimization"],
    href: "/services#mobile",
  },
  {
    id: "cloud",
    title: "Cloud Solutions",
    description: "Architect and deploy robust cloud infrastructure that scales with your business needs while optimizing costs.",
    icon: "Cloud",
    features: ["AWS/Azure/GCP", "Cloud Migration", "DevOps & CI/CD", "Serverless Architecture", "Infrastructure as Code"],
    href: "/services#cloud",
  },
  {
    id: "analytics",
    title: "Data Analytics",
    description: "Unlock actionable insights from your data with advanced analytics, visualization, and business intelligence solutions.",
    icon: "BarChart3",
    features: ["Business Intelligence", "Data Warehousing", "Real-time Analytics", "Data Visualization", "ETL Pipelines"],
    href: "/services#analytics",
  },
  {
    id: "security",
    title: "Cybersecurity",
    description: "Protect your digital assets with comprehensive security solutions, from threat detection to compliance management.",
    icon: "Shield",
    features: ["Security Audits", "Penetration Testing", "Compliance (SOC2, HIPAA)", "Incident Response", "Zero Trust Architecture"],
    href: "/services#security",
  },
];
