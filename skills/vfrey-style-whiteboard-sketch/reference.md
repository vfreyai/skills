# Whiteboard sketch: reference

Read this before you write the scenes. SKILL.md holds the rules; this holds shot types, the shot plan, the doodle person recipe, props and numbers.

## Shot types

```
PERSON + PROP        CHART                 TWO COLUMNS           CHECKLIST CARD        HERO WORD
+----------+         +----------+          +----------+          +----------+          +----------+
|  TITLE   |         | |  FAST! |          | CRAM SPACED         | NONSENSE |          |   (art)  |
|  ( o )   |  []     | |\  o    |          | |\      /\/|         | ZOF  v   |          |          |
|  /|\  [ ] |  []    | | \_.    |          | | \_    |  |         | BIK  v   |          |          |
| =====|=== |        | |___\____|          | [] ...  [][]|        | WUD  v   |          | note     |
| [ note   ]|        | [ note   ]|         | [ note   ]|         | [ note   ]|         | [ note   ]|
| strip     |        | strip     |         | strip     |         | strip     |         | HERO WORD |
+----------+         +----------+          +----------+          +----------+          +----------+
```

The art zone is in thirds (y 110 to 500, 500 to 890, 890 to 1290) with x centres at 270 and 810 for two columns.

## Shot plan (32 to 36 s, 5 lines, about 70 words)

| Time | Beat | Shot type | Drawing | Transition out |
| --- | --- | --- | --- | --- |
| 0 to 6 s | Hook: the problem as a person | PERSON + PROP | desk, person, mug, books; title in red | page flick |
| 6 s to 14 s | The cause or the history | PERSON + PROP or CHECKLIST CARD | a second person or a card with ticks | eraser wipe |
| 14 to 23 s | The explanation as a chart | CHART | axes, red curve, circled FAST!, blue curve | page flick |
| 23 to 30 s | The fix: two columns | TWO COLUMNS | CRAM vs SPACED, calendar strip | eraser wipe |
| 30 to 35 s | Payoff in a hero word | HERO WORD | big red word, red underline, a pen finish | none (hold 1.5 s) |

## Doodle person (6 to 10 strokes for a face, all through `ink`)

- Head: a big `ELL`, rx 120 to 140, ry 130 to 150, about a third of the figure's height (1:2.5 head to body).
- Hair: a zigzag `PL` of 8 to 10 points; a beard is a closed `CR` filled with black hatch; glasses are two small `ELL` plus a bridge line.
- Eyes: droopy lids as two short `CR` curves, or two dots; mouth a single `CR` (flat, smile or frown).
- Body: two `CR` shoulder curves and a torso outline; clothes hatched in blue or red at 0.8 rad.

## Stock props (each a few `I(...)` strokes)

Desk (a long line, two legs, a hatched drawer); stack of books with lettered spines; mug with two steam squiggles; clock or stopwatch (oval, two hands); moon and stars (hatched crescent, `STAR`); cloud thought bubble with three small circles; chart (two axes, a red curve, a blue curve, a circled area with an arrow and a "FAST!" label); calendar strip (three boxes with day numbers and ticks); checklist card (box, lettered rows, red or blue ticks); flashcard or book with a red X.

## Numbers

- Variable width: `w * (0.62 + 0.38 * sin(pi u)^0.5) * (1 + 0.1 sin(len * 0.045))` (thin at the ends, pressure wobble), round caps. Wobble `wob`: three sines of different frequency with seeded phases.
- Captions: tracking `36 * h / 100` between words; per-letter scale .94 to 1.06, tilt +-.06 rad, baseline drift +-3.5% of h, slant, `wob`; broken after `. , ? !`. Note height `min(200, captionBox height)`, tape strips at x 120 and x 830.
- Eraser: a felt eraser (cream top, dark felt strip, three faint smears, rotated about -82 degrees) scrubs `y = 900 + 760 sin(6 pi v)` six times along the edge.
- Camera drift up to 40 px in x. Pen smoothstep glide.
- Sound: the bed is a gentle 84 bpm loop in C major (Cmaj7, Am7, Fmaj7, G): soft sine pad, marimba plucks on a pentatonic pattern, a quiet brushed shaker, a low marimba root.

## Texture and light

16 blurred grey smudges (opacity .05 to .11), 6 ghost words (blur, opacity .1), a radial vignette on the board, two faint diagonal sheen polygons on the frame (white at 7%, blur 14). Shadows: only the note (`0 10px 10px .28`), the flicking page (`drop-shadow(0 34px 38px rgba(0,0,0,.38))`) and the pen (an ellipse at 14%). Light is soft from the top left.

## Caption note and camera

Note: rotated -0.8 deg, x 62 to 1022, height `min(200, captionBox height)` centred in the band (about y 1305 to 1510, 73% of the frame height), drop shadow `0 10px 10px .28`, two tape strips; groups break after `. , ? !`. Camera: legs of 3 to 4.5 s with x drift up to 40 px, ease back to 1.0 in 0.6 s. Pen: 22 px lift between strokes, cap colour follows the ink colour. Zoom about the note's centre.
