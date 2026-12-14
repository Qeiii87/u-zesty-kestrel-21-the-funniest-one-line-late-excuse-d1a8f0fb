// The Funniest One-Line Late Excuse
// Writes one single-sentence excuse to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — my cat sat on my shoes like a tiny bouncer and told me my name wasn't on the list.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

function validate(text: string): void {
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`excuse must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("excuse must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error("excuse must be exactly one sentence ending in a full stop");
  }
}

function main(): void {
  validate(excuse);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
}

main();
