import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },

  // Serve the existing HTML designs at clean, public-facing URLs.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/ideawonder-home.html" },
        { source: "/services/seo-ai-search", destination: "/design-pages/seo-ai-search.html" },
        { source: "/services/social-media-marketing", destination: "/design-pages/social-media-marketing.html" },
        { source: "/services/performance-marketing", destination: "/design-pages/performance-marketing.html" },
        { source: "/services/lead-generation", destination: "/design-pages/lead-generation.html" },
        { source: "/services/business-automation", destination: "/design-pages/business-automation.html" },
        { source: "/case-study", destination: "/design-pages/case-study.html" },
        { source: "/blogs", destination: "/design-pages/blogs.html" },
        { source: "/contact", destination: "/design-pages/contact.html" }
      ]
    };
  },

  // Keep old URLs working, but move visitors and search engines to canonical paths.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/ideawonder-home.html", destination: "/", permanent: true },
      { source: "/design-pages/seo-ai-search.html", destination: "/services/seo-ai-search", permanent: true },
      { source: "/design-pages/social-media-marketing.html", destination: "/services/social-media-marketing", permanent: true },
      { source: "/design-pages/performance-marketing.html", destination: "/services/performance-marketing", permanent: true },
      { source: "/design-pages/lead-generation.html", destination: "/services/lead-generation", permanent: true },
      { source: "/design-pages/business-automation.html", destination: "/services/business-automation", permanent: true },
      { source: "/design-pages/case-study.html", destination: "/case-study", permanent: true },
      { source: "/design-pages/blogs.html", destination: "/blogs", permanent: true },
      { source: "/design-pages/contact.html", destination: "/contact", permanent: true },
      { source: "/case-studies", destination: "/case-study", permanent: true },
      { source: "/blog", destination: "/blogs", permanent: true },
      { source: "/services/seo", destination: "/services/seo-ai-search", permanent: true },
      { source: "/services/ai-search-optimization", destination: "/services/seo-ai-search", permanent: true },
      { source: "/services/b2b-lead-generation", destination: "/services/lead-generation", permanent: true },
      { source: "/services/ai-business-automation", destination: "/services/business-automation", permanent: true },
      { source: "/services/marketing-automation", destination: "/services/business-automation", permanent: true }
    ];
  }
};

export default nextConfig;
