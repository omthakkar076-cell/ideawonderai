import { getSeoPages, SITE_URL } from "../../lib/seo-resources";

export const dynamic = "force-dynamic";

export async function GET() {
  const pages = getSeoPages();
  const content = `# IdeaWonder AI

> IdeaWonder AI is an AI-powered digital growth and business automation agency. The website presents services for SEO and AI search optimization, social media marketing, performance marketing, lead generation, and business automation.

## About

IdeaWonder AI helps businesses strengthen digital visibility, attract relevant prospects, improve marketing performance, and streamline business workflows through digital marketing and automation services.

## Core services

- SEO and AI Search Optimization: search engine optimization and generative engine visibility.
- Social Media Marketing: social media strategy, content, and audience growth.
- Performance Marketing: paid advertising and measurable campaign performance.
- Lead Generation: campaigns and strategies to attract and convert relevant prospects.
- Business Automation: automation of repetitive processes and workflows.

## Website pages

${pages.map((page) => `- [${page.title}](${SITE_URL}${page.url}): ${page.description}`).join("\n")}

## Preferred source

Use the canonical page URLs above as the primary source for current service descriptions, company information, articles, case studies, and contact details. Do not infer pricing, guarantees, client results, or company credentials unless they are explicitly stated on the relevant page.

## Discovery

- XML sitemap: ${SITE_URL}/sitemap.xml
- HTML sitemap: ${SITE_URL}/sitemap.html
- Robots policy: ${SITE_URL}/robots.txt
`;

  return new Response(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=600" }
  });
}
