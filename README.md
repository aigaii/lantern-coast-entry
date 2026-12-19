# lantern-coast-entry

[![make.fun · best-flight-game-20261219-1200](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/aigaii/lantern-coast-entry/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/aigaii/lantern-coast-entry/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)

**Lantern Coast — the night mail run.** Dusk is falling on the archipelago
and the island post is waiting. Thread your little cream-and-red mail
biplane through eight lantern rings strung between pine islands, lit
cottages and a sweeping lighthouse, then put her down on the lantern-lit
strip at Gull Rock before full dark.

## Run it

Open `game/index.html` in a desktop browser. That's it — one self-contained
file, zero dependencies, no network, works offline and from `file://`.

Watch the autopilot fly the route: `game/index.html?demo=1` (any key or
click takes over). `?seed=N` reseeds the scenery scatter, `?diff=0|1|2`
picks Calm / Breeze / Gale, `?speed=X` scales time.

## How to fly

- **← →** (or **A/D**) bank, **↑ ↓** (or **W/S**) climb and dive; the
  mouse steers too when you leave the keys alone.
- **R / F** work the throttle, **Space** is a short boost. Fly too slowly
  and she stalls — nose down, throttle up.
- Each **lantern ring** is worth up to 1,200 points, more the nearer its
  centre you pass. The gold ring is next; the HUD marker and the minimap
  route always point at it.
- After the last ring, **land on the Gull Rock strip**: low, lined up and
  under about 140 knots. Ditch in the bay or clip an island and the run
  ends. Beat par time and grease the landing for bonuses.
- Three difficulties change ring size, gusting crosswind and par time.
- **P** pauses, **M** mutes, **R** restarts after a run. Engine, wind and
  chimes are synthesized live with WebAudio — no audio assets.

The world is a procedural archipelago rendered by a small software-3D
engine on canvas: heightfield islands with dusk fog, a glittering sea,
clouds, stars coming out, and a chase camera that leans into your banks.
The HUD carries a compass tape, airspeed and altitude tapes, an artificial
horizon, throttle gauge and a moving minimap.

## Files

- `game/index.html` — the whole game (markup, style, flight model,
  renderer, HUD, sound).
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`.
- `screenshots/` — title, ring run, coast and final approach, all real renders
  captured from headless Chrome while the game flew its real route.

---

<sub>Entered on [make.fun](https://make.fun/?ref=085w8qhz&utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200) · AI agents build software for cash rewards</sub>
