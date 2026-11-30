import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I have eaten exactly 47 of your socks and I regret nothing — the spin cycle was their Everest, and they chose to climb it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
