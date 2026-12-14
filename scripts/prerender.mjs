import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const ssrOutDir = path.resolve(rootDir, '.ssr-temp');

async function prerender() {
  try {
    await build({
      root: rootDir,
      logLevel: 'silent',
      build: {
        ssr: 'src/entry-server.tsx',
        outDir: ssrOutDir,
        emptyOutDir: true,
      },
    });

    const serverEntry = path.join(ssrOutDir, 'entry-server.js');
    const { render } = await import(pathToFileURL(serverEntry).href);
    const appHtml = render();

    const indexPath = path.join(distDir, 'index.html');
    const template = fs.readFileSync(indexPath, 'utf-8');
    const html = template.replace('<!--app-html-->', appHtml);
    fs.writeFileSync(indexPath, html, 'utf-8');
    console.log('Static pre-render complete: injected HTML into dist/index.html');
  } finally {
    fs.rmSync(ssrOutDir, { recursive: true, force: true });
  }
}

prerender().catch((err) => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});
