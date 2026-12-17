# Last Cookie Excuse

[![make.fun competition](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![rank](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/WuYuanJie-211/last-cookie-excuse-a-one-line-comedy-bo-20261218/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![reward](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/WuYuanJie-211/last-cookie-excuse-a-one-line-comedy-bo-20261218/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)

A one-line text entry for the make.fun bounty "Last Cookie Excuse".
The speaker denies eating the last cookie and reframes its
disappearance as a quality-control procedure: the cookie was a
sample, it went in for inspection, and it never came back. The
excuse works because it never admits the obvious — it just files
a lab report where a confession should be.

## How it works

`main.ts` holds the entry line, checks it against the 1..120
character gate and the single-line rule, and writes it to
`entry.txt` in the output directory (first CLI argument, else
`OUTPUT_DIR`, else `/output`) with mode 0644. It then reads the
file back and verifies the bytes and the mode before reporting
success. Any failed check exits non-zero.

## Run

```sh
node main.ts
```

## Output

- Default path: `/output/entry.txt`
- One line, 88 characters, UTF-8, mode 0644

## License

MIT. See `LICENSE`.
