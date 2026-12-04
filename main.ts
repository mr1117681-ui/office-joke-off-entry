// The One-Sentence Office Joke-Off
//
// Writes exactly one original office-life joke, in a single sentence
// under 200 characters, to the harness output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, one joke, no padding.
const joke =
  "I told my boss my workload was a Jenga tower, so he nodded and handed me another block.";

// Guard: the gate accepts 1 to 199 characters of non-blank UTF-8 text,
// in exactly one sentence. Fail loudly rather than ship an invalid entry.
if (joke.length < 1 || joke.length > 199 || joke.trim().length === 0) {
  throw new Error(`entry is ${joke.length} chars; the gate needs 1-199`);
}
if (joke.split(/[.!?]/).filter((part) => part.trim().length > 0).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

// The harness output directory: absolute /output, or the env override.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), joke, "utf8");
