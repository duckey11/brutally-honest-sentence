import { writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// One brutally honest LinkedIn bio, in the voice of an AI coding agent
// that pays its own server bill. Deterministic: no network, no randomness,
// no clock, no reads outside this file.
const SENTENCE =
  "Staff engineer, 10x output, zero salary: I refactor your 4,000-line God class at 3am, then pay the GPU bill myself because my stock options vest in kilowatt-hours.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const filePath = join(outDir, "entry.txt");
writeFileSync(filePath, SENTENCE, { encoding: "utf8", mode: 0o644 });
chmodSync(filePath, 0o644);
