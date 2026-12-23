import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

/* All public routes, generated from the same collections as the pages. */
export const GET: APIRoute = async ({ site }) => {
  const base = (site ?? new URL('https://mario-ai-mrl.github.io')).toString().replace(/\/+$/, '');
  const projects = await getCollection('projects');
  const posts = await getCollection('posts');

  const staticPaths = [
    '',
    'projects/',
    'contributions/',
    'about/',
    'writing/',
    'resume/',
    'contact/',
  ];
  const projectPaths = projects.map((project) => `projects/${project.id}/`);
  const postPaths = posts.map((post) => `writing/${post.id}/`);
  const dates = new Map<string, string>();

  for (const path of staticPaths) dates.set(path, SITE.updatedAt);
  for (const project of projects) dates.set(`projects/${project.id}/`, SITE.updatedAt);
  for (const post of posts) {
    dates.set(`writing/${post.id}/`, (post.data.updated ?? post.data.date).toISOString().slice(0, 10));
  }

  const entries = [...staticPaths, ...projectPaths, ...postPaths].map(
    (path) =>
      `  <url><loc>${base}/${path}</loc><lastmod>${dates.get(path) ?? SITE.updatedAt}</lastmod></url>`,
  );

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
