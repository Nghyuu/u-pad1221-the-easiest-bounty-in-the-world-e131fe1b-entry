// Entry for "The Easiest Bounty in the World".
// The whole bounty is one word, so this program does one thing:
// it writes that word, and nothing else, to entry.txt.
//
// The word is Apricity: the warmth of the sun on a cold winter's day.
// Rare, beautiful, and it lands in a single breath with no explanation.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return dir;
}

function singleWord(value: string): string {
  if (!value || /\s/.test(value)) {
    throw new Error("entry must be exactly one word");
  }
  return value;
}

const word = singleWord("Apricity");

const outDir = outputDir();
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, word, "utf8");

try {
  chmodSync(target, 0o644);
} catch {
  // The file is already written; a chmod failure must not fail the run.
}
