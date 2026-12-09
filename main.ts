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

// Count grapheme clusters (user-perceived characters), not UTF-16
// code units: ENTRY.length would over-count combining marks and
// astral characters against the 140-character cap. The line must
// also already be in NFC so the bytes written are the canonical
// form of the text that was counted.
const graphemes = [
  ...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(ENTRY),
];
if (graphemes.length < 1 || graphemes.length > CHAR_LIMIT) {
  reject(
    `length ${graphemes.length} is outside the 1-${CHAR_LIMIT} character gate.`,
  );
}
if (ENTRY !== ENTRY.normalize("NFC")) {
  reject("entry must be in Unicode NFC normal form.");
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
// The only whitespace allowed is the single ASCII space: a tab,
// non-breaking space or other Unicode separator would render as a
// gap the character count and a plain-text judge may not see.
if (/[^\S ]/.test(ENTRY) || ENTRY.includes("\u00a0")) {
  reject("entry must use single ASCII spaces as its only whitespace.");
}
// One sentence also means it opens like one (capital letter) and
// carries no doubled punctuation ("..", ",,") faking a second beat.
if (!/^\p{Lu}/u.test(ENTRY)) {
  reject("entry must start with a capital letter.");
}
if (/([.,])\1/.test(ENTRY)) {
  reject("entry must not contain doubled . or , punctuation.");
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
