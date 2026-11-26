// Rejected Olympic Sports — make.fun one-liner entry.
//
// The joke's mechanism: take a mundane human activity (small talk about the
// weather) and promote it to a judged endurance event, then saddle it with a
// rule that makes it impossible by definition — athletes must sustain a
// conversation *about* the weather for twenty minutes without once *mentioning*
// the weather. The paradox lands on the very last words, and a commentator
// would have to explain that rule with a straight face. The twist is the
// sport itself, not a random word bolted on. No trailing newline: the harness
// expects exactly the one line, nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line — exactly one line, 134 characters, inside the 200-char gate.
// This string is fixed: any change here changes the entry, so do not edit it.
const ENTRY_LINE =
  "Competitive small talk: athletes must sustain a conversation about the weather for twenty minutes without once mentioning the weather.";

const ENCODING = "utf8" as const;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_LINE, { encoding: ENCODING });
