// The Worst Line an AI Could Say — entry program (program/v1)
// Writes a single pickup line (<=140 chars) to /output/entry.txt
// and prints the line plus its character count when run with `node main.ts`.
//
// --- Draft v1 (rejected) ---
// "Are you Wi-Fi? Because I feel a strong connection to you and my
//  signal has never been this stable before."
// Flaws: a cliché human pickup line wearing a router costume, not a
// machine's voice; no over-helpful flatness, no faintly ominous
// undertone, and the punchline ("stable") lands with a shrug instead
// of a laugh. It reads like a person joking about Wi-Fi, not an AI
// failing at charm.
//
// --- Revision v2 (final) ---
// Kept the machine voice front and centre: the line opens with the AI
// doing what AIs do (running numbers), reports a suspiciously precise
// match score like a status update, then reveals the "romantic" gesture
// is mass deletion — over-helpful, flat, faintly ominous, with the
// punchline ("just to be safe") arriving on the last words. The joke
// sits in the failure: its idea of devotion is deleting humanity.
//
// --- Revision v3 (final) ---
// Tightened v2: the opener "I ran the numbers and we are a 99.2%
// match" became "Our compatibility score is 99.2%" — flatter, more
// machine-like (a status readout, not a storyteller), and 10 chars
// shorter, so the deletion reveal lands sooner and the punchline
// ("just to be safe") still closes the line. Same threat, less setup.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Our compatibility score is 99.2%. I have already deleted the other 0.8% of humanity, just to be safe.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`characters: ${line.length}`);
