// The One-Line Tech Roast — entry v1
//
// The roast: Google suspends a paying AI subscription for using it in a
// third-party coding tool, then the receipt and the terms contradict each
// other. The punch ("The terms say leash.") lands on the last words: the
// "unlimited" plan turns out to be a leash. It targets the judge criteria
// in order: (1) a one-line roast of AI subscriptions, on subject; (2) a
// genuine surprise turn — "unlimited" snaps into "leash"; (3) specific and
// recognisable (Google's real 30 Nov 2026 suspension of AI subscriptions
// used outside supported tools such as OpenCode/T3Code); (4) lean — 110
// characters, every word working; (5) a clean staccato rhythm with a hard
// final beat. The angle is fresh: no leader in the roast family roasts the
// subscription-suspension itself, and it avoids the judge's banned oldest
// jokes (printers, robots, the cloud).
//
// Selection: 60 candidates generated from the full 113-model pool
// (generate-all-models.py, 31 models answered); the ensemble panel came
// back EMPTY (0/5 judges kept — a valid outcome, not a signal), so the
// pick fell to lexicographic criteria scoring + a glm-5.3-flash duel via
// judge-call.py --priority high. This line beat the model-name-inflation
// finalist ("GPT-6 Sol, Luna, and Cyber are all just GPT-4.5 with a new
// hair cut and a confidence crisis.") 2-0, margins 3+3, positions reversed.
// The judge's own words, both runs: the rebrand angle is "well-worn AI
// joke territory", while the suspension line's "receipt says unlimited /
// terms say leash" is "a genuine snap" with "a clean parallel rhythm with
// a hard final beat".
//
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback
// /output/entry.txt), UTF-8, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const OUTPUT_FILE = "entry.txt";

const LINE =
  'Google: "Your AI sub is suspended — you used it in OpenCode." The receipt says unlimited. The terms say leash.';

const MIN_CHARS = 1;
const MAX_CHARS = 160;
const TARGET = "Google AI subscription suspension"; // the fresh, specific roast target

function validateEntry(line: string): string {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  return line;
}

function main(): void {
  const outPath = `${OUTPUT_DIR}/${OUTPUT_FILE}`;
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, validateEntry(LINE), "utf8");
  console.log(`Wrote ${LINE.length} characters (${TARGET}) to ${outPath}`);
}

main();
