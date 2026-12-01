const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://wagenstolz.de';
const PAGES = [
  { url: '/', changefreq: 'weekly', priority: 1.0 },
  { url: '/angebote/', changefreq: 'weekly', priority: 0.9 },
  { url: '/blog/', changefreq: 'weekly', priority: 0.8 },
  { url: '/kontakt/', changefreq: 'monthly', priority: 0.8 },
  { url: '/leistungen/', changefreq: 'weekly', priority: 0.9 },
  { url: '/leistungen/aufbereitung/', changefreq: 'monthly', priority: 0.8 },
  { url: '/leistungen/detailing/', changefreq: 'monthly', priority: 0.8 },
  { url: '/leistungen/folierung/', changefreq: 'monthly', priority: 0.8 },
  { url: '/leistungen/keramikversiegelung/', changefreq: 'monthly', priority: 0.8 },
  { url: '/leistungen/nachruestung/', changefreq: 'monthly', priority: 0.8 },
  { url: '/leistungen/ppf/', changefreq: 'monthly', priority: 0.8 },
  { url: '/leistungen/raeder-zubehoer/', changefreq: 'monthly', priority: 0.7 },
  { url: '/leistungen/security/', changefreq: 'monthly', priority: 0.7 },
  { url: '/leistungen/smart-repair/', changefreq: 'monthly', priority: 0.8 },
  { url: '/leistungen/tuning-individualisierung/', changefreq: 'monthly', priority: 0.7 },
  { url: '/leistungen/werterhalt/', changefreq: 'monthly', priority: 0.8 },
  { url: '/standort/auetal/', changefreq: 'monthly', priority: 0.8 },
  { url: '/standort/bueckeburg/', changefreq: 'monthly', priority: 0.8 },
  { url: '/standort/hannover/', changefreq: 'monthly', priority: 0.7 },
  { url: '/standort/obernkirchen/', changefreq: 'monthly', priority: 0.7 },
  { url: '/standort/rinteln/', changefreq: 'monthly', priority: 0.8 },
  { url: '/standort/stadthagen/', changefreq: 'monthly', priority: 0.8 },
  { url: '/blog/autoaufbereitung-kosten/', changefreq: 'monthly', priority: 0.6 },
  { url: '/blog/keramikversiegelung-oder-ppf/', changefreq: 'monthly', priority: 0.6 },
  { url: '/blog/leasingrueckgabe-aufbereitung/', changefreq: 'monthly', priority: 0.6 },
  { url: '/impressum/', changefreq: 'yearly', priority: 0.3 },
  { url: '/datenschutz/', changefreq: 'yearly', priority: 0.3 },
  { url: '/agb/', changefreq: 'yearly', priority: 0.3 },
  { url: '/faq/', changefreq: 'monthly', priority: 0.6 },
  { url: '/leasingrueckgabe/', changefreq: 'monthly', priority: 0.8 },
  { url: '/buchen/', changefreq: 'weekly', priority: 0.9 },
  { url: '/ueber-uns/', changefreq: 'yearly', priority: 0.5 },
  { url: '/projekte/', changefreq: 'monthly', priority: 0.6 },
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${PAGES.map(page => `  <url>
    <loc>${BASE_URL}${page.url}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

fs.writeFileSync(path.join(__dirname, '../public/sitemap.xml'), sitemap);
console.log('sitemap.xml generated');

const robots = `User-agent: *
Allow: /

Sitemap: ${BASE_URL}/sitemap.xml

# Disallow admin/test paths
Disallow: /test/
Disallow: /api/
Disallow: /_next/
Disallow: /_vercel/

# Crawl-delay for polite crawling
Crawl-delay: 10
`;

fs.writeFileSync(path.join(__dirname, '../public/robots.txt'), robots);
console.log('robots.txt generated');
