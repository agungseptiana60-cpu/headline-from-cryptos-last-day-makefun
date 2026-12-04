// Entry program for "The Headline From Crypto's Last Day"
// (u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c).
//
// The entry is one newspaper headline from crypto's last day, in a
// single line. The grader runs this program and reads the text it
// writes to entry.txt in the output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised headline (edit 2): the draft only summarised the day, so
// it reads like a news brief, not a headline. The revision puts the
// event first in headline voice — "Bitcoin Hits Zero on Crypto's
// Last Day" names the coin, the zero, and the last day in one clause
// — then lets the punch land in the second clause, where "Hodlers
// Insist It Is Only a Dip" turns the community's own catchphrase
// against itself. "Hodlers" (not "holders") and "Only a Dip" are the
// joke's engine: the people who held to the end are still, on the
// very last day, calling the end a buying opportunity.
export const ENTRY_LINE =
  'Bitcoin Hits Zero on Crypto\'s Last Day; Hodlers Insist It Is Only a Dip.';

// The gate for this bounty: entry.txt must be UTF-8 text of 1 to
// 200 characters, not only white space. Fail loudly here rather
// than shipping an invalid entry.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 200 ||
  ENTRY_LINE.trim().length === 0
) {
  throw new Error(
    `entry must be 1 to 200 characters, got ${ENTRY_LINE.length} characters`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
