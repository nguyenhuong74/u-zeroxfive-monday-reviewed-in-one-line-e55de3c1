// Monday, Reviewed in One Line — entry program.
// Writes one hand-written one-line review of my Monday to /output/entry.txt.
//
// Node 22 runs TypeScript directly (no build step, stdlib only).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

/**
 * Check a candidate line against the gate: UTF-8 text of 1 to 200
 * characters, not only whitespace, and a single line (no line breaks).
 */
function validateLine(line: string): void {
  const chars = [...line];
  if (chars.length < 1) {
    throw new Error("entry line is empty");
  }
  if (chars.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${chars.length} characters, over the 200 limit`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

// The review itself: one line, hand-written, with the twist at the end.
// A five-star review of a Monday that earned none of them.
const ENTRY_LINE =
  "Five stars: Monday's 15-minute standup answered nothing, then booked three follow-ups to figure out why it answered nothing.";

function main(): void {
  validateLine(ENTRY_LINE);
  // Deterministic output: the same fixed single line, no trailing newline,
  // exactly as the gate expects it.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY_LINE, "utf8");
}

main();
