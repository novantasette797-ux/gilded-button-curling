# The Gilded Button

[![Contest](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![Rank](https://make.fun/badge/best-curling-game-20261228-2125/novantasette797-ux/gilded-button-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard)
[![Reward](https://make.fun/badge/best-curling-game-20261228-2125/novantasette797-ux/gilded-button-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

Mabel the fox goldsmith throws gold stones. Professor Hoot throws teal.
They meet on the cottage pond to play for a tiny gilded sun.

## How to play

Play four ends with six stones each per end. The side with the hammer throws last.
Aim for the button at the centre of the scoring rings, also called the house.
The side closest to the button scores one point for each stone in the house
closer than the opponent's nearest stone. A tie after four ends goes to an extra end.

Call your shot before throwing.

| Key | Call | Goal |
| --- | --- | --- |
| 1 | Draw | Land in the house. |
| 2 | Guard | Protect the approach to the house. |
| 3 | Takeout | Knock an opposing stone out of play. |
| 4 | Freeze | Come to rest touching an opposing stone. |

Aim with the mouse or arrow keys. Use **A** and **D** to adjust curl.
Hold **Space** or the mouse button to build power, then release to throw.
Hold **S** for sustained sweeping or tap it for short bursts. Press **M** to mute.

## Screenshot states

Set the `__shot` query parameter in the game URL to select a view.

| Query | View |
| --- | --- |
| `?__shot=aim` | Preparing a throw |
| `?__shot=sweep` | Sweeping a moving stone |
| `?__shot=house` | Stones around the button |
| `?__shot=final` | Match result |

## Cottage stories

`game/story.js` defines `window.ButtonStory`. Its collections cover the cottage's
history, the spectators along the bank, a story beat for each end and trophy lines
for both champions.
