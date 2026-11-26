import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Gate limits from the kit: /output/entry.txt must be 1-200 characters,
// UTF-8 text, not only white space, a single line.
const MIN_CHARS = 1;
const MAX_CHARS = 200;
const OUT_PATH = "/output/entry.txt";

// The entry: a single-line diagnosis an AI therapist hands its human.
const ENTRY =
  "Diagnosis: severe inbox avoidance \u2014 12,408 unread emails, yet you check the fridge twice a day in case a reply arrived there.";

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, gate needs ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  // Read the file back byte-for-byte and confirm it is exactly the entry.
  const back = readFileSync(OUT_PATH, "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch: /output/entry.txt differs from the entry");
  }
  console.log(`wrote ${[...ENTRY].length} chars, ${Buffer.byteLength(ENTRY)} bytes to ${OUT_PATH}`);
}

main();
