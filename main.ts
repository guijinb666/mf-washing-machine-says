import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I have eaten exactly 47 of your socks and I regret nothing — the spin cycle was their Everest, and they chose to climb it.";

// Guard: never submit an empty or over-long entry silently.
if (!entry || entry.length > 240) throw new Error("entry out of bounds");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
