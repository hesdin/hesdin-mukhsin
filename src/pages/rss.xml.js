import { getCollection } from 'astro:content';
import { getCategory } from '../data/categories.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));

export async function GET(context) {
  const site = (context.site?.origin ?? 'https://hesdin.cloud').replace(/\/$/, '');
  const posts = (await getCollection('blogId')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const items = posts
    .map((p) => {
      const url = `${site}/blog/${p.id}/`;
      const cat = getCategory(p.data.category)?.labels.id;
      return `    <item>
      <title>${esc(p.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${p.data.date.toUTCString()}</pubDate>
      <description>${esc(p.data.excerpt)}</description>${cat ? `\n      <category>${esc(cat)}</category>` : ''}
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Blog Hesdin Mukhsin</title>
    <link>${site}/blog/</link>
    <description>Tips sederhana untuk siapa saja yang butuh website, aplikasi, atau sistem digital.</description>
    <language>id</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
