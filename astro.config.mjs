// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL overrides this in GitHub Actions (actions/configure-pages).
// The fallback is the proposed GitHub Pages user site for mario-ai-mrl.
const site = process.env.SITE_URL ?? 'https://mario-ai-mrl.github.io';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
