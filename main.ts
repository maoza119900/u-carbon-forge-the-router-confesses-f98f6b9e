// The Router Confesses — entry writer.
// Deterministic: one fixed line, no clock, no randomness, no network, no file reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: 91 characters, one line, ASCII only, so the character
// count is the same under every counting method. Written with no trailing
// newline, so entry.txt holds exactly this line and nothing else.
const ENTRY =
  "I peeked at the ending and quit at the climax - I couldn't watch you find out the dog dies.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function gateOk(text: string): boolean {
  if (text.length < 1 || text.length > 200) return false;
  if (text.trim().length === 0) return false;
  return true;
}

if (!gateOk(ENTRY)) {
  console.error(
    "entry fails the gate: must be 1-200 non-whitespace characters",
  );
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${OUTPUT_FILE}`);
