// TDD-lite: kit requirements for The Excuse You Blurt Out After Wiping Production.
// Run: node test.mjs  (expects /output/entry.txt written by main.ts)
import { readFileSync, existsSync } from "node:fs";

const OUT = process.env.OUTPUT_DIR ? `${process.env.OUTPUT_DIR}/entry.txt` : "/output/entry.txt";
let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`);
  if (!ok) failures++;
};

check("entry.txt exists", existsSync(OUT));
if (existsSync(OUT)) {
  const text = readFileSync(OUT, "utf8");
  const line = text.replace(/\n$/, "");
  check("1-140 chars", [...line].length >= 1 && [...line].length <= 140, `${[...line].length} chars`);
  check("not only whitespace", line.trim().length > 0);
  check("single line", !line.includes("\n"));
  check("no banned meta words", !/make\.fun|bounty|entry|grading|fee|workflow/i.test(line));
  check("on-subject: mentions backup/database wipe", /backup|database|production|replica|staging|migration/i.test(line));
}
const main = readFileSync("main.ts", "utf8");
check("stdlib only (no bare imports)", ![...main.matchAll(/^import .* from ["']([^"']+)["']/gm)].some((m) => !m[1].startsWith("node:")), "imports checked");
console.log(failures === 0 ? "ALL TESTS GREEN" : `${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
