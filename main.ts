// The Funniest 2030 Prediction in One Line — entry (Node 22, stdlib only).
// Writes the entry line to /output/entry.txt for the judge.
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "By 2030, CAPTCHAs won't ask you to click crosswalks—they'll ask you to make an impulsive, mildly regrettable purchase to prove you're human.";

// Gate: entry.txt must be UTF-8 text of 1 to 160 characters.
// Count code points, not bytes: the em dash is one character, three bytes.
const MAX_CHARS = 160;
const text = line.replace(/\s+$/, '') + '\n';
if (line.trim().length === 0 || [...line].length > MAX_CHARS) {
  throw new Error(`entry line must be 1-${MAX_CHARS} characters, got ${[...line].length}`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), text, 'utf8');
console.log(line);
