import type { APIRoute } from 'astro';
import { SITE } from '../data/site';

/* While draft=true the whole preview stays out of search indexes. */
export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL('https://mario-ai-mrl.github.io')).toString().replace(/\/+$/, '');
  const body = SITE.draft
    ? ['# Draft preview: 内容与联系方式确认前不开放索引。', 'User-agent: *', 'Disallow: /', ''].join('\n')
    : ['User-agent: *', 'Allow: /', '', `Sitemap: ${base}/sitemap.xml`, ''].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
