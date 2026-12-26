import { mkdir, writeFile, readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'node:http';
import { extname } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, '..', 'dist');

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.mjs': 'application/javascript',
  '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2',
  '.xml': 'application/xml', '.txt': 'text/plain', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json',
};

const server = createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  let filePath = join(DIST, urlPath === '/' ? '/index.html' : urlPath);
  try {
    const body = readFileSync(filePath);
    res.writeHead(200, { 'Content-Type': MIME[extname(filePath)] || 'application/octet-stream' });
    res.end(body);
    return;
  } catch {
    // SPA fallback
  }
  try {
    const index = readFileSync(join(DIST, 'index.html'));
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(index);
  } catch {
    res.writeHead(404); res.end('Not found');
  }
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;

let manifest;
try {
  manifest = JSON.parse(readFileSync(join(DIST, 'tool-manifest.json'), 'utf-8'));
} catch (e) {
  console.error('Missing dist/tool-manifest.json. Run vite build first.');
  server.close();
  process.exit(1);
}

const routes = [
  ...manifest.staticRoutes,
  ...manifest.tools.map((id) => `/tools/${id}`),
];

console.log(`[prerender] routes: ${routes.length}`);

let puppeteer;
try {
  puppeteer = (await import('puppeteer')).default;
} catch (e) {
  console.warn('[prerender] puppeteer not installed; skipping prerender (SPA build still usable).');
  server.close();
  process.exit(0);
}

const chromeCandidates = [
  process.env.PUPPETEER_EXECUTABLE_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
].filter(Boolean);
const executablePath = chromeCandidates.find(p => existsSync(p));

let browser;
try {
  browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'], ...(executablePath ? { executablePath } : {}) });
} catch (e) {
  console.warn('[prerender] could not launch browser; skipping prerender (SPA build still usable).');
  console.warn(String(e?.message || e));
  server.close();
  process.exit(0);
}
const page = await browser.newPage();
await page.setRequestInterception(true);
page.on('request', (req) => {
  const type = req.resourceType();
  const url = req.url();
  // allow local assets; block external fonts/media and tesseract model downloads
  if (!url.startsWith(base)) return req.abort();
  if (['media', 'font'].includes(type)) return req.abort();
  req.continue();
});

let ok = 0;
for (const route of routes) {
  try {
    await page.goto(`${base}${route}`, { waitUntil: 'networkidle0', timeout: 30000 });
    // allow React effects (title/json-ld) to settle
    await new Promise((r) => setTimeout(r, 150));
    const html = await page.content();
    const outPath = route === '/' ? join(DIST, 'index.html') : join(DIST, route.replace(/^\//, ''), 'index.html');
    await new Promise((res, rej) => mkdir(dirname(outPath), { recursive: true }, (err) => err ? rej(err) : res()));
    await new Promise((res, rej) => writeFile(outPath, html, 'utf-8', (err) => err ? rej(err) : res()));
    ok++;
    if (ok % 25 === 0) console.log(`[prerender] ${ok}/${routes.length}`);
  } catch (e) {
    console.warn(`[prerender] failed ${route}: ${e.message}`);
  }
}

await browser.close();
server.close();
console.log(`[prerender] done ${ok}/${routes.length}`);
