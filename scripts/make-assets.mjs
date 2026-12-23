#!/usr/bin/env node
/**
 * Regenerate the social share card and touch icon from the HTML sources in
 * scripts/assets/. Uses the locally installed Edge/Chrome through playwright-core;
 * no image library and no network are required.
 *
 *   npm run assets
 */
import { access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const ASSETS_DIR = path.join(ROOT, 'scripts', 'assets');

const BROWSER_CANDIDATES = [
  process.env.QA_BROWSER,
  process.env.CHROME_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

async function findBrowser() {
  for (const candidate of BROWSER_CANDIDATES) {
    try {
      await access(candidate);
      return candidate;
    } catch {
      // Try the next known location.
    }
  }
  throw new Error('找不到本机浏览器。请设置 QA_BROWSER 或 CHROME_PATH 后重试。');
}

const browser = await chromium.launch({ executablePath: await findBrowser(), headless: true });
try {
  const context = await browser.newContext({ deviceScaleFactor: 1 });
  const page = await context.newPage();

  await page.setViewportSize({ width: 1200, height: 630 });
  await page.goto(pathToFileURL(path.join(ASSETS_DIR, 'og-card.html')).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(PUBLIC_DIR, 'og.png'), type: 'png' });

  await page.setViewportSize({ width: 180, height: 180 });
  await page.goto(pathToFileURL(path.join(ASSETS_DIR, 'icon.html')).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(PUBLIC_DIR, 'apple-touch-icon.png'), type: 'png' });

  await context.close();
  process.stdout.write('Generated public/og.png (1200x630) and public/apple-touch-icon.png (180x180).\n');
} finally {
  await browser.close();
}
