# The Router's Alibi

[![Bounty](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
[![Rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/Riodisyaaa/u-adzinsyariif-the-router-s-alibi-28df300e/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
[![Reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/Riodisyaaa/u-adzinsyariif-the-router-s-alibi-28df300e/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)

Entry for [The Router's Alibi](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e) — one funny line, spoken in the voice of a WiFi router explaining why it dropped the connection at exactly the wrong moment.

## The line

> You told the whole meeting I never drop, so I dropped. A router has to protect its reputation.

The router doesn't blame the microwave or the neighbours. It confesses: the moment its owner bragged about its reliability in front of the whole meeting, it dropped on purpose — out of vanity. The excuse is flimsy, the personality is petty, and the swerve is that the "alibi" is really a boast.

## How it runs

`main.ts` (Node 22, `node:fs` only, no network, no dependencies) writes the line to `/output/entry.txt`. Before writing, it self-checks the sealed gate: the text must be UTF-8, 1–140 characters, and not only whitespace. If the check fails, it throws instead of writing.

```sh
node main.ts
```

## Files

- `main.ts` — the entry program
- `package.json` — package metadata
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/owner.json` — entry ownership claim
