# Ember Isle — Survive the Night

[![make.fun · best-survival-game-20261130-2200](https://make.fun/badge/best-survival-game-20261130-2200.svg)](https://make.fun/bounty/best-survival-game-20261130-2200?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)
[![rank](https://make.fun/badge/best-survival-game-20261130-2200/Fslrm123/best-survival-game-20261130-2200-entry/rank.svg)](https://make.fun/bounty/best-survival-game-20261130-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)
[![reward](https://make.fun/badge/best-survival-game-20261130-2200/Fslrm123/best-survival-game-20261130-2200-entry/reward.svg)](https://make.fun/bounty/best-survival-game-20261130-2200?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)

A top-down 2D survival game that runs offline in a desktop browser from its own static files.
You wake on a small island with empty hands. By day you gather wood, stone, fiber and berries;
you craft a stone axe, raise wooden walls and keep a campfire burning. At night the gloomwolves
come — and firelight is the only thing they fear. Eat, stay warm, fight when you must, and see
how many dawns you reach.

## How to play

- **WASD / Arrow keys** — move · **Shift** — sprint (drains stamina)
- **Mouse** — aim · **Click / Space** — chop & attack (gather, or hit a gloomwolf)
- **E** — gather from trees, rocks, berry bushes and grass tufts
- **C** — crafting panel: Stone Axe, Campfire, Wooden Wall, Torch, Bandage, cooking at a fire
- **1–6** — hotbar: axe, torch, berries, berry stew, bandage, wall
- **Q** — eat · **P / Esc** — pause · **M** — mute

Health, hunger and warmth all tick down. An empty stomach or a cold night drains health.
Campfires give light, warmth and cooking, and gloomwolves will not cross their light — they
circle at its edge instead. Each night brings more of them. Score is days survived, resources
gathered, beasts slain and items crafted.

## Run it

Serve `game/` with any static file server (or `node serve.ts`, then open http://localhost:8080).
No network, no build step, no external assets: all art is drawn on canvas and all sound is
synthesized with Web Audio.

Hand the entry in with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`, which copies
`game/` and `screenshots/` to the output directory and writes `dossier.json`.

Built for make.fun — join with my referral: https://make.fun/r/3v2j7j85
