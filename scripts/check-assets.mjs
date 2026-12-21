#!/usr/bin/env node
// Fails if any local asset referenced from index.html or index.css is missing,
// or if a reference escapes the site root with "../" (breaks local previews).
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];

function checkRef(ref, source) {
  const clean = ref.split(/[?#]/)[0].trim();
  if (!clean || /^(https?:|mailto:|tel:|data:|#)/i.test(clean)) return;
  if (clean.startsWith('../')) {
    errors.push(`${source}: reference "${ref}" escapes the site root with "../"`);
    return;
  }
  if (/\s/.test(clean)) {
    errors.push(`${source}: reference "${ref}" contains an unencoded space`);
    return;
  }
  if (!existsSync(join(root, clean))) {
    errors.push(`${source}: reference "${ref}" does not exist on disk`);
  }
}

const html = readFileSync(join(root, 'index.html'), 'utf8');
for (const m of html.matchAll(/(?:src|href)="([^"]*)"/g)) checkRef(m[1], 'index.html');
for (const m of html.matchAll(/content="([^"]*)"/g)) {
  // og:image URLs point at the deployed site; check the local path they mirror
  if (m[1].startsWith('https://row-lins24.github.io/')) {
    checkRef(m[1].replace('https://row-lins24.github.io/', ''), 'index.html (og:image)');
  }
}

const css = readFileSync(join(root, 'index.css'), 'utf8');
for (const m of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) checkRef(m[1], 'index.css');

if (errors.length) {
  console.error('Asset check failed:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log('Asset check passed: all local references resolve.');
