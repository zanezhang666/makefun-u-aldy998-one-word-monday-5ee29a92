// One Word Monday — entry program.
//
// The competition asks for exactly one word (or one emoji) that sums up
// the entrant's Monday, written to /output/entry.txt (the directory the
// harness hands us through MAKEFUN_OUTPUT_DIR).
//
// The word is "Relapse": Monday as a relapse into the workweek — after two
// days of freedom you slip straight back into the old routine, the alarm,
// the inbox, the commute. It lands at once, it is not the first obvious
// word anyone reaches for ("tired", "ugh", "blue"), and it carries a wry
// warmth instead of being a flat label for a day. Seven characters, inside
// the gate's 1–16 character window, written with no trailing newline so the
// file holds exactly the word and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one word for Monday: "Relapse" — Monday as a relapse into the
// workweek, slipping straight back into the old routine after the weekend.
const MONDAY_WORD = "Relapse";

// The gate accepts a single word of 1–16 characters; fail loudly instead
// of writing something the grader would reject.
if (MONDAY_WORD.length < 1 || MONDAY_WORD.length > 16) {
  throw new Error(`MONDAY_WORD must be 1–16 characters, got ${MONDAY_WORD.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), MONDAY_WORD, "utf8");
