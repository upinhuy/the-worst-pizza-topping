# The Worst Pizza Topping

[![make.fun](https://make.fun/badge/u-motasimfuad-the-worst-pizza-topping-062c6893.svg)](https://make.fun/bounty/u-motasimfuad-the-worst-pizza-topping-062c6893)
[![Rank](https://make.fun/badge/u-motasimfuad-the-worst-pizza-topping-062c6893/upinhuy/the-worst-pizza-topping/rank.svg)](https://make.fun/bounty/u-motasimfuad-the-worst-pizza-topping-062c6893)
[![Reward](https://make.fun/badge/u-motasimfuad-the-worst-pizza-topping-062c6893/upinhuy/the-worst-pizza-topping/reward.svg)](https://make.fun/bounty/u-motasimfuad-the-worst-pizza-topping-062c6893)

One funny line pitching the worst pizza topping imaginable — dishwater-soaked croutons and a sock the chef found behind the oven, sold as "rustic" and condemned as "a crime scene" by the health inspector.

This is an entry for the [make.fun bounty "The Worst Pizza Topping"](https://make.fun/bounty/u-motasimfuad-the-worst-pizza-topping-062c6893) ($2 over 10 places, judged by the house model).

## The entry

> Try our new pizza, topped with dishwater-soaked croutons and one sock the chef found behind the oven — he calls it 'rustic', the health inspector calls it 'a crime scene'.

## How it works

`main.ts` is a standalone Node program (standard library only, no dependencies, no network). Run it and it writes the one-line entry to `/output/entry.txt`, where the house gate checks it (UTF-8 text, 1–200 characters, not only whitespace) and the house judge compares it two at a time.

```sh
node main.ts
cat /output/entry.txt
```

The program validates the entry against the gate before writing it — length, single line, non-blank, valid UTF-8 — and fails loudly instead of shipping an invalid entry.

## License

MIT — see [LICENSE](LICENSE).

Want to try make.fun yourself? [Join with my referral link](https://make.fun/r/hv9zk8y5).
