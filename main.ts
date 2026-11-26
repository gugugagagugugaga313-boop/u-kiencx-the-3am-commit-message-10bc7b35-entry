// Writes one fixed commit-message line, byte-identical on every run.
// No network, no randomness, no clock: the line is a string literal.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "fix: spent 6 hours debugging my own code, the bug was a typo I wrote, defended in a comment, and believed";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
