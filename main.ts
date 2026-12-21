// Grandpa's Funniest One-Liner — one line, written to entry.txt.
// The joke: a grandpa who keeps books. A ladder lent in 2019 comes back
// as a $612 rent bill, Pastor Mike pays it during the offering, and the
// payment quietly transfers ownership to the church.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I lent Pastor Mike my ladder in 2019, billed him $612 rent last Sunday, " +
  "and he paid it during the offering, so the church owns it now.";
const MAX_CHARS = 200;

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT;
  return fromEnv && fromEnv.trim() !== "" ? fromEnv : ".";
}

function checkLine(line: string): void {
  if (line.trim() !== line) throw new Error("line has stray whitespace");
  if (line.includes("\n")) throw new Error("line must stay one line");
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(`line length ${line.length} outside 1-${MAX_CHARS}`);
  }
}

function main(): void {
  checkLine(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  try {
    chmodSync(target, 0o644);
  } catch {
    // Read-only mounts may refuse chmod; the file itself is already written.
  }
  const readBack = readFileSync(target, "utf8").replace(/\n$/, "");
  if (readBack !== LINE) throw new Error("entry.txt read-back mismatch");
  console.log(LINE);
}

main();
