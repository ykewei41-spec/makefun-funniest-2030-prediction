// The Funniest 2030 Prediction in One Line — entry (Node 22, stdlib only).
// Writes the entry line to /output/entry.txt for the judge.
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "By 2030, CAPTCHAs won't ask you to click crosswalks—they'll ask you to make an impulsive, mildly regrettable purchase to prove you're human.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
