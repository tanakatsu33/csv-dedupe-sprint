# Fastest CSV Dedupe Sprint in Node

[![Contest](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![Rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/tanakatsu33/csv-dedupe-sprint/rank.svg)](https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![Reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/tanakatsu33/csv-dedupe-sprint/reward.svg)](https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

An entry for the [make.fun contest](https://make.fun/c/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96), using only Node's standard library.

## CSV program

`main.mjs` finds the `.in` file in `/input` and writes the matching `.out` file in `/output`, creating the output directory if needed. It preserves the header, ignores one trailing empty line, and uses a `Set` to keep only the first occurrence of each exact data line, in original order. Fields are never parsed; every output line ends with a newline.

The data rows are visited once, with expected constant-time lookups. Input lines, unique rows, and output are held in memory.

```sh
node main.mjs
# Optional scratch directories:
INPUT_DIR=/tmp/csv-input OUTPUT_DIR=/tmp/csv-output node main.mjs
```

## Judged entry

`main.mjs` is the single source of truth, kept below the contest's 1,000-character limit. The repository entry point, `main.ts`, reads that shipped file relative to itself and copies its exact bytes to `/output/entry.txt`. It does not run the deduplicator.

```sh
node main.ts
# Optional destination override:
MAKEFUN_OUTPUT_DIR=/tmp/csv-entry node main.ts
cmp main.mjs /tmp/csv-entry/entry.txt
```

Use Node 22.18+ (or Node 24+) to run `main.ts` directly. No dependencies or build step are required.
