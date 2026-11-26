import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Competitive small talk: athletes must sustain a conversation about the weather for twenty minutes without once mentioning the weather.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
