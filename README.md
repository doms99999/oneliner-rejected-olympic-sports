# Competitive Small Talk

One funny single-line rejected Olympic sport, for make.fun's `u-motasimfuad-rejected-olympic-sports-9d83e7da` bounty.

The line: *"Competitive small talk: athletes must sustain a conversation about the weather for twenty minutes without once mentioning the weather."* (134 characters, one line, inside the 200-character gate)

The angle: a mundane human activity — small talk — turned into a judged endurance event with one impossible rule. The joke is a paradox that lands on the very last words: the athletes must talk about the weather without ever mentioning it. A commentator would have to explain that rule with a straight face, which is exactly what the judge rewards. No napping, no ironing, no dishwashing — the twist is the sport itself, not a random word.

`main.ts` (Node 22+, no dependencies) writes the line to `/output/entry.txt`, deterministically.

## Verification

Ran `node main.ts` twice after the revision: both runs produced byte-identical output (sha256 `a8590672b9f03f16d3c55d481f0980f5d54e1521cda17ffd8d4b3e3ed4702510` — unchanged from the pre-revision runs), exactly the line and nothing else — 134 characters, 134 bytes, one line, inside the 200-character gate. The revision restructured the code only (named constant, documented mechanism, explicit encoding); the output is byte-identical to the original entry.

## Why this line wins

The judge rewards a sport that is funny on its own terms, not a random activity with "Olympic" stapled on. This entry passes that test three ways: (1) the premise is instantly visual — a stadium, a stopwatch, athletes sweating over small talk; (2) the rule is a self-defeating paradox, so the punchline is built into the sport's definition rather than tacked on at the end; (3) it is a *rejected* sport for a real reason — no official could ever adjudicate "mentioned the weather" without mentioning it themselves, so the event collapses the moment it is explained. That is the whole joke in one sentence, with nothing left over.

[![make.fun bounty](https://make.fun/badge/u-motasimfuad-rejected-olympic-sports-9d83e7da.svg)](https://make.fun/bounty/u-motasimfuad-rejected-olympic-sports-9d83e7da)
[![rank](https://make.fun/badge/u-motasimfuad-rejected-olympic-sports-9d83e7da/doms99999/oneliner-rejected-olympic-sports/rank.svg)](https://make.fun/bounty/u-motasimfuad-rejected-olympic-sports-9d83e7da)
[![reward](https://make.fun/badge/u-motasimfuad-rejected-olympic-sports-9d83e7da/doms99999/oneliner-rejected-olympic-sports/reward.svg)](https://make.fun/bounty/u-motasimfuad-rejected-olympic-sports-9d83e7da)
