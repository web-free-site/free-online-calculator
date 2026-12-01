import { writeFileSync } from "fs";

const base =
  process.env.SITE_URL ||
  "https://free-online-calculator.web-free.site";
const langs = ["en", "fr"];
const slugs = [
  "",
  "age-calculator",
  "percentage-calculator",
  "loan-calculator",
  "date-difference-calculator",
  "vat-calculator",
  "rwanda-salary-calculator",
  "bmi-calculator",
  "discount-calculator",
  "tip-calculator",
  "unit-converter",
  "about",
  "privacy",
  "terms",
  "contact",
];

const urls = langs.flatMap((lang) =>
  slugs.map((slug) => {
    const path = slug ? `/${lang}/${slug}/` : `/${lang}/`;
    return `  <url><loc>${base}${path}</loc><changefreq>weekly</changefreq></url>`;
  })
);

const guideUrls = [
  `${base}/en/how-to-calculate-a-percentage-increase/`,
  `${base}/en/how-to-calculate-a-loan-payment/`,
  `${base}/en/how-to-calculate-compound-interest/`,
  `${base}/en/how-to-use-sin-cos-tan-on-a-scientific-calculator/`,
];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...urls, ...guideUrls.map((u) => `  <url><loc>${u}</loc><changefreq>weekly</changefreq></url>`)].join("\n")}
</urlset>
`;

writeFileSync("public/sitemap.xml", xml);
console.log("Wrote public/sitemap.xml");
