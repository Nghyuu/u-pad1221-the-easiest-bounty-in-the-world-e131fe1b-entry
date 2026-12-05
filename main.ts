// Nudiustertian — entry for "The Easiest Bounty in the World".
// The program writes exactly one word to the output file and nothing else.
// "Nudiustertian" means "relating to the day before yesterday": a real,
// genuinely obscure English word, strange enough to stand alone.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The one word this entry submits. Thirteen letters, no spaces,
// no punctuation, no trailing newline.
const WORD = "Nudiustertian";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Guard: the word must be a single token of plain letters.
if (!/^[A-Za-z]+$/.test(WORD)) {
  throw new Error("entry word must be a single word");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, WORD, "utf8");

// The grader collects the file as another user, so make it readable.
try {
  chmodSync(target, 0o644);
} catch {
  // The entry is already written; a chmod failure must not lose it.
}
