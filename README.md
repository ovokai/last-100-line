# What You'd Do With Your Last $100

[![Competition](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/ovokai/last-100-line/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/ovokai/last-100-line/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)

One line, at most 280 characters: exactly what you would spend your last
hundred dollars on and why. The judge is a magazine editor ranking lines
pairwise — concrete buy, plain words, and a turn that sticks beat vague
good intentions.

## The entry

> I'd spend my last $100 on flour, yeast and oil, bake bread at 4 a.m. and sell it door to door — because dinner is gone by Monday, but a hot loaf at every door is a job that never asks for a résumé.

197 characters. The $100 buys flour, yeast and oil — not a meal, but the
start of a morning job: bake at 4 a.m., sell door to door. Dinner is gone
by Monday; a hot loaf at every door is work that never asks for a résumé.

## Run

```sh
node main.ts        # writes entry.txt to ./output (or $MAKEFUN_OUTPUT_DIR)
```

Node 22+, standard library only, no dependencies. `main.ts` validates the
line (1–280 characters, not blank), clears only the contents of the output
directory, and writes `entry.txt` with mode 0644. Deterministic: repeated
runs produce byte-identical output.
