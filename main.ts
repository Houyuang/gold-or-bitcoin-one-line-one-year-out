// main.ts — prints the competition entry line exactly as stored.
//
// The entry itself lives in entry.txt next to this file. This program
// does no judging, no formatting and no network access: it reads the
// file as raw bytes and copies those bytes unchanged to stdout, so
// what the judge sees is byte-for-byte what was written.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

// Resolve the entry file relative to this script, wherever it is run from.
function entryFilePath(): string {
  return join(here, "entry.txt");
}

const entryPath = entryFilePath();

try {
  const bytes = readFileSync(entryPath);
  if (bytes.length === 0) {
    process.stderr.write("entry.txt next to main.ts is empty; nothing to print\n");
    process.exit(1);
  }
  process.stdout.write(bytes);
} catch (err) {
  const detail = err instanceof Error ? err.message : String(err);
  process.stderr.write(`could not read entry.txt next to main.ts: ${detail}\n`);
  process.exit(1);
}
