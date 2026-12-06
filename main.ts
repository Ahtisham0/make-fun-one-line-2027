// One Line, 2027 — make.fun entry
// Competition: u-coral-puffin-64-5894-one-line-2027-20187d89
// The program writes one sharp, bold sentence predicting Bitcoin in 2027
// to /output/entry.txt. No network, no input, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, at most 200 characters: a concrete price call with a spine.
const LINE =
  "In 2027 Bitcoin passes $500,000, and the banks that once banned it will charge you a monthly fee for the privilege of holding it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
