// The Router's Alibi — make.fun bounty u-adzinsyariif-the-router-s-alibi-28df300e
// Writes one comedic line, in the voice of a WiFi router, to /output/entry.txt.
// Gate: the text must be UTF-8, 1-140 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You told the whole meeting I never drop, so I dropped. A router has to protect its reputation.";

function main(): void {
  const text = LINE;
  // Count Unicode code points, not UTF-16 code units, so the gate matches
  // the scorer's character count.
  const charCount = [...text].length;
  const byteCount = Buffer.byteLength(text, "utf8");
  if (charCount < 1 || charCount > 140 || text.trim().length === 0) {
    throw new Error(`entry failed gate: ${charCount} characters`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote ${charCount} characters (${byteCount} bytes) to /output/entry.txt`);
}

main();
