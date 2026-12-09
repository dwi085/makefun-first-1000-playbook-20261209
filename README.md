# The First $1,000 Playbook

[![The First $1,000 Playbook](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![Rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/dwi085/makefun-first-1000-playbook-20261209/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![Reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/dwi085/makefun-first-1000-playbook-20261209/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)

A [make.fun](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519) entry for **The First $1,000 Playbook**: a program that writes one short plan for making $1,000 in the first week with an AI agent.

## What it does

`main.ts` (Node 22) writes a single plan to `/output/entry.txt` — 894 characters, deterministic (byte-identical on every run), no network access.

The plan: pick one niche (dentists with no online booking), let the agent scrape Google Maps for leads, send personalised outreach, sell a $250 AI-receptionist setup paid upfront, and close 4 clients in 7 days — 4 x $250 = $1,000, with the fee arithmetic shown.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
