// What the Fridge Grumbles at 2 AM (refactored)
// slug: u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "It's 2 AM and you're not hungry — you're checking if the leftovers have forgiven you yet. They haven't. I asked them at midnight.";
const MAX_CHARS = 139;

function validate(text: string): number {
  const chars = [...text].length;
  const ok = text.trim().length > 0 && chars <= MAX_CHARS && !text.includes("\n");
  if (!ok) throw new Error(`gate failed: ${chars} chars`);
  return chars;
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
}

function writeEntry(text: string): number {
  const chars = validate(text);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
  return chars;
}

console.log(`entry.txt written: ${writeEntry(ENTRY)} chars`);
