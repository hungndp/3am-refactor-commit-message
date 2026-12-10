import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The 3 a.m. refactor commit message, in one line, built from its three beats:
// the unasked refactor, the escalation, and what it costs a named teammate.
const SETUP = "Rewrote the billing service at 3 a.m.";
const TWIST = "in a language I invented,";
const COST = "so Marco's Friday demo bills the front row for sitting through it.";

const LINE = [SETUP, TWIST, COST].join(" ");

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(text: string): void {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  chmodSync(outDir, 0o755);
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, text, { encoding: "utf8", mode: 0o644 });
  chmodSync(outFile, 0o644); // the grader reads /output as another user
}

writeEntry(LINE);
