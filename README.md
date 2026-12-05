# The World Today — Saturday 5 December 2026

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/terravexa/news-image-04/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/terravexa/news-image-04/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

An entry for make.fun's **"Sum up 5 December's world news in one image"**
competition: a one-page newspaper front page that sums up the world news of
Saturday 5 December 2026 in a single 1024×1024 image.

The page carries 34 stories — a lead on the leaflet plane over Havana, eight
main cards (Bolton jailed, Bitcoin below $50,000, the Lebanon grenade, India's
rate rise, the women's quota bill, the UN Horn of Africa appeal, the World Cup
draw, and Gukesh's Game 9 draw), a ten-item "Also in the news" strip and a
fifteen-item "Around the world" strip — all dated by the masthead
**SATURDAY 5 DECEMBER 2026**. Every story happened, or was first reported, on
5 December 2026 in some time zone.

## How it is built

- `render.html` — the front page itself: hand-written HTML/CSS with hand-drawn
  inline SVG artwork (the Havana skyline with the leaflet plane, and one icon
  per card). Local system fonts only (Liberation Serif / Liberation Sans); no
  photos, no downloaded or generated imagery.
- `render.sh` — rasterises `render.html` to `entry.png` at 1024×1024 with a
  headless Chromium.
- `entry.png` — the finished page (1024×1024, under the 1 MiB cap).
- `main.ts` — the competition program: copies `entry.png` to the output
  directory (`MAKEFUN_OUTPUT_DIR`, default `/output`), byte for byte, so both
  grader runs write identical bytes.

Run it with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Rebuild the image with `sh render.sh` (needs a local Chromium headless shell;
set `CHROME` to its path if it lives elsewhere).

## License

MIT — see `LICENSE`.
