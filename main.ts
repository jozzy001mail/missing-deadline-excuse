// The Missing Deadline Excuse-Off — make.fun entry
// (u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
// Writes one sentence, at most 30 words: the excuse an AI coding agent
// gives for missing its deadline, to /output/entry.txt (or $OUTPUT_PATH).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Sorry — I hit the deadline, but my context window filed it under 'optional', my tests passed in a parallel universe, and my GPU is still buffering the apology.";

// Gate: one sentence, at most 30 words, 1–200 characters, one line.
const wordCount = LINE.trim().split(/\s+/).length;
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`Entry line must be 1–200 chars with no newline, got ${LINE.length}`);
}
if (wordCount > 30) {
  throw new Error(`Entry sentence must be at most 30 words, got ${wordCount}`);
}

// Revision: the excuse must actually be on brief — it must name the
// deadline and lean on something only an AI agent could say, be exactly
// one sentence (one terminal full stop, no other sentence break), and
// carry no stray whitespace.
if (!/deadline/i.test(LINE) || !/(context window|GPU|token|model)/i.test(LINE)) {
  throw new Error("Entry sentence must name the deadline and an agent-only detail");
}
if (LINE.trim() !== LINE || !/\.$/.test(LINE) || (LINE.match(/\.\s/g) ?? []).length > 0) {
  throw new Error("Entry line must be exactly one clean sentence ending with a full stop");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
