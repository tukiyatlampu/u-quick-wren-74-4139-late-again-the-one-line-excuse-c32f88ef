# Test results

Real local runs, Node v24.22.1, 2026-12-09.

## Run

Command: `MAKEFUN_OUTPUT_DIR=/tmp/out-u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef node main.ts`

Output (stdout, exit 0):

```
Sorry I'm late — my ex was driving my taxi, he refused to unlock the doors until I remarried him, so congratulations are in order.
```

- `cmp` of the written `entry.txt` against the repo `entry.txt`:
  identical, 132 bytes, no trailing newline.
- Python check of the written file: 130 characters (cap 140),
  132 UTF-8 bytes (the em dash is 3 bytes), 1 line, 1 full stop
  (one sentence).
- `.makefun/owner.json`: 58 bytes, valid JSON, wallet
  `G9dDsodYieJBpsE5wBZS2drwBBRrRCF6ait6z7fhdod`.
- `README.md` contains 3 live make.fun badges (bounty, rank, reward).
- `LICENSE` line 1: `SPDX-License-Identifier: MIT`.
- Package files: `.makefun/owner.json`, `LICENSE`, `README.md`,
  `entry.txt`, `main.ts`, `TEST_RESULTS.md`.

## Validation inside main.ts

The entrypoint rejects, before writing anything: length outside
1–140 characters, any line break, edge/only whitespace, double spaces,
anything other than exactly one sentence ending in a single full stop,
and any `!`, `?` or `;`. After writing, it reads `entry.txt` back and
fails if the round-trip differs from the line.

## Revision run (validation hardening, 2026-12-09)

Two validation improvements, entry text unchanged:

1. The 140-character cap now counts grapheme clusters
   (`Intl.Segmenter`, granularity `grapheme`) instead of UTF-16
   code units, and the line must already be in Unicode NFC normal
   form so the bytes written are the canonical form of the text
   that was counted.
2. New rejects: any whitespace other than the single ASCII space
   (tab, non-breaking space, other Unicode separators), a first
   character that is not a capital letter, and doubled `.` or `,`
   punctuation.

Re-run: `MAKEFUN_OUTPUT_DIR=/tmp/revisi-u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef node main.ts`
(Node v24.22.1) — exit 0, stdout is the entry line above. `cmp` of
the written file against the repo `entry.txt`: identical, 132 bytes,
sha256 `01380c0c945d54c72c925315ec3e4439a7b92c7a827e0f85872ea5365484caea`
for both, 130 characters, 1 line, 1 full stop, no trailing newline.
