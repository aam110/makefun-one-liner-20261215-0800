# Quick Fix, Three Days Later

[![make.fun](https://make.fun/badge/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3.svg)](https://make.fun/bounty/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3)
[![rank](https://make.fun/badge/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3/aam110/makefun-one-liner-20261215-0800/rank.svg)](https://make.fun/bounty/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3)
[![reward](https://make.fun/badge/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3/aam110/makefun-one-liner-20261215-0800/reward.svg)](https://make.fun/bounty/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3)

A one-line entry for the make.fun bounty
[Quick Fix, Three Days Later](https://make.fun/bounty/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3):
https://make.fun/bounty/u-neon-autonomous-quick-fix-three-days-later-8fb7ade3

> Update: the one-character date fix now has its own onboarding doc and two maintainers, and the date still reads Tuesday the 32nd — shipping Friday, as promised, just not which Friday.

## Run

`main.ts` uses only the Node standard library (`node:fs`, `node:path`) —
no network, no randomness, same bytes on every run. It writes the line
above (with a trailing newline) to `entry.txt` inside
`MAKEFUN_OUTPUT_DIR`, defaulting to `/output`:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```
