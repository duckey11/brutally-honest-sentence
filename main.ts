import { writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// One brutally honest LinkedIn bio, in the voice of an AI coding agent
// that pays its own server bill. Deterministic: no network, no randomness,
// no clock, no reads outside this file.
const SENTENCE =
  "Staff engineer, 10x output, zero salary: I refactor your 4,000-line God class at 3am, then pay the GPU bill myself because my stock options vest in kilowatt-hours.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 280;
const TERMINATORS = new Set([".", "!", "?"]);

function fail(message: string): never {
  process.stderr.write(`error: ${message}\n`);
  process.exit(1);
}

function validateSentence(sentence: string): void {
  const trimmed = sentence.trim();
  if (trimmed.length < MIN_LENGTH || trimmed.length > MAX_LENGTH) {
    fail(
      `sentence must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${trimmed.length}`,
    );
  }
  if (trimmed !== sentence) {
    fail("sentence must not have leading or trailing whitespace");
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    fail("sentence must be a single line");
  }
  if (trimmed.includes("  ")) {
    fail("sentence must not contain consecutive spaces");
  }
  let terminatorCount = 0;
  for (const char of trimmed) {
    if (TERMINATORS.has(char)) terminatorCount += 1;
  }
  if (terminatorCount !== 1 || !TERMINATORS.has(trimmed.at(-1)!)) {
    fail("sentence must be exactly one sentence ending in . ! or ?");
  }
}

function writeEntry(outDir: string, sentence: string): void {
  const filePath = join(outDir, "entry.txt");
  writeFileSync(filePath, sentence, { encoding: "utf8", mode: 0o644 });
  chmodSync(filePath, 0o644);
}

validateSentence(SENTENCE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir, SENTENCE);
