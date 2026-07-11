import { SERVICES } from "@/constants/services";
import { INDUSTRIES } from "@/constants/industries";
import { PROJECTS } from "@/constants/projects";
import { TESTIMONIALS } from "@/constants/testimonials";
import { STATS } from "@/constants/stats";
import { PROCESS_STEPS } from "@/constants/process";
import { TECHNOLOGIES } from "@/constants/technologies";
import { FAQS } from "@/constants/faq";
import { PARTNERS } from "@/constants/partners";
import { BLOG_POSTS } from "@/constants/blog";
import { TEAM_MEMBERS } from "@/constants/team";
import { NAVIGATION_ITEMS } from "@/constants/navigation";

describe("Constants data integrity", () => {
  test("SERVICES has 6 items with required fields", () => {
    expect(SERVICES).toHaveLength(6);
    SERVICES.forEach((s) => {
      expect(s.id).toBeDefined();
      expect(s.title).toBeDefined();
      expect(s.description).toBeDefined();
      expect(s.features.length).toBeGreaterThan(0);
    });
  });

  test("INDUSTRIES has 6 items", () => {
    expect(INDUSTRIES).toHaveLength(6);
    INDUSTRIES.forEach((i) => {
      expect(i.id).toBeDefined();
      expect(i.title).toBeDefined();
    });
  });

  test("PROJECTS has 4 items with results", () => {
    expect(PROJECTS).toHaveLength(4);
    PROJECTS.forEach((p) => {
      expect(p.results.length).toBeGreaterThan(0);
      expect(p.services.length).toBeGreaterThan(0);
    });
  });

  test("TESTIMONIALS has 4 items with ratings", () => {
    expect(TESTIMONIALS).toHaveLength(4);
    TESTIMONIALS.forEach((t) => {
      expect(t.rating).toBeGreaterThanOrEqual(1);
      expect(t.rating).toBeLessThanOrEqual(5);
    });
  });

  test("STATS has 6 items", () => {
    expect(STATS).toHaveLength(6);
  });

  test("PROCESS_STEPS has 5 items in order", () => {
    expect(PROCESS_STEPS).toHaveLength(5);
    PROCESS_STEPS.forEach((step, idx) => {
      expect(step.step).toBe(idx + 1);
    });
  });

  test("TECHNOLOGIES has 16 items across categories", () => {
    expect(TECHNOLOGIES).toHaveLength(16);
    const categories = [...new Set(TECHNOLOGIES.map((t) => t.category))];
    expect(categories.length).toBeGreaterThan(3);
  });

  test("FAQS has 6 items", () => {
    expect(FAQS).toHaveLength(6);
    FAQS.forEach((f) => {
      expect(f.question).toBeDefined();
      expect(f.answer).toBeDefined();
    });
  });

  test("PARTNERS has 6 items", () => {
    expect(PARTNERS).toHaveLength(6);
  });

  test("BLOG_POSTS has 3 items", () => {
    expect(BLOG_POSTS).toHaveLength(3);
  });

  test("TEAM_MEMBERS has 4 items", () => {
    expect(TEAM_MEMBERS).toHaveLength(4);
  });

  test("NAVIGATION_ITEMS has proper structure", () => {
    expect(NAVIGATION_ITEMS.length).toBeGreaterThan(3);
    const servicesNav = NAVIGATION_ITEMS.find((n) => n.label === "Services");
    expect(servicesNav?.children?.length).toBeGreaterThan(0);
  });
});
