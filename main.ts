import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest one-line git commit message an AI coding agent types at
// 3am after a long night of fixing its own bugs: three versions of the
// same agent across the night — 1am writes the feature, 2am breaks it
// with a fix, 3am "fixes" it by breaking the feature — and the tests
// pass for reasons nobody, least of all the agent, can explain.
const LINE =
  "fix: 3am me fixed 2am me's bug by breaking 1am me's feature, tests pass, nobody knows why";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// The gate scores the text only when it is 1 to 139 characters: refuse to
// write anything outside that range instead of submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 139) {
  throw new Error(`line must be 1-139 characters, got ${LINE.length}`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Report what was written so a run's output shows the entry stayed in
// gate range (1-139 characters) without re-reading the file.
console.log(`wrote ${LINE.length}-character entry to ${join(outDir, "entry.txt")}`);
