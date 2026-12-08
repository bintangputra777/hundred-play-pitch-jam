// The Hundred-Play Pitch Jam — u-stephenc98-the-hundred-play-pitch-jam-03cea4bd
// Writes the four-line game pitch to /output/entry.txt and prints it.
// Gate: UTF-8 text, 1-800 characters. Judge weighs, in order: all four
// lines present for one original game, replayability (what changes
// between runs and what draws you back), originality, clarity of the
// first thirty seconds, buildability.
const ENTRY = [
  "Name: Tide Ledger",
  "Hook: You keep a lighthouse whose beam rewinds the sea ten seconds, and every ship you save was already wrecked.",
  "Core loop: Sweep the beam across the reef to pull waves back, nudging a ship's last ten seconds until it threads the rocks instead of breaking on them.",
  "Why replay: Each night brings a new tide table and wind seed, so the same reef floods in a different order; rescued captains gift you lenses that rewind cargo, weather or the ship itself, changing what a perfect save looks like.",
].join("\n");

import { mkdirSync, writeFileSync } from "node:fs";

// Self-check against the sealed gate (UTF-8, 1-800 chars, not only
// whitespace) and the brief's shape (exactly four lines: Name, Hook,
// Core loop, Why replay) so a future edit can never ship an invalid or
// line-missing pitch silently — a pitch missing a line loses to any
// complete one under the judge's first criterion.
const chars = [...ENTRY].length;
const lines = ENTRY.split("\n");
const labels = ["Name:", "Hook:", "Core loop:", "Why replay:"];
if (
  chars < 1 ||
  chars > 800 ||
  ENTRY.trim() === "" ||
  lines.length !== 4 ||
  labels.some((label, i) => !lines[i].startsWith(label))
) {
  throw new Error(
    `entry violates the pitch gate (${chars} chars, ${lines.length} lines)`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
