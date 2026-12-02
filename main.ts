// Sell Sunscreen to a Vampire — make.fun entry generator.
// Zero-dependency Node program: writes the one-line pitch to the output file.
import { mkdirSync, writeFileSync, readFileSync, chmodSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The entry line: a single pitch that sells sunscreen to a vampire.
const LINE =
  "SPF 5000: finally, brunch in the sun — because sparkling in daylight should be a lifestyle choice, not a medical emergency.";

// Step 1: Validate the line.
// It must be non-blank and at most 199 characters (the competition's one-line limit).
if (typeof LINE !== "string" || LINE.trim().length === 0) {
  throw new Error("Entry line must not be blank.");
}
if (LINE.length > 199) {
  throw new Error(`Entry line is ${LINE.length} chars; max is 199.`);
}
if (LINE.includes("\n")) {
  throw new Error("Entry line must be a single line (no newlines).");
}

// Step 2: Resolve the output path.
// The sandbox sets /output/entry.txt; local runs can override with $ENTRY_OUTPUT.
const outPath =
  process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const outDir = dirname(resolve(outPath));

// Step 3: Create the output directory WITHOUT deleting it or its contents.
// mkdirSync with recursive:true only creates what is missing; it never
// removes the directory itself or anything already inside it.
mkdirSync(outDir, { recursive: true });

// Step 4: Write the line plus a trailing newline to the output file.
// The file is created (or overwritten) in place; the directory is untouched.
writeFileSync(outPath, LINE + "\n", "utf8");
// Make sure the written file stays writable (e.g. after any copy step).
chmodSync(outPath, 0o644);

// Step 5: Read the file back and verify it is byte-identical to what we wrote.
// A mismatch means the write did not land cleanly, so fail loudly.
const back = readFileSync(outPath, "utf8");
if (back !== LINE + "\n") {
  throw new Error("Verification failed: output file does not match the entry line.");
}

// Step 6: Report the result so the run log shows the char count.
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
console.log(`Entry: ${LINE}`);
