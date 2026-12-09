// Best Excuse Wins — one-line excuse for a missed deadline.
// Deterministic: writes a fixed line, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My context window evicted the deadline mid-retry, then filed sixteen safety blocks where my apology was supposed to go.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
