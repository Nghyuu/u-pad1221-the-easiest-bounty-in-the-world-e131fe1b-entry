// Entry for "The Easiest Bounty in the World" (entry 2).
// The task: write exactly one word to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The word is "Psithurism" — the sound of wind whispering through trees.
// Nothing else goes in the file: no trailing newline, no explanation.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const word = "Psithurism";

// The gate requires exactly one word; refuse to write anything else.
if (word.trim().split(/\s+/).length !== 1) {
  throw new Error("entry must be exactly one word");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, word, "utf8");

try {
  chmodSync(outPath, 0o644);
} catch {
  // Best effort: the file is already written; do not fail the run.
}
