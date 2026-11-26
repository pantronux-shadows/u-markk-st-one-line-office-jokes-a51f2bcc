/**
 * One-Line Office Jokes — entry program.
 *
 * Writes one line of UTF-8 text to <MAKEFUN_OUTPUT_DIR>/entry.txt (the grader
 * mounts that at /output). Deterministic by construction: one fixed string
 * literal, no clock, no randomness, no network, no file reads.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * The entry: one line, under 200 characters, no trailing newline.
 *
 * The detail is the calendar's "tentative" RSVP, the button that lets you
 * neither accept nor decline the same recurring invite for years. The turn is
 * the reframe after the colon: that unanswered invite is the longest
 * relationship the speaker has in the building. The colon does the work of
 * "making it", so the laugh arrives on the final beat with no explaining.
 */
const LINE =
  "I've been 'tentative' on the same recurring meeting for two years: my longest relationship in this building.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, { encoding: "utf8" });
