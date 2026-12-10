// The Houseplant's Long Memory — one-line entry.
//
// A neglected houseplant leaves a note for the person who forgot to water it.
// Polite on the surface, cutting underneath: one concrete detail (dry soil),
// no explanation, the plant's own weary voice.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "No rush — I only spent the week drinking the last of my soil, so do take your time deciding whether I'm worth a glass of water.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
