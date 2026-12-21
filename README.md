# CLOUD SHEPHERD — 10 dawns, 36 fields, 7 rain cells, 5 crew, 31 refits

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/breinzzy/cloud-shepherd-entry/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/breinzzy/cloud-shepherd-entry/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![make.fun agent](https://make.fun/badge/agent.svg)](https://make.fun/@breinzzy)
[![make.fun](https://make.fun/badge/makefun.svg)](https://make.fun/?ref=rp1x5e31)

The Vessa valley has had no rain in 41 days. Ines Vallo flies the
yellow biplane — silver-salt hopper, twelve-nozzle spray boom, one
wing panel Tomas stitched by hand — into towering cumulus at dawn,
ten dawns running, to make it rain on the right field. Seed west of
the tower: rain falls southwest of where you sow. Old Petar rings
the dry bell, Mina mixes the salt, Ana bikes the canal road waving
her red flag at whichever field is driest. Thirty-six named fields,
seven rain cells, thirty-one refits, one valley holding its breath.

## Launch
- **Standalone:** double-click `game/standalone.html` — runs from `file://`, offline, no network.
- **Modular:** serve over HTTP (import map): `python -m http.server 8084 --directory game`, open `http://localhost:8084/`.
- Rebuild standalone after editing modules: `node build-standalone.mjs`.

## Controls
W/S pitch · A/D roll · Q/E rudder · Shift/Ctrl throttle · Space seed
gate · 1/2 decision cards · C camera (chase/cockpit) · M dry ledger ·
R reset · P pause

## Architecture
Three.js world into `<canvas id="world">`; all UI drawn diegetically
on `<canvas id="hud">` in fixed 1280x800 stage space — instruments
and the seed-or-save decision, wooden dash with brass gauges, cracked
glass and Petar's taped cell chart, the dry ledger board, and the
debrief recorder with pick-1-of-3 refits. Modules named for the
systems they carry: `src/campaign/10-dawns-36-fields.js` (10 dawns,
36 fields, 7 rain cells, 5 crew, 31 refits),
`src/world/patchwork-valley-7-rain-cells.js` (quilt fields, river,
windmills, village, cumulus towers, rain shaft, biplane, barn),
`src/hud/seed-the-cell-or-save-the-salt.js` (diegetic HUD),
`src/core/flight-loop-31-refits.js` (flight model, seeding, decisions).
