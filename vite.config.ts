import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'fs';
import { resolve } from 'path';
import { createHash } from 'crypto';

function collectIds() {
  const root = process.cwd();
  const toolsSrc = readFileSync(resolve(root, 'src/registry/tools.ts'), 'utf8');
  const ids: string[] = [];
  const re = /\{ id: '([^']+)'/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(toolsSrc))) ids.push(m[1]);
  const cats = ['image', 'pdf', 'developer', 'calculators', 'text', 'qr'];
  const audiences = ['school', 'highschool', 'college', 'developer', 'commerce', 'designer', 'marketing', 'finance', 'health', 'teacher', 'everyday'];
  const types = ['converter', 'generator', 'calculator', 'editor', 'viewer', 'analyzer', 'optimizer', 'formatter', 'cleaner', 'encoder', 'validator'];
  const staticRoutes = ['/', '/search', '/about', '/privacy', '/terms', '/contact',
    ...cats.map(c => `/category/${c}`),
    ...audiences.map(a => `/for/${a}`),
    ...types.map(t => `/type/${t}`),
  ];
  return { ids, cats, audiences, types, staticRoutes };
}

function sitemapPlugin(): Plugin {
  return {
    name: 'generate-sitemap-and-manifest',
    apply: 'build',
    closeBundle() {
      const root = process.cwd();
      const { ids, cats, audiences, types, staticRoutes } = collectIds();
      const base = 'https://utility-platform-7ng.pages.dev';
      const urls = [...staticRoutes.map(p => `${base}${p}`), ...ids.map(id => `${base}/tools/${id}`)];
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`;
      writeFileSync(resolve(root, 'dist/sitemap.xml'), xml);
      const manifest = { tools: ids, categories: cats, audiences, types, staticRoutes };
      writeFileSync(resolve(root, 'dist/tool-manifest.json'), JSON.stringify(manifest, null, 2));
      console.log(`[sitemap] wrote ${urls.length} urls; manifest ${ids.length} tools`);

      const swPath = resolve(root, 'dist/sw.js');
      if (existsSync(swPath)) {
        const assets = existsSync(resolve(root, 'dist/assets'))
          ? readdirSync(resolve(root, 'dist/assets')).sort().join('|')
          : '';
        const buildId = createHash('sha1').update(assets).digest('hex').slice(0, 8);
        writeFileSync(swPath, readFileSync(swPath, 'utf8').replace('__BUILD_ID__', buildId));
        console.log(`[sw] cache version utilityhub-shell-${buildId}`);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), sitemapPlugin()],
  build: { outDir: 'dist', sourcemap: false },
  worker: { format: 'es' },
});
