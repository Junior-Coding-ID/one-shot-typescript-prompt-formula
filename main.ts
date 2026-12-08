// One-Shot TypeScript Prompt Formula — v2.4 entrypoint.
//
// Reads the prompt formula from entry.txt sitting next to this file and
// copies it byte-for-byte into the output directory. No re-encoding, no
// added newline, no transformation of any kind: the grader must receive
// exactly the 998 bytes that were authored.
//
// Usage:
//   OUTPUT_DIR=/tmp/out node main.ts
// Without OUTPUT_DIR the output directory defaults to /output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const ENTRY_NAME = "entry.txt";

// Resolve entry.txt relative to this file, never relative to the
// working directory, so the entrypoint works from any cwd.
const entryPath = fileURLToPath(new URL(`./${ENTRY_NAME}`, import.meta.url));

// Read as a raw Buffer so every byte survives untouched.
const payload = readFileSync(entryPath);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, ENTRY_NAME);
writeFileSync(outPath, payload);

// Self-check: re-read what was written and compare byte-for-byte.
// A mismatch means the output is not the authored entry, so fail loudly
// instead of letting a corrupted copy reach the grader.
const written = readFileSync(outPath);
if (!written.equals(payload)) {
  console.error(
    `MISMATCH: output is ${written.length} bytes, expected ${payload.length} bytes`,
  );
  process.exit(1);
}

console.log(`verified ${written.length} bytes identical -> ${outPath}`);
