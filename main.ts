// The Microwave's Best Excuse — one line, first-person microwave voice.
// Writes the winning excuse to $MAKEFUN_OUTPUT_DIR/entry.txt (no newline).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Your burrito has been cold for four minutes and I have spun it 240 times because the beep is the only part of me that still works.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
