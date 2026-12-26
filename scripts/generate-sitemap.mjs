import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';
const root = resolve(process.cwd());
const toolsSrc = readFileSync(resolve(root, 'src/registry/tools.ts'), 'utf8');
const ids = [...toolsSrc.matchAll(/\{ id: '([^']+)'/g)].map(m => m[1]);
const base = 'https://utility-platform-7ng.pages.dev';
const staticRoutes = ['/', '/search',
  '/for/school','/for/highschool','/for/college','/for/developer','/for/commerce','/for/designer','/for/marketing','/for/finance','/for/health','/for/teacher','/for/everyday',
  '/type/converter','/type/generator','/type/calculator','/type/editor','/type/viewer','/type/analyzer','/type/optimizer','/type/formatter','/type/cleaner','/type/encoder','/type/validator',
  '/category/image','/category/pdf','/category/developer','/category/calculators','/category/text','/category/qr'
];
const urls = [...staticRoutes.map(p => `${base}${p}`), ...ids.map(id => `${base}/tools/${id}`)];
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`;
try { writeFileSync(resolve(root, 'dist/sitemap.xml'), xml); console.log('sitemap:', urls.length, 'urls'); } catch {}
