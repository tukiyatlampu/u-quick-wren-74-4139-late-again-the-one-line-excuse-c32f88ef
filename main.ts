// Late Again: The One-Line Excuse — program/v1 entrypoint.
// Holds the line as a const, validates it (one line, one sentence,
// 1-140 characters) and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output), then prints it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, and why it lands: one causal chain, no second gag. The
// ex controls the delay — locked doors — so the lateness and the
// permanent status change are the same event: she arrives remarried.
// The final beat flips a hostage negotiation into a cheerful wedding
// announcement, and the whole line is sayable out loud in one breath.
const ENTRY =
  "Sorry I'm late — my ex was driving my taxi, he refused to unlock the doors until I remarried him, so congratulations are in order.";

const CHAR_LIMIT = 140;

function reject(reason: string): never {
  throw new Error("entry rejected: " + reason);
}

if (ENTRY.length < 1 || ENTRY.length > CHAR_LIMIT) {
  reject(`length ${ENTRY.length} is outside the 1-${CHAR_LIMIT} character gate.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  reject("entry must be a single line with no line breaks.");
}
if (ENTRY.trim() !== ENTRY || ENTRY.trim().length === 0) {
  reject("entry must not be only whitespace or carry edge whitespace.");
}
if (ENTRY.includes("  ")) {
  reject("entry must not contain double spaces.");
}
// One line, one sentence: exactly one full stop, at the end, and no
// other sentence-ending punctuation hiding a second sentence.
const fullStops = ENTRY.split(".").length - 1;
if (fullStops !== 1 || !ENTRY.endsWith(".")) {
  reject("entry must be exactly one sentence ending in a single full stop.");
}
if (/[!?;]/.test(ENTRY)) {
  reject("entry must not contain ! ? or ; — one plain sentence only.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  reject("entry.txt read back differently from the line it was written from.");
}

console.log(ENTRY);
