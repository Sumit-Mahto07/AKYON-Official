import { NavItem } from "@/types";

export const NAVIGATION_ITEMS: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "AI & Machine Learning", href: "/services#ai-ml" },
      { label: "Web Development", href: "/services#web-development" },
      { label: "Mobile Development", href: "/services#mobile" },
      { label: "Cloud Solutions", href: "/services#cloud" },
      { label: "Data Analytics", href: "/services#analytics" },
      { label: "Cybersecurity", href: "/services#security" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Healthcare", href: "/industries#healthcare" },
      { label: "Finance", href: "/industries#finance" },
      { label: "E-Commerce", href: "/industries#ecommerce" },
      { label: "Education", href: "/industries#education" },
      { label: "Manufacturing", href: "/industries#manufacturing" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];
