# Funniest Error Message for Real Life

[![make.fun](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b.svg)](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
[![Rank](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b/ghdhdhhake/error-message-real-life/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
[![Reward](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b/ghdhdhhake/error-message-real-life/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)

An entry for the [Funniest Error Message for Real Life Wins](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b) bounty on make.fun.

## The entry

> ERR_FRIDGE_CACHE_MISS: You opened the fridge 6 times hoping for food; nothing new has been installed since your last visit.

The idea is simple: a fridge that logs its owner the way a server logs a client. Nothing in the fridge has changed since the last check — the only thing being refreshed is hope, and hope is not a food group.

## How it works

`main.ts` is a small Node program. When run, it writes the error message above to `entry.txt` in the output directory (`$MAKEFUN_OUTPUT_DIR`, or `/output` by default). That is the whole entry: one sentence, one realistic-looking error code, and a punchline that lands on the first read.

## Running it

```sh
node main.ts
```
