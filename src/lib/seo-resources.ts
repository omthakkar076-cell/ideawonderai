import { readdirSync } from "node:fs";
import { join } from "node:path";

export const SITE_URL = "https://ideawonderai.vercel.app";

const PAGE_DETAILS: Record<string, { url: string; title: string; description: string; priority: number }> = {
  "ideawonder-home.html": {
    url: "/", title: "IdeaWonder AI | AI-Powered Digital Growth & Business Automation",
    description: "AI-powered digital growth agency helping businesses improve search visibility, generate leads, grow on social media, run performance campaigns and automate business processes.",
    priority: 1
  },
  "seo-ai-search.html": {
    url: "/services/seo-ai-search", title: "SEO & AI Search Optimization",
    description: "SEO, generative engine optimization and AI search visibility services to help businesses get discovered across search experiences.",
    priority: 0.9
  },
  "social-media-marketing.html": {
    url: "/services/social-media-marketing", title: "Social Media Marketing",
    description: "Social media strategy, content and marketing services designed to build brand presence and audience engagement.",
    priority: 0.8
  },
  "performance-marketing.html": {
    url: "/services/performance-marketing", title: "Performance Marketing",
    description: "Paid advertising and performance marketing focused on measurable campaign outcomes and business growth.",
    priority: 0.9
  },
  "lead-generation.html": {
    url: "/services/lead-generation", title: "Lead Generation",
    description: "Lead generation strategies and campaigns designed to attract and convert relevant business prospects.",
    priority: 0.9
  },
  "business-automation.html": {
    url: "/services/business-automation", title: "Business Automation",
    description: "Business process automation solutions that help reduce repetitive work and improve operational efficiency.",
    priority: 0.8
  },
  "case-study.html": {
    url: "/case-study", title: "Case Studies",
    description: "Explore IdeaWonder AI case studies and examples of digital marketing, lead generation and automation work.",
    priority: 0.7
  },
  "blogs.html": {
    url: "/blogs", title: "Blog",
    description: "Insights and articles on digital marketing, SEO, AI search, lead generation, customer experience and business automation.",
    priority: 0.7
  },
  "contact.html": {
    url: "/contact", title: "Contact IdeaWonder AI",
    description: "Contact IdeaWonder AI to discuss SEO, AI search, social media, performance marketing, lead generation and business automation.",
    priority: 0.6
  }
};

export function getSeoPages() {
  const directory = join(process.cwd(), "public", "design-pages");
  let files: string[] = [];
  try {
    files = readdirSync(directory).filter((name) => name.endsWith(".html"));
  } catch {
    files = [];
  }

  const pages = Object.entries(PAGE_DETAILS)
    .filter(([file]) => file === "ideawonder-home.html" || files.includes(file))
    .map(([, details]) => details);

  // Keep the homepage in the index even though it lives at the public root.
  if (!pages.some((page) => page.url === "/")) pages.unshift(PAGE_DETAILS["ideawonder-home.html"]);
  return pages;
}
