// error-message-real-life — a make.fun entry
//
// The joke: a household appliance reporting on its owner the way a
// web server reports on a client. The fridge is not broken; the
// person checking it six times an hour is the bug.
//
// This program does one small thing: it writes the entry text to the
// output file the harness grades. Keeping the message as a single
// constant makes the joke easy to read and impossible to garble.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself. One sentence, twenty-four words, deadpan code
// up front and the punchline trailing at the end, where a good
// error message puts the part you actually remember.
const ENTRY =
  "ERR_FRIDGE_CACHE_MISS: You opened the fridge 6 times hoping for food; nothing new has been installed since your last visit.";

// The harness tells us where to put the file; fall back to the
// conventional location when it does not.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Make sure the directory exists before we try to write into it.
mkdirSync(outputDir, { recursive: true });

// One write, one newline, nothing else in the file.
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(`Wrote entry (${ENTRY.length} characters) to ${join(outputDir, "entry.txt")}`);
