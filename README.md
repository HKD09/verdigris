# Verdigris

A first-person stealth game in a Victorian glasshouse at night, during a power cut. Reach the generator house at the far end while three clockwork gardener robots patrol the paths. Every model, texture and sound is made in code; nothing is downloaded.

## Play

Double-click **Verdigris.html**. It is one self-contained file and runs offline in Chrome or Safari. Headphones help: you can hear where the robots are by their ticking.

| Key | Does |
|---|---|
| W A S D | move |
| Mouse | look |
| F or click | torch on / off |
| Shift | run (loud, and it tires you) |
| C | crouch (quiet, and hides you behind the low fern beds) |
| E | use: take the key, open valves, unlock, crank, throw the switch |
| Esc | pause |
| M | mute |
| R | play again, after the lights come on |

## How it works

- **Light gives you away.** With the torch on, the robots see you from far off. With it off, your eyes adjust after a moment and they have to be close.
- **The eye at the bottom of the screen** opens as a robot notices you; the arcs around the centre show where it is.
- **Red valve wheels** on the walls vent steam: it hides you and draws nearby robots to the noise.
- The key hangs at the potting bench by the candle, east of the lily pond. The generator house is a safe room: the robots do not go in.
- Getting caught sends you back to the last checkpoint (the entrance, then the key, then the generator house).

## Files

- `Verdigris.html`: the game, packed into one file with three.js inside it. `index.html` is the same file, so a web link to this folder opens the game.
- `src/index.html`: the game as readable source; it loads three.js from the internet.
- `build.mjs`: repacks the source into the two files above. Run `node build.mjs <folder>` where the folder holds `node_modules` with `three@0.170.0` and `esbuild` (`npm i three@0.170.0 esbuild` in any scratch folder).
