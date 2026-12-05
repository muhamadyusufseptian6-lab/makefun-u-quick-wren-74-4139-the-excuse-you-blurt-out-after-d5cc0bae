// The Excuse You Blurt Out After Wiping Production — one-line excuse.
// Node 22, stdlib only, deterministic: writes the same bytes to
// /output/entry.txt on every run. The line is authored here, in this
// session, from the brief: a developer's first-second excuse after
// deleting the production database.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Good news: the backup worked. Bad news: its newest copy is from 2019, and it just restored the CEO we fired.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.OUTPUT_DIR
  ? resolve(process.env.OUTPUT_DIR)
  : "/output";

// Self-check against the kit gate before writing anything: the excuse
// must stay one line, 1–140 chars, with no trailing whitespace. If a
// future edit ever breaks that, fail loudly here instead of shipping a
// rejected entry.
const MAX_CHARS = 140;
if (
  LINE.length < 1 ||
  LINE.length > MAX_CHARS ||
  LINE.includes("\n") ||
  LINE !== LINE.trimEnd()
) {
  throw new Error(
    `entry violates kit gate: length=${LINE.length} (must be 1–${MAX_CHARS}), ` +
      `newline=${LINE.includes("\n")}, trailing-space=${LINE !== LINE.trimEnd()}`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${resolve(outDir, "entry.txt")} (${LINE.length + 1} bytes)`);
