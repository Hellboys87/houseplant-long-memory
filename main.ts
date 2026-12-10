// The Houseplant's Long Memory — one-line entry.
//
// A neglected houseplant leaves a note for the person who forgot to water it.
// Polite on the surface, cutting underneath: one concrete detail (dry soil
// pulling away from the pot, crisp leaves), no explanation, the plant's own
// weary voice.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "No rush at all — my soil has pulled away from the pot and my leaves have gone crisp, so do take all the time you need deciding if I'm worth a glass of water.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
