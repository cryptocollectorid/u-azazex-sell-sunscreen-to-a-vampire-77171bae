import { mkdirSync, writeFileSync } from "node:fs";

// Sell Sunscreen to a Vampire — the one line.
// The program writes exactly one line (1-199 chars, no trailing newline)
// to /output/entry.txt, where the sealed gate and the judge read it.
const LINE =
  "Vampire, you've been 28 for four hundred years — one July afternoon without SPF 50 and you'll finally look your age. Buy the bottle; keep the centuries.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
