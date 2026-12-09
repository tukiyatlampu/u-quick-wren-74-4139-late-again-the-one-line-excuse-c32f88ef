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
