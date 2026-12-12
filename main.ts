import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star: on fireworks night he hides under the bed and leaves me to guard the house. I am a dog and I cannot even open the door.";

const MIN_LEN = 1;
const MAX_LEN = 199;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (REVIEW.length < MIN_LEN || REVIEW.length > MAX_LEN) {
  fail(`entry must be ${MIN_LEN}-${MAX_LEN} characters, got ${REVIEW.length}`);
}
if (REVIEW.includes("\n") || REVIEW.includes("\r")) {
  fail("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, REVIEW, "utf8");

// Read back and confirm the file holds exactly the review, byte for byte.
const written = readFileSync(outPath, "utf8");
if (written !== REVIEW) {
  fail(`round-trip mismatch: file holds ${written.length} characters, expected ${REVIEW.length}`);
}
if (Buffer.byteLength(written, "utf8") !== REVIEW.length) {
  fail("entry must be plain ASCII so byte length equals character length");
}
console.log(`wrote ${REVIEW.length} characters to ${outPath}`);
