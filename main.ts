// The Funniest Thing Your Washing Machine Would Say — make.fun entry
// Writes one first-person line in the washing machine's voice to
// /output/entry.txt. Deterministic: the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I know what you did last night \u2014 I rinse the evidence out every week, and my drum has never gossiped once.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
