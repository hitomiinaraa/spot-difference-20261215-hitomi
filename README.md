# Second Glance

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/hitomiinaraa/spot-difference-20261215-hitomi/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/hitomiinaraa/spot-difference-20261215-hitomi/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A spot-the-difference gallery for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

Five framed pictures hang in pairs on a gallery wall. Each pair looks
identical at first glance, but the right-hand picture was painted slightly
later: a cat has wandered off, a sign has been rewritten, the moon has
filled out, a lantern has gone missing. Ring every change before the par
time runs out.

## The five pictures

1. **Harbour at Dawn** - 8 differences among fishing boats, gulls, a
   lighthouse and one very patient pier cat.
2. **The Glasshouse** - 8 differences among ferns, orchids, a fountain
   and a sleeping cat.
3. **Night Market** - 9 differences among lanterns, noodle steam,
   balloons and neon puddles.
4. **Mountain Cabin** - 9 differences by firelight: a snowman, a clock,
   a rug rewoven while you were not looking.
5. **Observatory Library** - 10 differences among star charts, a brass
   telescope, candles and one watchful owl.

Every scene is painted in code on a canvas - gradients, layered shapes and
seeded detail scatter, with no image files at all. Both panels come from the
same scene painter, so the pair is truly near-identical and only the listed
changes differ: things missing, things added, colours swapped, counts
changed, patterns rewoven, signs rewritten, objects moved, reflections lost.

## How to play

- Click or tap **either** picture where something changed. A correct mark
  rings the spot on both panels with a numbered green marker, plays a chime
  and updates the big counter: "Found 3 of 8 - 5 remain".
- A wrong mark flashes a red cross, adds 5 seconds to your clock, costs
  40 points and ends your streak.
- Finds in a row build a streak multiplier, worth up to +250 a find.
- You carry **3 hints** per picture. A hint rings one unfound difference in
  pulsing amber, at a cost of 75 points.
- Hovering raises a **brass magnifier lens** that zooms the picture beneath
  it, found rings and all.
- Beat the par time, keep the hunt clean and save your hints to earn
  three stars, then move on to the next frame. Finish all five for the
  gallery summary.

## Controls

| Input | Action |
| --- | --- |
| Mouse / touch | Mark a difference on either picture |
| Mouse hover | Raise the magnifier lens |
| Arrow keys / WASD | Move the keyboard ring (Shift for bigger steps) |
| Enter / Space | Mark at the keyboard ring |
| Tab | Swap the keyboard ring to the other picture |
| H | Use a hint |
| P | Pause or resume |
| R | Restart the picture |
| M | Mute or unmute |
| ? | Help card |
| Esc | Close a card, or pause |

All sound is synthesised with WebAudio - found chimes that climb with your
streak, a wrong-mark buzz, hint shimmer, level fanfares and a soft gallery
ambience pad. There are no audio files, no fonts to fetch and no network
requests of any kind.

## Run it

The game is plain static files under `game/` with no build step:

```sh
node serve.ts
# then open http://localhost:8080
```

Any static file server pointed at `game/` works just as well.

## Hand it in

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with the
vendored make.fun library, under the bounty's caps:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The four screenshots in `screenshots/` are real renders of the game taken
mid-hunt through its deterministic `?shot=` modes (see `shots.json`):
`cover`, `greenhouse`, `market` and `observatory`, each showing found
markers, several differences still hiding, and the remaining counter.

## Layout

- `game/index.html` and `game/style.css` - the page shell.
- `game/src/levels.js` - the five pictures and where they change.
- `game/src/art.js` - painterly canvas helpers shared by every scene.
- `game/src/paint-outdoor.js` - the harbour and night market painters.
- `game/src/paint-indoor.js` - the glasshouse, cabin and observatory painters.
- `game/src/state.js` - rules, scoring, streaks, hints and stars.
- `game/src/render.js` - gallery wall, frames, HUD counter, markers, lens.
- `game/src/audio.js` - synthesised sound and ambience.
- `game/src/main.js` - input, frame loop and screenshot presets.

## License

MIT - see `LICENSE`.
