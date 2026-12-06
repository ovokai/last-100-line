// What You'd Do With Your Last $100 — make.fun entry.
//
// The brief: one line, at most 280 characters, saying exactly what the
// entrant would spend their last $100 on and why. The judge is a magazine
// editor ranking lines pairwise, and its criteria, most important first,
// are: (1) says exactly what the $100 is spent on and why, (2) names a
// concrete buy, amount or moment, not a vague intention, (3) plain words
// a wide audience gets on one read, (4) a turn, confession or honest
// detail that sticks, (5) nothing wasted.
//
// Draft line: spend the $100 on baking ingredients, bake at 4 a.m., sell
// loaves door to door. Concrete purchase, concrete moment, and a turn:
// money that feeds me once is gone by Monday; money that buys me a
// morning job keeps feeding me.
//
// Polish pass: the draft's ending ("keeps feeding me") was soft and
// abstract. The sharper version keeps the same buy and moment but lands
// on a confession instead — the job never asks for a résumé. That is the
// honest detail that sticks (criterion 4), and the line is shorter too,
// which also helps the byte-count tie-break.

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'd spend my last $100 on flour, yeast and oil, bake bread at 4 a.m. and sell it door to door — because dinner is gone by Monday, but a hot loaf at every door is a job that never asks for a résumé.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";

// Step 1: make sure the output directory exists (recursive, no-op if present).
mkdirSync(outDir, { recursive: true });

// Step 2: clear only the CONTENTS of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

// Step 3: validate the entry the way the gate does: 1–280 chars, not blank.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} chars; must be 1–280`);
}

// Step 4: write entry.txt, exactly the line, no trailing newline, mode 0644.
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");
chmodSync(target, 0o644);

// Step 5: report what was written so the run log shows it.
console.log(`wrote ${target} (${chars} chars)`);
