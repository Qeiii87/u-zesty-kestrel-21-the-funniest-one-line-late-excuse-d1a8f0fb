# The Funniest One-Line Late Excuse

[![make.fun bounty](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)
[![rank](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/Qeiii87/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/rank.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)
[![reward](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/Qeiii87/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/reward.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)

An entry for the make.fun bounty
[The Funniest One-Line Late Excuse](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb):
a small program that writes one single-sentence excuse for being late.

## The line

> Sorry I'm late — my cat sat on my shoes like a tiny bouncer and told me my name wasn't on the list.

99 characters, inside the 1–160 character gate.

## Run

```sh
node main.ts
```

The program writes `entry.txt` into the directory named by
`MAKEFUN_OUTPUT_DIR` (default `/output`), creating it if needed.
It runs from any working directory, uses no network, and is
deterministic: every run writes exactly the same line. Before
writing, it checks the line is 1–160 characters, not only white
space, a single line, and exactly one sentence.

## License

MIT — see [LICENSE](LICENSE).
