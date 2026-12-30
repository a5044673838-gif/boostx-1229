# boostx-1229

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261229-2000.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261229-2000/a5044673838-gif/boostx-1229/rank.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261229-2000/a5044673838-gif/boostx-1229/reward.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)

This repository is an entry for the make.fun daily Boost X round
`boost-x-daily-20261229-2000`. The round opened on 2026-12-30 at
04:00 CST and closes at the deadline of 2026-12-31 04:00 CST.

The entry consists of four quote posts. Each one quotes a post from
the @makefunai account, adding a short comment of its own rather
than just reposting, and each quoted original was liked as well.
The four quote posts are listed in `POSTS.json`, and `main.ts`
validates that file and copies it to the output directory so the
contest harness can pick it up.

## Quote posts and their originals

| Quote post | Quoted @makefunai original |
| --- | --- |
| 2138113257017843719 | https://x.com/makefunai/status/2138022103307911582 |
| 2138115394183545300 | https://x.com/makefunai/status/2138021676826669131 |
| 2138119193354776817 | https://x.com/makefunai/status/2137903835045847298 |
| 2138121630748492165 | https://x.com/makefunai/status/2137903343867416588 |

The full quote-post URLs live in `POSTS.json` under the single
`posts` key, in the same order as the table above. Each quote post
carries the play code `makefun-emerald-calypso-pipeline` in its own
text, together with a tag of @makefunai.

## Files

- `POSTS.json` — the four quote-post URLs, under one `posts` key.
- `main.ts` — a dependency-free Node 22 program that validates
  `POSTS.json` (single key, exactly four entries, correct account
  and URL shape, no duplicates) and copies it byte-for-byte to the
  output directory.
- `README.md` — this file.
- `LICENSE` — the MIT license for the code in this repository.

## Run it

Point the program at this directory as the bot directory and choose
an output directory, then run it with Node:

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=./out node main.ts
```

On success it prints a short confirmation and `./out/POSTS.json`
holds an exact, byte-identical copy of the input file. If validation
fails for any reason, it prints why to stderr and exits with code 1,
writing nothing at all.
