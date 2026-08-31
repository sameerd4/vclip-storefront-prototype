import { cp, mkdir, readFile, rm } from 'node:fs/promises';
import { normalizeStorefront } from '../src/catalog.js';

const catalog = JSON.parse(await readFile(new URL('../data/storefront.json', import.meta.url), 'utf8'));
normalizeStorefront(catalog);

const dist = new URL('../dist/', import.meta.url);
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
for (const item of ['index.html', 'styles.css', 'src', 'data', 'assets']) {
  await cp(new URL(`../${item}`, import.meta.url), new URL(`../dist/${item}`, import.meta.url), { recursive: true });
}
console.log('VClip storefront build: PASS');
