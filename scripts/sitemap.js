const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

const root = path.join(__dirname, "..");
const data = JSON.parse(
  fs.readFileSync(path.join(root, "data/portfolio.json"), "utf8")
);

const siteUrl = (data.siteUrl || "").replace(/\/$/, "");

const staticPages = ["/", "/works", "/projects", "/blog", "/resume"];

const workSlugs = (data.works || []).map((item) => item.slug);
const projectSlugs = (data.projects || []).map((item) => item.slug);

const postSlugs = fs
  .readdirSync(path.join(root, "_posts"))
  .map((file) => file.replace(/\.md$/, ""));

const urls = [
  ...staticPages.map((p) => ({ loc: p, changefreq: "monthly" })),
  ...workSlugs.map((slug) => ({
    loc: `/works/${slug}`,
    changefreq: "yearly",
  })),
  ...projectSlugs.map((slug) => ({
    loc: `/projects/${slug}`,
    changefreq: "yearly",
  })),
  ...postSlugs.map((slug) => ({ loc: `/blog/${slug}`, changefreq: "monthly" })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ loc, changefreq }) =>
      `  <url>
    <loc>${siteUrl}${loc}</loc>
    <changefreq>${changefreq}</changefreq>
  </url>`
  )
  .join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(root, "public/sitemap.xml"), sitemap);

const robots = `User-agent: *
Allow: /
Disallow: /edit

Sitemap: ${siteUrl}/sitemap.xml
`;
fs.writeFileSync(path.join(root, "public/robots.txt"), robots);

console.log(`Generated sitemap.xml with ${urls.length} URLs and robots.txt`);