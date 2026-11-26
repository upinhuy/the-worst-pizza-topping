// The Worst Pizza Topping — make.fun bounty entry
// u-motasimfuad-the-worst-pizza-topping-062c6893
//
// A small standalone Node program (stdlib only, no network, no dependencies).
// It writes one funny line pitching a terrible pizza topping to
// /output/entry.txt, where the house gate checks it (UTF-8, 1-200 chars,
// not only whitespace) and the house judge compares it two at a time.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// ---------------------------------------------------------------------------
// The entry itself: one line, written by hand in this session.
// The pitch: a pizza topped with dishwater-soaked croutons and a stray sock
// the chef found behind the oven — sold as "rustic" by the chef, called a
// crime scene by the health inspector. Names the pizza, names the topping,
// makes it sound awful, and lands the joke on the contrast between the two
// verdicts.
// ---------------------------------------------------------------------------
const ENTRY =
  "Try our new pizza, topped with dishwater-soaked croutons and one sock the chef found behind the oven — he calls it 'rustic', the health inspector calls it 'a crime scene'.";

// Where the grader reads the entry from. The harness runs this program in a
// sandbox whose output directory is /output; honour an OUTPUT_DIR override
// so the same program can be exercised locally without root privileges.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

// The gate the house scorer applies to /output/entry.txt: UTF-8 text of
// 1 to 200 characters, not only whitespace, a single line. Validate the
// entry against that gate before writing it, and fail loudly (non-zero
// exit, message on stderr) instead of ever shipping an invalid entry.
const MAX_CHARS = 200;

function validateEntry(text: string): void {
  const chars = [...text]; // count Unicode code points, as the gate does
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry is ${chars.length} characters, must be 1-${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Confirm the text survives a UTF-8 round trip byte-for-byte, so what the
  // grader reads is exactly what we wrote.
  const roundTrip = Buffer.from(text, "utf8").toString("utf8");
  if (roundTrip !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(dirname(ENTRY_PATH), { recursive: true });
  writeFileSync(ENTRY_PATH, ENTRY, "utf8");
  console.log(`Wrote ${[...ENTRY].length} characters to ${ENTRY_PATH}`);
}

main();
