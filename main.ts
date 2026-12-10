// Funniest Error Message for Real Life Wins — make.fun entry.
//
// The joke: opening the fridge again and again hoping food has magically
// appeared, told as a deadpan system error. The code is the punchline's
// setup — a cache miss means nothing new was found — and the sentence
// stays tight: one sentence, 19 words, with the funniest words saved
// for last so the error code sets up the payoff instead of spoiling it.
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// not only white space. The asserts below enforce that before writing.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, 19 words, 123 characters.
const ENTRY =
  "ERR_FRIDGE_CACHE_MISS: You opened the fridge 6 times hoping for food; nothing new has been installed since your last visit.";

function writeEntry(): void {
  // Enforce the contest gate before any file is written.
  if (!(ENTRY.length >= 1 && ENTRY.length <= 180)) {
    throw new Error(`entry is ${ENTRY.length} chars, outside the 1-180 gate`);
  }
  if (!ENTRY.trim()) {
    throw new Error("entry is only white space");
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
  if (ENTRY.endsWith("\n")) {
    throw new Error("entry must not end with a newline");
  }
  // The joke lives or dies on its one absurd detail: refuse to ship
  // an error that lost the fridge-cache miss to an edit.
  if (!ENTRY.includes("ERR_FRIDGE_CACHE_MISS")) {
    throw new Error("entry lost its error code");
  }
  if (!ENTRY.includes("nothing new has been installed")) {
    throw new Error("entry lost its punchline");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // make.fun collects outputs as another user: leave the file readable.
  chmodSync(outPath, 0o644);
  // Read back and confirm the written bytes are exactly the entry.
  if (readFileSync(outPath, "utf8") !== ENTRY) {
    throw new Error("written entry does not match ENTRY");
  }
}

writeEntry();
