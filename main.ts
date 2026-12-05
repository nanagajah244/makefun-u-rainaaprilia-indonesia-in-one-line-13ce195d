// Indonesia in One Line — make.fun entry (program/v1, Node 22).
// Writes one original line promoting Indonesia to /output/entry.txt.
// Deterministic: no input, no network, no randomness, no clock —
// two runs produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one concrete scene (sunrise on Bromo's rim, crater smoke
// turning gold), named as Indonesia's everyday morning, with the booking
// push aimed straight at the reader.
const ENTRY_LINE =
  "I stood on Bromo's rim at sunrise while the crater smoke turned gold beneath me — Indonesia does this every morning, so why are you still reading this instead of booking the flight?";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function assertEntryLine(line: string): void {
  // Sealed scorer gate: UTF-8 text, 1–280 chars, not only whitespace —
  // plus the task's own rule: exactly one line, no line breaks.
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry line fails the length gate: ${line.length} chars`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

function main(): void {
  assertEntryLine(ENTRY_LINE);
  // The grader mounts /output: create it if missing, never delete it.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY_LINE, "utf8");
}

main();
