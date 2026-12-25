#!/usr/bin/env node
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [command, ...rest] = process.argv.slice(2);
const flags = rest.filter(a => a.startsWith('-'));
const unknown = flags.filter(f => !['--react', '--module', '--force'].includes(f));
const dir = resolve(rest.find(a => !a.startsWith('-')) ?? 'components/dot-shimmer');

if (command !== 'add' || unknown.length) {
  console.log(`Usage: npx dot-shimmer add [folder] [options]

  (no option)  plain <script> version
  --module     ES module version, for import
  --react      ES module plus React component
  --force      overwrite existing files`);
  process.exit(command === 'add' || (command && !['help', '--help', '-h'].includes(command)) ? 1 : 0);
}

const react = flags.includes('--react');
const esm = react || flags.includes('--module');
const files = ['dot-shimmer.js', ...(react ? ['DotShimmer.jsx'] : [])];
const taken = files.filter(f => existsSync(join(dir, f)));
if (taken.length && !flags.includes('--force')) {
  console.error(`Already there: ${taken.join(', ')}. Use --force to overwrite.`);
  process.exit(1);
}
mkdirSync(dir, { recursive: true });
copyFileSync(join(root, esm ? 'dist/dot-shimmer.mjs' : 'dist/dot-shimmer.js'), join(dir, 'dot-shimmer.js'));
if (react) {
  const code = readFileSync(join(root, 'react/index.js'), 'utf8');
  writeFileSync(join(dir, 'DotShimmer.jsx'), code.replace('../dist/dot-shimmer.mjs', './dot-shimmer.js'));
}
console.log(`Added ${files.join(', ')} to ${relative(process.cwd(), dir) || '.'}`);
