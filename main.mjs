import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.INPUT_DIR || '/input';
const outputDir = process.env.OUTPUT_DIR || '/output';
const filename = readdirSync(inputDir).find(name => name.endsWith('.in'));
const lines = readFileSync(join(inputDir, filename), 'utf8').split('\n');
if (lines.at(-1) === '') lines.pop();
if (lines.at(-1) === '') lines.pop();

const seen = new Set();
const result = [lines[0]];
for (let index = 1; index < lines.length; index++) {
  const row = lines[index];
  if (!seen.has(row)) {
    seen.add(row);
    result.push(row);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, filename.slice(0, -3) + '.out'), result.join('\n') + '\n');
