import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve, relative } from 'node:path';
import { defineConfig } from 'vite';

function sourceBuildId(): string {
  const hash = createHash('sha256');
  function add(path: string): void {
    for (const entry of readdirSync(path, { withFileTypes: true }).sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0)) {
      const file = resolve(path, entry.name);
      if (entry.isDirectory()) add(file);
      else if (entry.isFile()) hash.update(relative(process.cwd(), file).replaceAll('\\', '/')).update(readFileSync(file));
    }
  }
  for (const directory of ['src', 'public', 'preview']) add(resolve(directory));
  for (const file of ['package.json', 'package-lock.json', 'vite.config.ts', 'tsconfig.json', 'index.html', 'demo.html', 'docs/economy/web-balance-v3.json', 'docs/design/world-layout.v3.json']) {
    hash.update(file).update(readFileSync(file));
  }
  return `0.1.0-${hash.digest('hex').slice(0, 12)}`;
}

const buildId = sourceBuildId();
export default defineConfig({
  base: '/My-Farm-Market/',
  define: { __BUILD_ID__: JSON.stringify(buildId) },
  build: {
    target: 'es2022',
    rolldownOptions: {
      input: { main: resolve('index.html'), demo: resolve('demo.html'), preview: resolve('preview/index.html') },
    },
  },
  plugins: [{
    name: 'build-identity',
    // Preserve the historical demo source. Its built entry must not make an
    // implicit request for /favicon.ico outside the repository Pages base.
    transformIndexHtml(html, ctx) {
      if (ctx.path !== '/demo.html') return html;
      return [{
        tag: 'link',
        attrs: { rel: 'icon', href: './assets/sprites/ui.coin.png' },
        injectTo: 'head',
      }];
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'build-meta.json', source: JSON.stringify({ buildId, schema: 5, content: 'WEB_BALANCE_V3', stage: 'growing', root: 'release' }) });
      this.emitFile({ type: 'asset', fileName: '.nojekyll', source: '' });
    },
  }],
});
