// The Funniest One-Line Late Excuse
// Writes one single-sentence excuse to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Sorry I'm late; my five alarms formed a union overnight and voted to start work at nine.";

const here = fileURLToPath(new URL(".", import.meta.url));
void here;

// Gate guard: the entry must be 1-160 characters and a single sentence.
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line out of gate range: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
