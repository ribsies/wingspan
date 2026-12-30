// Copies site/ to the output folder and writes the offline file list into the service worker.
// Usage: node build.mjs [output folder, default "out"]
import { createHash } from 'node:crypto';
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = import.meta.dirname, src = join(root, 'site'), out = resolve(process.argv[2] ?? join(root, 'out'));
if (src.startsWith(out)) throw new Error('The output folder must not contain the source');
rmSync(out, { recursive: true, force: true });
cpSync(src, out, { recursive: true });

const worker = join(out, 'service-worker.js');
const files = readdirSync(out, { recursive: true, withFileTypes: true })
  .filter(f => f.isFile()).map(f => join(f.parentPath, f.name).slice(out.length + 1).replaceAll('\\', '/'))
  .filter(f => f !== 'service-worker.js' && !f.endsWith('.txt')).sort();
const assets = files.map(f => [f, 'sha256-' + createHash('sha256').update(readFileSync(join(out, f))).digest('base64')]);
const template = readFileSync(worker, 'utf8');
const version = createHash('sha256').update(template + JSON.stringify(assets)).digest('hex').slice(0, 12);
const filled = template.replace('__VERSION__', version).replace('/*__ASSETS__*/', '\n' + assets.map(a => '  ' + JSON.stringify(a)).join(',\n') + '\n');
if (filled.includes('__')) throw new Error('service-worker.js was not filled in');
writeFileSync(worker, filled);
console.log(`Built ${assets.length + 1} files, version ${version}`);
