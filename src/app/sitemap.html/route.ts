import { getSeoPages, SITE_URL } from "../../lib/seo-resources";

export const dynamic = "force-dynamic";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char] as string);
}

export async function GET() {
  const pages = getSeoPages();
  const items = pages.map((page) =>
    `<li><a href="${SITE_URL}${page.url}">${escapeHtml(page.title)}</a><p>${escapeHtml(page.description)}</p></li>`
  ).join("\n");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>HTML Sitemap | IdeaWonder AI</title>
<meta name="description" content="Browse all main pages and services on the IdeaWonder AI website.">
<link rel="canonical" href="${SITE_URL}/sitemap.html">
<style>
:root{color-scheme:light}*{box-sizing:border-box}body{margin:0;background:#f7f9ff;color:#14264b;font:16px/1.65 Arial,sans-serif}.wrap{max-width:900px;margin:64px auto;padding:0 24px}h1{font-size:clamp(30px,5vw,46px);line-height:1.1;color:#10234a}li{margin:0 0 22px;padding:20px 22px;background:#fff;border:1px solid #e1e8f7;border-radius:14px}a{color:#174ed6;font-weight:700;text-decoration:none}a:hover{text-decoration:underline}p{margin:6px 0 0;color:#52617c}footer{margin-top:36px;color:#68758d;font-size:14px}
</style>
</head>
<body><main class="wrap"><h1>IdeaWonder AI — Website Sitemap</h1><p>Explore the main pages, digital marketing services, insights and contact information.</p><ul>${items}</ul><footer><a href="${SITE_URL}/">IdeaWonder AI</a> · <a href="${SITE_URL}/sitemap.xml">XML sitemap</a> · <a href="${SITE_URL}/llms.txt">LLMs information</a></footer></main></body>
</html>`;

  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=600" }
  });
}
