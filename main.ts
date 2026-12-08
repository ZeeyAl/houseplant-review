// Houseplant Review — make.fun entry for "Your Houseplant's One-Line Review of You".
// Writes a single review line, in the houseplant's own voice, to /output/entry.txt.
// Run locally: MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const REVIEW =
  'Two stars: he waters me like an apology, parks me in the sun like a punishment, and still acts surprised when I droop right on schedule.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The bounty scores only a single line of 1 to 199 characters: refuse to
// write anything that would fail the gate instead of shipping it silently.
// Also require the review to read as one sentence from the plant: it must
// end with a period and contain no line breaks.
if (
  REVIEW.length < 1 ||
  REVIEW.length > 199 ||
  REVIEW.includes('\n') ||
  !REVIEW.endsWith('.')
) {
  process.stderr.write(
    `houseplant-review: review is ${REVIEW.length} characters, must be 1 to 199 on one line ending with a period\n`,
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), `${REVIEW}\n`, 'utf8');
console.log(`entry.txt: ${REVIEW.length} characters`);
console.log(REVIEW);
