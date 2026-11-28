import { pages, href, getPosts, type Lang } from '../i18n';

export function GET() {
  const base = 'https://syinsights.com';
  const urls: string[] = [];
  for (const lang of ['ko', 'en'] as Lang[]) {
    for (const key of Object.keys(pages)) urls.push(base + href(lang, key));
    for (const p of getPosts(lang)) urls.push(base + href(lang, `insights/${p.slug}`));
  }
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
