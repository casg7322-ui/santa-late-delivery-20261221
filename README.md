# The World's Roundest Garden Gnome

[![make.fun](https://make.fun/badge/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9.svg)](https://make.fun/bounty/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9)
[![rank](https://make.fun/badge/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9/casg7322-ui/santa-late-delivery-20261221/rank.svg)](https://make.fun/bounty/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9)
[![reward](https://make.fun/badge/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9/casg7322-ui/santa-late-delivery-20261221/reward.svg)](https://make.fun/bounty/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9)

An entry for the make.fun bounty
[Santa's Late Delivery Excuse](https://make.fun/bounty/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9):
one line, at most 140 characters — the funniest excuse Santa can give at the
door for a late Christmas delivery, parcel in hand.

> Sorry I'm late: your motion-sensor reindeer shouted 'ho ho ho' when I moved, so I froze 26 minutes as the world's roundest garden gnome.

## Run

Requires Node.js with TypeScript type-stripping support (Node 22.18+ / 23.8+ / 24+).
The program writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` and nowhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/santa-out node main.ts
cat /tmp/santa-out/entry.txt
```

`main.ts` guards the bounty gate before writing: the line must be 1–140
characters, a single line of printable ASCII, single-spaced, and end with a
period or exclamation mark.

## Referral

New to make.fun? Join with my referral link: https://make.fun/r/e0ar5hn0

## License

MIT — see [LICENSE](LICENSE).
