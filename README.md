# Kopi Kartu — Warung Card Duel

[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/danipersonallll/ramdan-kopi-kartu/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/danipersonallll/ramdan-kopi-kartu/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

A deck-building card duel at an Indonesian coffee stall. Serve three
difficult regulars before their patience runs out: Pak Haji at dawn, a
night-shift nurse at midnight, and finally the Inspector, clipboard and all.

![Kopi Kartu mid-duel](screenshots/1-cover.jpg)

## How to play

- Each turn you draw 5 cards and get 3 energy (enamel-mug pips).
- **Serve** cards empty the rival's patience bar; **Guard** cards build
  Apron block; **Tricks** draw cards and bend the rules; **Rituals** raise
  your Caffeine so every Serve hits harder.
- The rival's next move is always on the ticket — plan around it.
  Statuses stack: **Scalded** burns patience every turn, **Chilled**
  weakens the next hit.
- Playing several Serves in one turn builds a combo multiplier on score.
- Win a round and draft 1 of 3 new cards (18 in the pool, from Kopi
  Tubruk to a coal-dropped Kopi Joss), or rest and heal.
- Keys `1`–`7` play cards, `Space` ends the turn. Sound is synthesized
  live with WebAudio; no assets, no network.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

Plain static files, no build step: `game/index.html`, `game/style.css`,
and ES modules under `game/src/` (`cards.js` the pool and rivals,
`art.js` every portrait and card icon as SVG, `audio.js` the synth,
`game.js` the engine). Deep links stage exact moments for screenshots,
e.g. `game/index.html?shot=cover&seed=7` (see `shots.json`).

MIT licensed.
