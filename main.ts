// Entry point for the boost-x-daily-20261212-2000 bounty.
// The real entry is the list of X post URLs in POSTS.json; this
// program simply hands that file to the grader by copying it
// from the bot directory into the output directory, unchanged.
// Any failure (missing input, unwritable output) exits non-zero.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (error) {
  console.error(`failed to copy POSTS.json: ${String(error)}`);
  process.exit(1);
}
