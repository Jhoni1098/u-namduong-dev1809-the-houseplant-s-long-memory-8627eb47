// The Houseplant's Long Memory — entry program.
// Writes the plant's one-line note to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The note: polite on the surface, cutting underneath — drooping leaves
// doing the talking so the plant never has to raise its voice. Kept tight:
// every word earns its place, and the guilt sits in the courtesy.
const NOTE =
  "Don't mind me — my leaves have learned to droop politely, so you never have to notice how thirsty I am.";

// In-program gate: one line, 1–200 characters, not only whitespace.
if (NOTE.length < 1 || NOTE.length > 200) {
  throw new Error(`Gate failed: note is ${NOTE.length} characters (must be 1–200).`);
}
if (NOTE.includes("\n") || NOTE.includes("\r")) {
  throw new Error("Gate failed: note must be a single line.");
}
if (NOTE.trim().length === 0) {
  throw new Error("Gate failed: note must not be only whitespace.");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, NOTE, "utf8");

// Verify the written file round-trips exactly: one line, same length.
const written = readFileSync(outPath, "utf8");
if (written !== NOTE) {
  throw new Error("Gate failed: written file does not match the note.");
}
if (written.split("\n").length !== 1) {
  throw new Error("Gate failed: written file must be exactly one line.");
}

console.log(NOTE);
console.log(`Characters: ${NOTE.length}`);
console.log(`Wrote ${outPath}`);
