import fs from 'node:fs/promises';
import path from 'node:path';
import { checkSourcePolicy } from './lib/source-policy.mjs';

const root = process.cwd();
const files = [];
async function collect(directory) {
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) await collect(target);
    else if (entry.isFile() && /\.[cm]?[jt]sx?$/.test(entry.name)) files.push(target);
  }
}
await collect(path.join(root, 'src'));
for (const name of await fs.readdir(root)) {
  if (/^(middleware|proxy)\.[cm]?[jt]sx?$/.test(name)) files.push(path.join(root, name));
}
let issues = 0;
for (const file of files.sort()) {
  const relative = path.relative(root, file).split(path.sep).join('/');
  for (const issue of checkSourcePolicy(relative, await fs.readFile(file, 'utf8'))) {
    console.error(`${issue.file}:${issue.line} [${issue.rule}] ${issue.message}`);
    issues++;
  }
}
if (issues) {
  console.error(`Portfolio policy lint failed: ${issues} issue(s).`);
  process.exitCode = 1;
} else console.log(`Portfolio policy lint passed: ${files.length} source files.`);
