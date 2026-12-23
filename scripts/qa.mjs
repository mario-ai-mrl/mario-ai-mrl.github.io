#!/usr/bin/env node
/**
 * 本地 QA：对构建后的个人作品集站点做链接、资源与基础可用性检查。
 *
 * 用法（在 personal-website/ 下）：
 *   npm run qa
 *       默认检查已有 dist/；dist/ 不存在时先运行 npm run build。
 *   npm run qa -- --build
 *       强制重新构建后再检查。
 *   npm run qa -- --url http://localhost:4321
 *       不构建、不启动内置服务器，直接检查已经运行的 astro preview 站点。
 *   npm run qa -- --external
 *       额外请求外部链接（需要网络；外部站点可能限流或阻止脚本，只记为警告）。
 *   npm run qa -- --strict
 *       有任何警告也返回非零退出码（正式上线前的严格模式）。
 *
 * 浏览器：使用 playwright-core 驱动本机已安装的 Chrome / Edge / Chromium。
 * 可用环境变量 QA_BROWSER 或 CHROME_PATH 指定浏览器可执行文件。
 *
 * 退出码：0 = 无错误（可以有警告）；1 = 有错误或 --strict 下存在警告；2 = 环境/脚本错误。
 * 注意：本脚本只做本地静态检查，不执行远端部署，也不替代真机、微信内置浏览器与人工可访问性检查。
 */
import { createServer } from 'node:http';
import { readFile, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SITE_DATA = path.join(ROOT, 'src', 'data', 'site.ts');
const CONTENT_ROOT = path.join(ROOT, 'src', 'content');

const VIEWPORT_DESKTOP = { width: 1440, height: 900 };
const VIEWPORT_MOBILE = { width: 375, height: 812 };
const NAV_TIMEOUT_MS = 20_000;
const FETCH_TIMEOUT_MS = 15_000;
const MAX_PAGES = 80;
const MAX_EXTERNAL = 60;

/** 可见文案里的占位 / 待补提示词；命中只记为警告，不影响退出码。 */
const PLACEHOLDER_TERMS = ['待填', '待确认', '待开始', '待补', '占位', 'example.com', 'yourname.github.io'];

/** 即使没有页面链接指向这些锚点，也要求区块存在（关于页的工作方式、经历与公开说明）。 */
const REQUIRED_ANCHORS = {
  '/about/': ['how-i-work', 'experience', 'public-notes'],
  '/contact/': ['public-notes'],
};

const HELP = `个人作品集站点本地 QA

用法:
  npm run qa                         检查 dist/（不存在时先构建）
  npm run qa -- --build              强制重新构建后检查
  npm run qa -- --url <url>          检查已经运行的站点（例如 astro preview 的地址）
  npm run qa -- --external           额外检查外部链接（默认不联网检查外链）
  npm run qa -- --strict             有任何警告也以非零退出码结束
  npm run qa -- --help               显示本帮助

环境变量:
  QA_BROWSER / CHROME_PATH           指定 Chrome / Edge / Chromium 可执行文件

退出码: 0 无错误；1 有错误（或 --strict 有警告）；2 环境或脚本错误。
`;

function parseArgs(argv) {
  const opts = { url: null, build: false, external: false, strict: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') opts.help = true;
    else if (arg === '--build') opts.build = true;
    else if (arg === '--external') opts.external = true;
    else if (arg === '--strict') opts.strict = true;
    else if (arg === '--url') {
      const value = argv[i + 1];
      if (!value) throw new Error('--url 需要一个地址，例如 --url http://localhost:4321');
      opts.url = value;
      i += 1;
    } else if (arg.startsWith('--url=')) opts.url = arg.slice('--url='.length);
    else throw new Error(`未知参数：${arg}（--help 查看用法）`);
  }
  if (opts.url) {
    let parsed;
    try {
      parsed = new URL(opts.url);
    } catch {
      throw new Error(`--url 不是合法地址：${opts.url}`);
    }
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') throw new Error('--url 只支持 http(s) 地址');
    if (parsed.pathname !== '/' || parsed.search || parsed.hash) {
      throw new Error('--url 请传站点根地址（例如 http://localhost:4321，不带路径/查询）');
    }
  }
  return opts;
}

/* ----------------------------------------------------------------------------
 * 期望路由：静态页 + 从 src/content 的 Markdown 文件名推导出的项目 / 文章详情页。
 * 与 lead 约定的路由表保持一致；内容新增时详情页自动纳入。
 * -------------------------------------------------------------------------- */

const STATIC_ROUTES = ['/', '/projects/', '/writing/', '/contributions/', '/about/', '/resume/', '/contact/'];
const CONTENT_GROUPS = [
  { dir: 'projects', prefix: '/projects/', list: '/projects/' },
  { dir: 'posts', prefix: '/writing/', list: '/writing/' },
];

async function buildExpectedRoutes() {
  const lists = new Map();
  for (const group of CONTENT_GROUPS) {
    const dir = path.join(CONTENT_ROOT, group.dir);
    let entries = [];
    try {
      entries = await readdir(dir, { withFileTypes: true });
    } catch {
      // 目录缺失时下面会通过“缺失页面”提醒；这里不中断。
    }
    const slugs = entries
      .filter((entry) => entry.isFile() && /\.(md|mdx)$/i.test(entry.name))
      .map((entry) => entry.name.replace(/\.(md|mdx)$/i, ''))
      .sort();
    lists.set(group.list, slugs.map((slug) => `${group.prefix}${slug}/`));
  }
  const ordered = [];
  const seen = new Set();
  const add = (route) => {
    if (!seen.has(route)) {
      seen.add(route);
      ordered.push(route);
    }
  };
  add('/');
  add('/projects/');
  for (const route of lists.get('/projects/') ?? []) add(route);
  add('/writing/');
  for (const route of lists.get('/writing/') ?? []) add(route);
  add('/contributions/');
  add('/about/');
  add('/resume/');
  add('/contact/');
  for (const route of STATIC_ROUTES) add(route);
  return ordered;
}

async function readDraftFlag() {
  try {
    const source = await readFile(SITE_DATA, 'utf8');
    const match = source.match(/\bdraft\s*:\s*(true|false)\b/);
    return match ? match[1] === 'true' : null;
  } catch {
    return null;
  }
}

/* ----------------------------------------------------------------------------
 * 内置静态服务器：按 GitHub Pages / Astro 的目录式 URL 规则提供 dist/。
 *   /projects/  -> dist/projects/index.html
 *   /projects   -> 301 /projects/
 *   未命中       -> dist/404.html，HTTP 404
 * -------------------------------------------------------------------------- */

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
};

function startStaticServer(rootDir) {
  const notFound = async (res) => {
    try {
      const page = await readFile(path.join(rootDir, '404.html'));
      res.writeHead(404, { 'content-type': MIME['.html'], 'content-length': page.byteLength, 'cache-control': 'no-store' });
      res.end(page);
    } catch {
      res.writeHead(404, { 'content-type': MIME['.txt'], 'cache-control': 'no-store' });
      res.end('404 Not Found（dist/404.html 不存在）');
    }
  };

  return new Promise((resolve, reject) => {
    const server = createServer(async (req, res) => {
      try {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          res.writeHead(405, { allow: 'GET, HEAD', 'content-type': MIME['.txt'] });
          res.end('Method Not Allowed');
          return;
        }
        const parsed = new URL(req.url ?? '/', 'http://localhost');
        let pathname;
        try {
          pathname = decodeURIComponent(parsed.pathname);
        } catch {
          res.writeHead(400, { 'content-type': MIME['.txt'] });
          res.end('Bad Request');
          return;
        }
        if (pathname.includes('\0')) {
          res.writeHead(400, { 'content-type': MIME['.txt'] });
          res.end('Bad Request');
          return;
        }
        let filePath = path.resolve(rootDir, `.${pathname}`);
        if (filePath !== rootDir && !filePath.startsWith(rootDir + path.sep)) {
          res.writeHead(403, { 'content-type': MIME['.txt'] });
          res.end('Forbidden');
          return;
        }
        let info = await stat(filePath).catch(() => null);
        if (info?.isDirectory()) {
          if (!pathname.endsWith('/')) {
            res.writeHead(301, { location: `${pathname}/${parsed.search}` });
            res.end();
            return;
          }
          filePath = path.join(filePath, 'index.html');
          info = await stat(filePath).catch(() => null);
        }
        if (!info?.isFile()) {
          await notFound(res);
          return;
        }
        const body = await readFile(filePath);
        const headers = {
          'content-type': MIME[path.extname(filePath).toLowerCase()] ?? 'application/octet-stream',
          'content-length': body.byteLength,
          'cache-control': 'no-store',
        };
        res.writeHead(200, headers);
        if (req.method === 'HEAD') res.end();
        else res.end(body);
      } catch {
        if (!res.headersSent) res.writeHead(500, { 'content-type': MIME['.txt'] });
        res.end('Internal Server Error');
      }
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      resolve({ server, origin: `http://127.0.0.1:${address.port}` });
    });
  });
}

/* ----------------------------------------------------------------------------
 * 浏览器发现与启动（不自动下载浏览器；使用已有 Chrome / Edge / Chromium）。
 * -------------------------------------------------------------------------- */

function envValue(name) {
  const entry = Object.entries(process.env).find(([key]) => key.toLowerCase() === name.toLowerCase());
  return entry?.[1];
}

function browserCandidates() {
  const list = [];
  const add = (candidate) => {
    if (candidate && existsSync(candidate) && !list.includes(candidate)) list.push(candidate);
  };
  add(envValue('QA_BROWSER'));
  add(envValue('CHROME_PATH'));

  if (process.platform === 'win32') {
    const roots = [envValue('ProgramFiles'), envValue('ProgramFiles(x86)'), envValue('ProgramW6432'), envValue('LOCALAPPDATA')].filter(Boolean);
    const relative = [
      'Google\\Chrome\\Application\\chrome.exe',
      'Microsoft\\Edge\\Application\\msedge.exe',
      'Chromium\\Application\\chrome.exe',
      'BraveSoftware\\Brave-Browser\\Application\\brave.exe',
    ];
    for (const root of roots) for (const rel of relative) add(path.join(root, rel));
  } else if (process.platform === 'darwin') {
    for (const item of [
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
      '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
    ]) add(item);
  } else {
    for (const item of [
      '/usr/bin/google-chrome',
      '/usr/bin/google-chrome-stable',
      '/usr/bin/chromium',
      '/usr/bin/chromium-browser',
      '/usr/bin/microsoft-edge',
      '/usr/bin/microsoft-edge-stable',
      '/snap/bin/chromium',
      '/opt/google/chrome/chrome',
    ]) add(item);
  }
  return list;
}

function browserLabel(executablePath) {
  const base = path.basename(executablePath).toLowerCase();
  if (base.includes('msedge')) return 'Microsoft Edge';
  if (base.includes('chrome')) return 'Google Chrome';
  if (base.includes('chromium')) return 'Chromium';
  if (base.includes('brave')) return 'Brave';
  return base;
}

async function launchBrowser() {
  const failures = [];
  for (const executablePath of browserCandidates()) {
    try {
      const browser = await chromium.launch({ headless: true, executablePath, timeout: 30_000 });
      return { browser, label: `${browserLabel(executablePath)}（${executablePath}）` };
    } catch (error) {
      failures.push(`${executablePath}: ${error.message.split('\n')[0]}`);
    }
  }
  for (const channel of ['msedge', 'chrome']) {
    try {
      const browser = await chromium.launch({ headless: true, channel, timeout: 30_000 });
      return { browser, label: `${channel}（Playwright channel）` };
    } catch (error) {
      failures.push(`channel ${channel}: ${error.message.split('\n')[0]}`);
    }
  }
  const detail = failures.length ? `\n尝试记录：\n  - ${failures.join('\n  - ')}` : '';
  throw new Error(
    '找不到可用的 Chrome / Edge / Chromium。请安装其中之一，或用 QA_BROWSER（或 CHROME_PATH）环境变量指向浏览器可执行文件。' + detail,
  );
}

/* ----------------------------------------------------------------------------
 * 小工具
 * -------------------------------------------------------------------------- */

function isPagePath(pathname) {
  if (pathname.endsWith('/')) return true;
  return /\.html?$/i.test(pathname);
}

function classifyInternalPath(pathname) {
  if (pathname.endsWith('/')) return { kind: 'page', route: pathname, noSlash: false };
  if (/\.html?$/i.test(pathname)) return { kind: 'page', route: pathname, noSlash: false };
  const last = pathname.slice(pathname.lastIndexOf('/') + 1);
  if (last.includes('.')) return { kind: 'asset', route: pathname, noSlash: false };
  return { kind: 'page', route: `${pathname}/`, noSlash: true };
}

function decodeFragment(hash) {
  if (!hash || hash === '#') return '';
  const raw = hash.slice(1);
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

function normalizeUrlKey(href) {
  try {
    const u = new URL(href);
    u.hash = '';
    return u.href;
  } catch {
    return href;
  }
}

function listOf(setLike, limit = 6) {
  const items = [...setLike];
  return items.length > limit ? `${items.slice(0, limit).join('、')} 等 ${items.length} 个` : items.join('、');
}

async function runWithConcurrency(items, limit, worker) {
  let index = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (index < items.length) {
      const current = index;
      index += 1;
      await worker(items[current]);
    }
  });
  await Promise.all(runners);
}

/* ----------------------------------------------------------------------------
 * 单个页面的 DOM 观察（在浏览器里执行）。
 * -------------------------------------------------------------------------- */

function observePage(terms) {
  const clean = (value) => (value ?? '').replace(/\s+/g, ' ').trim();
  const meta = (name) => document.querySelector(`meta[name="${name}"]`)?.getAttribute('content') ?? null;
  const prop = (name) => document.querySelector(`meta[property="${name}"]`)?.getAttribute('content') ?? null;

  const anchors = [...document.querySelectorAll('a[href]')].map((a) => ({
    raw: a.getAttribute('href') ?? '',
    href: a.href,
    text: clean(a.textContent).slice(0, 80),
  }));
  const missingHref = [...document.querySelectorAll('a:not([href])')].map((a) => clean(a.textContent).slice(0, 60));

  const ids = [];
  for (const el of document.querySelectorAll('[id]')) ids.push(el.id);
  for (const el of document.querySelectorAll('a[name]')) ids.push(el.getAttribute('name'));

  const refs = [];
  const addRef = (raw) => {
    if (!raw) return;
    const value = raw.trim();
    if (!value || value.startsWith('data:') || value.startsWith('javascript:')) return;
    try {
      refs.push(new URL(value, document.baseURI).href);
    } catch {
      // 非法的资源地址会在下面报告；这里不中断。
    }
  };
  const addSrcset = (srcset) => {
    if (!srcset) return;
    for (const part of srcset.split(',')) {
      const first = part.trim().split(/\s+/)[0];
      if (first) addRef(first);
    }
  };

  for (const link of document.querySelectorAll('link[href]')) {
    const rel = (link.getAttribute('rel') ?? '').toLowerCase();
    if (rel.includes('canonical') || rel.includes('alternate')) continue;
    addRef(link.getAttribute('href'));
  }
  for (const script of document.querySelectorAll('script[src]')) addRef(script.getAttribute('src'));
  for (const img of document.querySelectorAll('img')) {
    addRef(img.getAttribute('src'));
    addSrcset(img.getAttribute('srcset'));
  }
  for (const source of document.querySelectorAll('source')) {
    addRef(source.getAttribute('src'));
    addSrcset(source.getAttribute('srcset'));
  }
  for (const video of document.querySelectorAll('video')) {
    addRef(video.getAttribute('src'));
    addRef(video.getAttribute('poster'));
  }
  for (const audio of document.querySelectorAll('audio')) addRef(audio.getAttribute('src'));
  for (const iframe of document.querySelectorAll('iframe')) addRef(iframe.getAttribute('src'));

  const visibleText = document.body ? document.body.innerText : '';
  const lower = visibleText.toLowerCase();
  const placeholderHits = [];
  for (const term of terms) {
    const needle = term.toLowerCase();
    let from = 0;
    let count = 0;
    const samples = [];
    while (true) {
      const at = lower.indexOf(needle, from);
      if (at < 0) break;
      count += 1;
      if (samples.length < 2) {
        const start = Math.max(0, at - 22);
        samples.push(clean(visibleText.slice(start, at + needle.length + 30)));
      }
      from = at + needle.length;
    }
    if (count > 0) placeholderHits.push({ term, count, samples });
  }

  const imagesMissingAlt = [...document.querySelectorAll('img:not([alt])')]
    .map((img) => img.getAttribute('src') || '(无 src)')
    .slice(0, 8);

  return {
    title: clean(document.title),
    description: meta('description'),
    robots: meta('robots'),
    lang: document.documentElement.getAttribute('lang'),
    canonical: document.querySelector('link[rel="canonical"]')?.href ?? null,
    ogUrl: prop('og:url'),
    ogImage: prop('og:image'),
    h1s: [...document.querySelectorAll('h1')].map((h) => clean(h.innerText).slice(0, 100)),
    ids: [...new Set(ids)],
    anchors,
    missingHref,
    refs: [...new Set(refs)],
    imagesMissingAlt,
    hasMain: Boolean(document.querySelector('main')),
    hasDraftBar: Boolean(document.querySelector('.draft-bar')),
    hasDraftText: visibleText.includes('DRAFT PREVIEW'),
    textLength: visibleText.length,
    placeholderHits,
  };
}

function measureMobile() {
  const root = document.documentElement;
  const innerWidth = window.innerWidth;
  const scrollWidth = Math.max(root.scrollWidth, document.body ? document.body.scrollWidth : 0);
  const overflow = scrollWidth - innerWidth;
  const offenders = [];
  if (overflow > 1) {
    for (const el of document.querySelectorAll('body *')) {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) continue;
      if (rect.right <= innerWidth + 1 && rect.left >= -1) continue;
      const cls = typeof el.className === 'string' && el.className.trim() ? `.${el.className.trim().split(/\s+/).slice(0, 2).join('.')}` : '';
      offenders.push(`${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''}${cls}（left ${Math.round(rect.left)} → right ${Math.round(rect.right)}）`);
      if (offenders.length >= 6) break;
    }
  }
  return {
    innerWidth,
    scrollWidth,
    overflow,
    offenders,
    clientWidth: root.clientWidth,
  };
}

/* ----------------------------------------------------------------------------
 * 主流程
 * -------------------------------------------------------------------------- */

async function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`[qa] ${error.message}`);
    process.exitCode = 2;
    return;
  }
  if (opts.help) {
    console.log(HELP);
    return;
  }

  const issueMap = new Map();
  const addIssue = (severity, kind, message) => {
    const key = `${severity}\u0000${kind}\u0000${message}`;
    const existing = issueMap.get(key);
    if (existing) existing.count += 1;
    else issueMap.set(key, { severity, kind, message, count: 1 });
  };
  const error = (kind, message) => addIssue('error', kind, message);
  const warn = (kind, message) => addIssue('warn', kind, message);

  let server = null;
  let browser = null;
  let exitCode = null;

  try {
    const draft = await readDraftFlag();
    if (draft === null) warn('草稿/收录', '无法从 src/data/site.ts 读取 SITE.draft，跳过草稿/robots 一致性检查');

    let origin;
    let buildRan = false;
    if (opts.url) {
      origin = new URL(opts.url).origin;
      console.log(`[qa] 检查已运行的站点：${origin}`);
    } else {
      if (opts.build || !existsSync(path.join(DIST, 'index.html'))) {
        console.log('[qa] 构建站点：npm run build');
        const result = spawnSync('npm', ['run', 'build'], {
          cwd: ROOT,
          stdio: 'inherit',
          shell: process.platform === 'win32',
        });
        if (result.error) throw new Error(`无法执行 npm run build：${result.error.message}`);
        if (result.status !== 0) throw new Error(`npm run build 失败（exit ${result.status}）`);
        buildRan = true;
      }
      const started = await startStaticServer(DIST);
      server = started.server;
      origin = started.origin;
      console.log(`[qa] 本地静态服务器：${origin}（dist/）`);
    }

    const expectedRoutes = await buildExpectedRoutes();
    if (expectedRoutes.length <= STATIC_ROUTES.length) {
      warn('配置', '没有从 src/content/projects 或 src/content/posts 读到 Markdown 文件，详情页未纳入期望路由');
    }
    const expectedSet = new Set(expectedRoutes);
    const contentDetailRoutes = new Set(
      [...expectedSet].filter((route) => !STATIC_ROUTES.includes(route)),
    );

    let browserInfo;
    try {
      browserInfo = await launchBrowser();
      browser = browserInfo.browser;
    } catch (error) {
      throw new Error(`浏览器启动失败：${error.message}`);
    }
    console.log(`[qa] 浏览器：${browserInfo.label}`);
    if (buildRan) console.log('[qa] 提示：本次 QA 触发了构建；正式构建应在构建时设置 SITE_URL。');

    const context = await browser.newContext({ viewport: VIEWPORT_DESKTOP });
    const page = await context.newPage();
    page.setDefaultTimeout(NAV_TIMEOUT_MS);

    const pages = new Map(); // route -> observation
    const attempted = new Map(); // route -> {status, error}
    const inbound = new Map(); // route -> Set<source route>
    const assetRefs = new Map(); // absolute url no hash -> Set<source page route>
    const externalLinks = new Map(); // absolute url -> Set<source route>
    const fragmentChecks = new Map(); // `${route}#${fragment}` -> {targetRoute, fragment, sources:Set}
    const urlChecks = new Map(); // absolute url no hash -> {status, error, sources:Set, isPage}
    const consoleIssues = new Map(); // `${route}|${text}` -> count
    const requestFailures = new Map(); // `${route}|${url}|${failure}` -> count

    const ensureUrl = (href, source) => {
      const key = normalizeUrlKey(href);
      let entry = urlChecks.get(key);
      if (!entry) {
        entry = { status: null, error: null, sources: new Set(), isPage: isPagePath(new URL(key).pathname) };
        urlChecks.set(key, entry);
      }
      if (source) entry.sources.add(source);
      return entry;
    };
    const recordStatus = (href, status, source) => {
      let key;
      try {
        key = normalizeUrlKey(href);
        if (new URL(key).origin !== origin) return;
      } catch {
        return;
      }
      const entry = ensureUrl(key, source);
      if (entry.error === null && (entry.status === null || status >= 400 || entry.status < 400)) entry.status = status;
    };
    const checkAsset = (href, source) => {
      let key;
      try {
        const u = new URL(href);
        if (u.protocol !== 'http:' && u.protocol !== 'https:') return;
        if (u.origin !== origin) return;
        key = normalizeUrlKey(href);
      } catch {
        return;
      }
      const entry = ensureUrl(key, source);
      entry.isPage = isPagePath(new URL(key).pathname);
      if (entry.status === null && entry.error === null) assetRefs.set(key, entry.sources);
    };

    const queue = [...expectedRoutes, '/404.html'];
    const queued = new Set(queue);
    let internalLinkCount = 0;
    let pagesVisited = 0;

    while (queue.length > 0) {
      const route = queue.shift();
      if (attempted.has(route) || pages.has(route)) continue;
      if (attempted.size > MAX_PAGES) {
        warn('抓取', `页面数超过上限 ${MAX_PAGES}，停止继续抓取（可能有无穷链接）`);
        break;
      }

      // 每个页面独立的监听器：只接受最终 200 页面的错误，避免把预期 404 页面的资源错误算进去。
      const localConsole = [];
      const localPageErrors = [];
      const localFailed = [];
      const localResponses = [];
      const onConsole = (message) => {
        if (message.type() !== 'error') return;
        const text = message.text();
        // "Failed to load resource: ... 404" 由响应/资源检查统一报告，避免重复。
        if (/^Failed to load resource/i.test(text)) return;
        localConsole.push(text);
      };
      const onPageError = (err) => localPageErrors.push(String(err?.message ?? err));
      const onRequestFailed = (request) => {
        localFailed.push({ url: request.url(), resourceType: request.resourceType(), error: request.failure()?.errorText ?? '未知错误' });
      };
      const onResponse = (response) => {
        localResponses.push({ url: response.url(), status: response.status(), resourceType: response.request().resourceType() });
      };
      page.on('console', onConsole);
      page.on('pageerror', onPageError);
      page.on('requestfailed', onRequestFailed);
      page.on('response', onResponse);

      const targetUrl = new URL(route, origin).href;
      let response = null;
      let navError = null;
      try {
        response = await page.goto(targetUrl, { waitUntil: 'load', timeout: NAV_TIMEOUT_MS });
      } catch (err) {
        navError = err.message.split('\n')[0];
      }
      const status = response ? response.status() : 0;
      const is404Page = route === '/404.html';
      // Astro preview 会对 /404.html 返回 404 状态码；它本身就是预期页面，仍要抓取并检查内容。
      const isExpectedNotFound = is404Page && status === 404;

      if (navError || (status !== 200 && !isExpectedNotFound)) {
        attempted.set(route, { status, error: navError });
        page.off('console', onConsole);
        page.off('pageerror', onPageError);
        page.off('requestfailed', onRequestFailed);
        page.off('response', onResponse);
        continue;
      }

      pagesVisited += 1;
      // 滚动到底触发 loading="lazy" 图片加载，再回到顶部稳定布局。
      await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
      await page.waitForTimeout(180);
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await page.waitForTimeout(60);

      const observation = await page.evaluate(observePage, PLACEHOLDER_TERMS);
      pages.set(route, observation);
      attempted.set(route, { status: isExpectedNotFound ? 404 : 200, error: null });

      // 桌面端DOM 观察期间的网络响应 / 失败 / console 记录。
      // 移动端视口：检查横向溢出。
      await page.setViewportSize(VIEWPORT_MOBILE);
      await page.waitForTimeout(120);
      observation.mobile = await page.evaluate(measureMobile);
      await page.setViewportSize(VIEWPORT_DESKTOP);

      // 本页加载与移动端调整期间的网络响应 / 失败 / console 记录。
      for (const res of localResponses) {
        let resUrl;
        try {
          resUrl = new URL(res.url);
        } catch {
          continue;
        }
        if (resUrl.origin !== origin) continue;
        if (resUrl.pathname === new URL(route, origin).pathname) continue; // 主文档自身由 attempted 处理
        if (res.status >= 400) recordStatus(resUrl.href, res.status, route);
        else if (!urlChecks.has(normalizeUrlKey(resUrl.href))) recordStatus(resUrl.href, res.status, route);
      }
      for (const failure of localFailed) {
        let failedUrl;
        try {
          failedUrl = new URL(failure.url);
        } catch {
          continue;
        }
        if (failedUrl.origin !== origin) continue;
        if (failure.error.includes('ERR_ABORTED')) continue;
        if (failedUrl.pathname === new URL(route, origin).pathname) continue;
        const key = `${route}\u0000${failedUrl.pathname}\u0000${failure.error}`;
        requestFailures.set(key, (requestFailures.get(key) ?? 0) + 1);
      }
      for (const text of localConsole) {
        const key = `${route}\u0000${text}`;
        consoleIssues.set(key, (consoleIssues.get(key) ?? 0) + 1);
      }
      for (const text of localPageErrors) {
        const key = `${route}\u0000JS 异常：${text}`;
        consoleIssues.set(key, (consoleIssues.get(key) ?? 0) + 1);
      }

      // ---- 链接分类 ----
      const hrefs = observation.anchors;
      for (const anchor of hrefs) {
        const raw = (anchor.raw ?? '').trim();
        if (!raw) {
          warn('链接', `${route} 存在空 href 的 <a>（文字：${anchor.text || '无'}）`);
          continue;
        }
        let url;
        try {
          url = new URL(anchor.href || raw, targetUrl);
        } catch {
          error('链接', `${route} 有无法解析的链接：${raw.slice(0, 120)}`);
          continue;
        }
        if (url.protocol === 'mailto:') {
          const address = url.pathname;
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) warn('链接', `${route} 有格式可疑的 mailto 链接：${raw}`);
          if (/example\.(com|org|net)$/i.test(address) || address.includes('yourname')) warn('占位', `${route} 的 mailto 链接仍是占位邮箱：${address}`);
          continue;
        }
        if (url.protocol === 'tel:') continue;
        if (url.protocol !== 'http:' && url.protocol !== 'https:') {
          warn('链接', `${route} 使用了非 http(s) 链接：${raw.slice(0, 120)}`);
          continue;
        }
        if (url.origin !== origin) {
          let set = externalLinks.get(url.href);
          if (!set) {
            set = new Set();
            externalLinks.set(url.href, set);
          }
          set.add(route);
          continue;
        }

        internalLinkCount += 1;
        const target = classifyInternalPath(url.pathname);
        if (target.noSlash) {
          warn('链接', `${route} 的内部链接 ${url.pathname} 缺少结尾斜杠（trailingSlash: 'always' 会触发 301 重定向）`);
        }
        if (target.kind === 'page') {
          let sources = inbound.get(target.route);
          if (!sources) {
            sources = new Set();
            inbound.set(target.route, sources);
          }
          sources.add(route);
          if (!queued.has(target.route)) {
            queued.add(target.route);
            queue.push(target.route);
          }
          const fragment = decodeFragment(url.hash);
          if (fragment) {
            const key = `${target.route}#${fragment}`;
            let check = fragmentChecks.get(key);
            if (!check) {
              check = { targetRoute: target.route, fragment, sources: new Set() };
              fragmentChecks.set(key, check);
            }
            check.sources.add(route);
          }
        } else {
          checkAsset(url.href, route);
        }
      }

      // ---- 页面声明的同源资源（样式、脚本、图标、图片、sitemap 等）----
      for (const ref of observation.refs) {
        try {
          const u = new URL(ref);
          if (u.protocol !== 'http:' && u.protocol !== 'https:') continue;
          if (u.origin === origin) checkAsset(u.href, route);
        } catch {
          // ignore malformed ref
        }
      }
      // og:image 可能写的是正式域名；仍然按路径在本地站点验证文件是否存在。
      if (observation.ogImage) {
        try {
          const ogPath = new URL(observation.ogImage).pathname;
          checkAsset(`${origin}${ogPath}`, route);
        } catch {
          // ignore malformed og:image
        }
      }

      // 外链文案为空 / 缺少 rel 等轻微提示略过，避免误报。
      page.off('console', onConsole);
      page.off('pageerror', onPageError);
      page.off('requestfailed', onRequestFailed);
      page.off('response', onResponse);
    }

    // 移动端测量后页面被复用，最后已 setViewportSize 回桌面；关闭页面。
    await page.close();

    // ---- 对同源资源做主动 HTTP 健康检查（浏览器不会请求的 sitemap、icon、og 图等）----
    const pending = [...assetRefs.keys()].filter((href) => {
      const entry = urlChecks.get(href);
      return entry && entry.status === null && entry.error === null;
    });
    await runWithConcurrency(pending, 6, async (href) => {
      const entry = urlChecks.get(href);
      if (!entry || entry.status !== null || entry.error !== null) return;
      try {
        const res = await fetch(href, { redirect: 'follow', signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
        await res.body?.cancel().catch(() => {});
        entry.status = res.status;
        entry.finalUrl = res.url;
      } catch (err) {
        entry.error = err.name === 'TimeoutError' ? `超时（${FETCH_TIMEOUT_MS} ms）` : err.message.split('\n')[0];
      }
    });

    // ---- 可选的 sitemap 内 URL 校验 ----
    let sitemapNote = null;
    const sitemapUrl = `${origin}/sitemap.xml`;
    const sitemapEntry = urlChecks.get(normalizeUrlKey(sitemapUrl));
    if (sitemapEntry && sitemapEntry.status === 200) {
      try {
        const res = await fetch(sitemapUrl, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const xml = await res.text();
        const locs = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map((m) => m[1].replace(/&amp;/g, '&'));
        let checked = 0;
        for (const loc of locs) {
          let locUrl;
          try {
            locUrl = new URL(loc);
          } catch {
            warn('sitemap', `sitemap.xml 中存在无法解析的 <loc>：${loc.slice(0, 120)}`);
            continue;
          }
          // 不论 <loc> 写的是正式域名还是本地地址，都按路径核对是否有对应页面。
          const pathPart = locUrl.pathname;
          if (pages.has(pathPart) || pathPart === '/404.html') {
            checked += 1;
            continue;
          }
          warn('sitemap', `sitemap.xml 列出的地址没有对应的已抓取页面：${pathPart}`);
        }
        sitemapNote = `sitemap.xml 共 ${locs.length} 条 <loc>，其中 ${checked} 条对应已抓取页面`;
      } catch (err) {
        warn('sitemap', `sitemap.xml 读取失败：${err.message.split('\n')[0]}`);
      }
    }

    // ---- 404 行为：未知路径应返回 404 并渲染 404 页面 ----
    const missingPage = await context.newPage();
    let unknownStatus = 0;
    let unknownHasMarkup = false;
    try {
      const res = await missingPage.goto(new URL('/__qa_missing_page__/', origin).href, { waitUntil: 'load', timeout: NAV_TIMEOUT_MS });
      unknownStatus = res ? res.status() : 0;
      unknownHasMarkup = await missingPage.evaluate(() => {
        const body = document.body;
        if (!body) return false;
        const text = (body.innerText || '').trim();
        return text.length > 0 && /404/.test(text);
      });
    } catch (err) {
      warn('404', `访问未知路径失败：${err.message.split('\n')[0]}`);
    }
    await missingPage.close();
    if (unknownStatus !== 404) {
      error('404', `未知路径 /__qa_missing_page__/ 应返回 HTTP 404，实际为 ${unknownStatus || '无响应'}`);
    } else if (!unknownHasMarkup) {
      warn('404', '未知路径返回了 404，但页面正文看起来不是自定义 404 页面（缺少 404 文案）');
    }

    // ---- 汇总：失效页面 / 死链 ----
    const deadTargets = [...attempted.entries()].filter(
      ([route, info]) => info.status !== 200 && !(route === '/404.html' && info.status === 404),
    );
    for (const [route, info] of deadTargets) {
      const sources = [...(inbound.get(route) ?? [])].filter((source) => source !== route);
      const reason = info.error ? `请求失败：${info.error}` : `HTTP ${info.status || '无响应'}`;
      if (expectedSet.has(route) || route === '/404.html') {
        error('缺失页面', `期望页面 ${route} 无法访问（${reason}）${sources.length ? `；被 ${listOf(sources)} 链接` : ''}`);
      } else if (sources.length) {
        error('死链', `内部链接指向无法访问的页面 ${route}（${reason}），来自 ${listOf(sources)}`);
      } else {
        warn('缺失页面', `发现无法访问的页面 ${route}（${reason}）`);
      }
    }
    // 未成功抓取到的期望路由（例如超过页面数上限）也要报出来。
    for (const route of expectedRoutes) {
      if (!attempted.has(route) && !pages.has(route)) error('缺失页面', `期望页面 ${route} 未被抓取（可能因页面数超过上限）`);
    }

    // ---- 汇总：锚点 ----
    for (const check of fragmentChecks.values()) {
      const target = pages.get(check.targetRoute);
      if (!target) continue; // 目标页面缺失已在上面报告
      if (!target.ids.includes(check.fragment)) {
        error('锚点', `锚点不存在：${check.targetRoute}#${check.fragment}（链接来自 ${listOf(check.sources)}）`);
      }
    }

    // ---- 汇总：资源 / 请求错误 ----
    for (const [href, entry] of urlChecks) {
      if (entry.isPage) continue; // 页面链接由 attempted/deadTargets 处理
      if (entry.error) {
        error('资源不可达', `${new URL(href).pathname} 请求失败：${entry.error}（引用自 ${listOf(entry.sources)}）`);
      } else if (entry.status !== null && entry.status >= 400) {
        error('资源 404', `${new URL(href).pathname} 返回 HTTP ${entry.status}（引用自 ${listOf(entry.sources)}）`);
      }
    }
    for (const [key, count] of requestFailures) {
      const [route, pathname, failure] = key.split('\u0000');
      error('请求失败', `${route} 的请求 ${pathname} 失败：${failure}${count > 1 ? `（×${count}）` : ''}`);
    }
    for (const [key, count] of consoleIssues) {
      const [route, text] = key.split('\u0000');
      error('前端错误', `${route}：${text}${count > 1 ? `（×${count}）` : ''}`);
    }

    // ---- 汇总：每页元信息、草稿状态、占位、移动端 ----
    const canonicalHosts = new Set();
    for (const [route, observation] of pages) {
      const is404 = route === '/404.html';
      const mobile = observation.mobile;

      if (!observation.title) warn('SEO', `${route} 缺少 <title>`);
      if (!observation.description) warn('SEO', `${route} 缺少 meta description`);
      if (!observation.lang) warn('SEO', `${route} 的 <html> 缺少 lang 属性`);
      if (observation.h1s.length !== 1) {
        warn('结构', `${route} 的 <h1> 数量为 ${observation.h1s.length}（期望 1）：${observation.h1s.join(' / ') || '无'}`);
      }
      if (!observation.hasMain) warn('结构', `${route} 缺少 <main> 地标`);

      if (observation.canonical) {
        try {
          const canonical = new URL(observation.canonical);
          canonicalHosts.add(canonical.host);
          if (!is404 && canonical.pathname !== route) {
            warn('SEO', `${route} 的 canonical 路径为 ${canonical.pathname}，与页面路径不一致`);
          }
          if (!is404 && observation.ogUrl) {
            try {
              if (new URL(observation.ogUrl).href !== canonical.href) warn('SEO', `${route} 的 og:url 与 canonical 不一致`);
            } catch {
              warn('SEO', `${route} 的 og:url 不是合法 URL：${observation.ogUrl}`);
            }
          }
        } catch {
          warn('SEO', `${route} 的 canonical 不是合法 URL：${observation.canonical}`);
        }
      } else if (!is404) {
        warn('SEO', `${route} 缺少 <link rel="canonical">`);
      }

      const robots = (observation.robots ?? '').toLowerCase();
      if (is404) {
        if (!robots.includes('noindex')) error('草稿/收录', `404 页面应带 noindex robots（当前：${observation.robots ?? '无'}）`);
      } else if (draft === true) {
        if (!robots.includes('noindex')) {
          error('草稿/收录', `${route} 在 SITE.draft=true 时 robots 未设置 noindex（当前：${observation.robots ?? '无'}）`);
        }
        if (!observation.hasDraftBar && !observation.hasDraftText) {
          warn('草稿提示', `${route} 在草稿状态下没有显示 DRAFT PREVIEW 提示条`);
        }
      } else if (draft === false) {
        if (robots.includes('noindex')) error('草稿/收录', `${route} 在 SITE.draft=false 时仍带 noindex robots`);
        if (observation.hasDraftBar) warn('草稿提示', `${route} 在 SITE.draft=false 时仍显示草稿提示条`);
      }

      if (observation.placeholderHits.length > 0) {
        const parts = observation.placeholderHits.map((hit) => `「${hit.term}」×${hit.count}`);
        const samples = observation.placeholderHits
          .slice(0, 2)
          .map((hit) => `“${hit.samples[0]}”`)
          .join('；');
        warn('占位/待补文案', `${route} 可见文案含 ${parts.join('、')}${samples ? `，例如 ${samples}` : ''}`);
      }
      if (observation.imagesMissingAlt.length > 0) {
        warn('可访问性', `${route} 有 ${observation.imagesMissingAlt.length} 个 <img> 缺少 alt 属性：${observation.imagesMissingAlt.join('、')}`);
      }
      if (observation.missingHref.length > 0) {
        warn('链接', `${route} 有 ${observation.missingHref.length} 个没有 href 的 <a>：${observation.missingHref.slice(0, 3).join('、')}`);
      }
      if (mobile && mobile.overflow > 1) {
        const detail = mobile.offenders.length ? `；可能溢出元素：${mobile.offenders.slice(0, 3).join('；')}` : '';
        warn('移动端', `${route} 在 ${mobile.innerWidth}px 视口出现横向滚动（scrollWidth ${mobile.scrollWidth}，超出 ${mobile.overflow}px）${detail}`);
      }
      if (is404 && observation.hasDraftBar && (draft === false || draft === null)) {
        // 404 带草稿条没有实际意义，但不影响上线；不单独发警告，避免噪音。
      }
    }

    if (canonicalHosts.has('yourname.github.io')) {
      warn('SEO', 'canonical 域名仍是占位 yourname.github.io（构建时没有设置 SITE_URL 或用的是默认值）；正式构建请传入真实站点地址');
    }
    if (canonicalHosts.size > 1) {
      warn('SEO', `canonical 出现了多个域名：${[...canonicalHosts].join('、')}`);
    }

    // 每个详情页至少应被站内某个页面链接到（例如列表页或首页）。
    for (const route of contentDetailRoutes) {
      if (!pages.has(route)) continue;
      const sources = [...(inbound.get(route) ?? [])].filter((source) => source !== route);
      if (sources.length === 0) warn('导航', `内容详情页 ${route} 没有任何站内页面链接到它（孤儿页）`);
    }

    // robots.txt 应与 SITE.draft 一致：草稿预览阻止抓取，正式上线允许抓取并声明 Sitemap；缺失只记为警告。
    try {
      const robotsRes = await fetch(`${origin}/robots.txt`, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
      if (robotsRes.status === 200) {
        const text = await robotsRes.text();
        const disallowAll = /^\s*disallow\s*:\s*\/\s*$/im.test(text);
        const hasSitemap = /^\s*sitemap\s*:/im.test(text);
        if (draft === true) {
          if (!disallowAll) warn('SEO', 'SITE.draft=true 但 robots.txt 未使用 Disallow: / 阻止抓取（预览阶段应避免被索引）');
        } else if (draft === false) {
          if (disallowAll) warn('SEO', 'SITE.draft=false 但 robots.txt 仍然 Disallow: /（正式站点应允许抓取）');
          if (!hasSitemap) warn('SEO', 'robots.txt 存在但未声明 Sitemap 指令');
        } else if (!hasSitemap && !disallowAll) {
          warn('SEO', 'robots.txt 存在但未声明 Sitemap 指令');
        }
      } else if (robotsRes.status === 404) {
        warn('SEO', 'robots.txt 不存在（可选文件；如不打算提供可忽略）');
      } else {
        warn('SEO', `robots.txt 返回 HTTP ${robotsRes.status}`);
      }
    } catch (err) {
      warn('SEO', `robots.txt 检查失败：${err.message.split('\n')[0]}`);
    }

    // 个别关键区块没有入站链接，也要求存在，避免“没人链所以没检查到”。
    for (const [route, anchorNames] of Object.entries(REQUIRED_ANCHORS)) {
      const observation = pages.get(route);
      if (!observation) continue; // 缺失页面已在上面报错
      for (const anchorName of anchorNames) {
        if (!observation.ids.includes(anchorName)) {
          error('锚点', `${route} 缺少必需的锚点 #${anchorName}（页面中没有 id="${anchorName}"）`);
        }
      }
    }

    // ---- 可选外链检查 ----
    let externalChecked = 0;
    let externalFailed = 0;
    if (opts.external) {
      const urls = [...externalLinks.keys()].slice(0, MAX_EXTERNAL);
      console.log(`[qa] 检查 ${urls.length} 个外部链接（需要网络，可能较慢）...`);
      const statusByUrl = new Map();
      await runWithConcurrency(urls, 5, async (href) => {
        try {
          let res = await fetch(href, {
            redirect: 'follow',
            signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
            headers: { 'user-agent': 'Mozilla/5.0 (compatible; portfolio-local-qa/1.0)' },
          });
          if (res.status === 405) res = await fetch(href, { redirect: 'follow', signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
          await res.body?.cancel().catch(() => {});
          statusByUrl.set(href, { status: res.status, ok: res.status < 400 });
        } catch (err) {
          statusByUrl.set(href, { status: 0, error: err.name === 'TimeoutError' ? '超时' : err.message.split('\n')[0], ok: false });
        }
      });
      for (const [href, result] of statusByUrl) {
        externalChecked += 1;
        if (!result.ok) {
          externalFailed += 1;
          warn('外链', `${href} → ${result.error ?? `HTTP ${result.status}`}（来自 ${listOf(externalLinks.get(href))}；外部站点可能限流或阻止脚本，请人工点开确认）`);
        }
      }
      if (externalLinks.size > MAX_EXTERNAL) warn('外链', `外部链接共 ${externalLinks.size} 个，仅检查了前 ${MAX_EXTERNAL} 个`);
    }

    await context.close();
    await browser.close();
    browser = null;
    if (server) {
      await new Promise((resolve) => server.close(resolve));
      server = null;
    }

    // ---- 输出报告 ----
    const errors = [...issueMap.values()].filter((item) => item.severity === 'error');
    const warnings = [...issueMap.values()].filter((item) => item.severity === 'warn');
    const section = (title, items) => {
      console.log(`\n${title}（${items.length}）`);
      if (items.length === 0) {
        console.log('  无');
        return;
      }
      items.forEach((item, index) => {
        console.log(`  ${index + 1}. [${item.kind}] ${item.message}${item.count > 1 ? `（×${item.count}）` : ''}`);
      });
    };

    console.log('\n================ 个人作品集站点 QA 报告 ================');
    console.log(`检查目标：${origin}${opts.url ? '（已在运行的站点）' : '（dist/ 本地静态服务器）'}`);
    console.log(`浏览器：${browserInfo.label}`);
    console.log(`草稿状态：SITE.draft = ${draft === null ? '未知' : draft}`);
    console.log(`已抓取页面：${pagesVisited} 个；期望路由：${expectedRoutes.length} 个（另有 /404.html）`);
    console.log(`内部链接：${internalLinkCount} 条；同源资源/URL：${urlChecks.size} 个；外部链接：${externalLinks.size} 个${opts.external ? `（已检查 ${externalChecked} 个）` : '（未请求，--external 可检查）'}`);
    if (sitemapNote) console.log(`Sitemap：${sitemapNote}`);
    console.log(`\n已检查页面：${[...pages.keys()].join('  ')}`);

    section('错误', errors);
    section('警告', warnings);

    const strictFailure = opts.strict && warnings.length > 0;
    if (errors.length > 0 || strictFailure) {
      exitCode = 1;
      const reason = errors.length > 0 ? `${errors.length} 个错误` : '--strict 下有警告';
      console.log(`\n结果：未通过 — ${reason}，${warnings.length} 个警告。`);
    } else {
      exitCode = 0;
      console.log(`\n结果：通过 — 0 个错误，${warnings.length} 个警告。${warnings.length ? '（警告不影响退出码；上线前可用 --strict 复查）' : ''}`);
    }
    if (externalFailed > 0 && externalChecked > 0) {
      console.log(`提示：${externalFailed} 个外链未通过自动检查，属于警告，需人工确认后才能判定为死链。`);
    }
    console.log('说明：本脚本只做本地静态检查；未验证 GitHub Actions 远端部署、HTTPS、真实手机/微信与人工可访问性。');
  } catch (error) {
    console.error(`\n[qa] 运行失败：${error?.stack ?? error}`);
    exitCode = 2;
  } finally {
    if (browser) await browser.close().catch(() => {});
    if (server) await new Promise((resolve) => server.close(resolve));
  }

  process.exitCode = exitCode ?? 2;
}

await main();
