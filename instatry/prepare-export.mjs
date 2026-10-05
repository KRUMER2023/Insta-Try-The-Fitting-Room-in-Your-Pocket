import fs from 'fs';
import path from 'path';

const rootDir = process.cwd();
const outDir = path.join(rootDir, 'out');
const appServerDir = path.join(rootDir, '.next', 'server', 'app');
const nextStaticDir = path.join(rootDir, '.next', 'static');
const publicDir = path.join(rootDir, 'public');

// 1. Clean / recreate out directory
if (fs.existsSync(outDir)) {
  fs.rmSync(outDir, { recursive: true, force: true });
}
fs.mkdirSync(outDir, { recursive: true });

// Helper to copy recursively
function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// 2. Process App HTML files from .next/server/app into out/
function copyAppHtml(src, relativePath = '') {
  if (!fs.existsSync(src)) return;
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const fullSrc = path.join(src, entry.name);
    const currentRel = path.join(relativePath, entry.name);

    if (entry.isDirectory()) {
      copyAppHtml(fullSrc, currentRel);
    } else if (entry.name.endsWith('.html')) {
      let targetPath;
      if (entry.name === 'index.html' || entry.name === '404.html') {
        targetPath = path.join(outDir, relativePath, entry.name);
      } else {
        const pageName = entry.name.replace(/\.html$/, '');
        targetPath = path.join(outDir, relativePath, pageName, 'index.html');
      }
      fs.mkdirSync(path.dirname(targetPath), { recursive: true });
      fs.copyFileSync(fullSrc, targetPath);
    }
  }
}

copyAppHtml(appServerDir);

// Guarantee root index.html exists
if (!fs.existsSync(path.join(outDir, 'index.html')) && fs.existsSync(path.join(appServerDir, 'index.html'))) {
  fs.copyFileSync(path.join(appServerDir, 'index.html'), path.join(outDir, 'index.html'));
}

// 3. Copy .next/static to out/_next/static
const outNextStatic = path.join(outDir, '_next', 'static');
copyDir(nextStaticDir, outNextStatic);

// 4. Copy public assets to out/
copyDir(publicDir, outDir);

console.log('Successfully prepared static export bundle in out/ directory!');
