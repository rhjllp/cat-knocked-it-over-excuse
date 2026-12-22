// The Funniest One-Line Excuse Your Cat Gave for Knocking It Over.
//
// A cat excuse works when the cat is not sorry and the logic is
// airtight in cat law: the mug was on the edge, the edge is cat
// territory, therefore the mug was trespassing. The twist is the
// paperwork joke at the end — the cat files the incident under
// "gravity" and considers the case closed, which is exactly the
// unbothered energy judges reward. One line, cat's own voice,
// well under the 280-character cap.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

// Revised: add the paw as the "witness" so the denial has a
// second character and the punchline lands as a courtroom scene
// the cat is clearly winning.
const entry =
  "I did not knock your mug off the table; my paw was merely a witness, the edge was trespassing, and gravity handled the eviction. Case closed, no further questions.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error("Entry must be 1-280 chars, got " + entry.length);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}
if (entry.indexOf("\n") !== -1) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt mismatch");
}
console.log("OK: entry written (" + entry.length + " chars).");
