import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The main.mjs shipped beside this file is the single source of truth for the judged text.
const entrySourceBuffer = readFileSync(new URL('./main.mjs', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entrySourceBuffer);
