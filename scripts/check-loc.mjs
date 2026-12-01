import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const root = process.cwd();
const max = 450;
const target = 300;
const extensions = /\.(?:ts|tsx|js|jsx|mjs|cjs|css|scss|sql)$/i;
const ignored = new Set(['.git', 'node_modules', '.next', 'dist', 'coverage', 'build', '.turbo']);
const generated = /(?:\.generated\.|\.gen\.|\/generated\/|\/database\.types\.ts$)/i;
const violations = [];
const warnings = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (ignored.has(entry.name) || entry.isSymbolicLink()) continue;
    const file = join(directory, entry.name);
    if (entry.isDirectory()) {
      await walk(file);
      continue;
    }
    const path = relative(root, file).replaceAll('\\', '/');
    if (!extensions.test(path) || generated.test(path)) continue;
    const content = await readFile(file, 'utf8');
    const lines = content.length === 0 ? 0 : content.replace(/\r?\n$/, '').split(/\r?\n/).length;
    if (lines > max) violations.push({ path, lines });
    else if (lines > target) warnings.push({ path, lines });
  }
}
await walk(root);
for (const x of warnings) console.warn(`WARN ${x.path}: ${x.lines} lines (target ${target})`);
for (const x of violations) console.error(`FAIL ${x.path}: ${x.lines} lines (max ${max})`);
if (violations.length) process.exitCode = 1;
else console.log('LOC check passed.');
