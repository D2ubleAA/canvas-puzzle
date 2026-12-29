# Canvas Puzzle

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

Click the picture to shuffle its four tiles. Drag a tile over another and release when the target turns green. Solve the board to unlock the next image.

## How a swap works

Each tile keeps two pairs of coordinates. `sx` and `sy` point to a crop of the original image. `xPos` and `yPos` tell Canvas where to draw it.

When you release the mouse, [`pieceDropped()`](puzzle.html#L215-L229) swaps the two tiles’ display positions. The game [redraws the board](puzzle.html#L230-L246) with `drawImage()` and checks whether every tile is back at its source coordinates.
