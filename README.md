# Canvas Puzzle

[![Version](https://img.shields.io/github/v/release/D2ubleAA/canvas-puzzle.svg?label=version&color=2563eb)](https://github.com/D2ubleAA/canvas-puzzle/releases/latest)
[![GitHub release downloads](https://img.shields.io/github/downloads/D2ubleAA/canvas-puzzle/total.svg?label=downloads&color=0f766e)](https://github.com/D2ubleAA/canvas-puzzle/releases)
[![Tests](https://img.shields.io/github/actions/workflow/status/D2ubleAA/canvas-puzzle/test.yml?branch=master&label=tests)](https://github.com/D2ubleAA/canvas-puzzle/actions/workflows/test.yml)
[![ISC license](https://img.shields.io/github/license/D2ubleAA/canvas-puzzle.svg?label=license&color=6554c0)](https://github.com/D2ubleAA/canvas-puzzle/blob/master/LICENSE)

Drag, swap, and piece together three scrambled images. A browser puzzle powered by HTML Canvas and vanilla JavaScript, with all game logic in a single file.

<p align="center">
  <a href="https://d2ubleaa.github.io/canvas-puzzle/"><img src="./.github/play-now.svg" width="168" height="48" alt="Play Now"></a>
</p>

**Can you rebuild the number 1 in two swaps?**

| Shuffled | One swap left | Solved |
| :---: | :---: | :---: |
| <img src="./shuffled.png" width="200" alt="The upper left tile is in place. The other three are scrambled."> | <img src="./one-swap.png" width="200" alt="The top half of the 1 is complete. The bottom tiles are reversed."> | <img src="./solved.png" width="200" alt="All four tiles form the number 1."> |

## Play

To play locally, download the repository and open [`puzzle.html`](puzzle.html) in your browser. Keep the [`images/`](images/) folder beside it. No build step required.

Click or tap the picture to shuffle its four tiles. Drag a tile over another and release when the target turns green. Solve all three puzzles, then select **Play again** on the final image to restart.

To play with a keyboard, press **Tab** to focus the puzzle. **Enter** or **Space** shuffles or restarts. Use the **arrow keys** to move the highlighted position, press **Enter** or **Space** to pick up a tile, then move and press again to swap. **Escape** cancels a selection. The status announces the level, tile number and position. The goal is to put tiles 1 to 4 in reading order.

The board fits within 350 × 350 pixels and shrinks to fit smaller screens. Each image is scaled once when it loads. The original JPEGs stay unchanged.

## Browser checks

Run `npm ci --ignore-scripts`, `npx playwright install chromium firefox webkit` and `npm test`. The same suite runs on GitHub Actions. It solves all three levels and restarts the game with each input method in Chromium, Firefox and WebKit at widths of 320 and 1024 pixels.

## How a swap works

Each tile keeps two pairs of coordinates. `sx` and `sy` point to a crop of the scaled image. `xPos` and `yPos` tell Canvas where to draw it.

After a drop or a keyboard swap, [`finishMove()`](puzzle.html) exchanges the display positions. The game redraws the board with `drawImage()` and checks whether every tile is back at its source coordinates.

## License

[ISC](LICENSE) for the original code. Third-party assets retain their respective rights.
