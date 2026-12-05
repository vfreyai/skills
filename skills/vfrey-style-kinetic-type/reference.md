# Kinetic type: reference

Read before you write scenes. Positions are for the 1080 by 1920 stage. Code is in `helpers.md` and `starter.html`.

## Stock moves
1. Stack: 3 to 5 words fitted to 900 px wide, heights 330 / 420 / 400 px, y centres 330, 760, 1180 (and 1600 for the tag).
2. Wall: five identical rows 940 x 268 px at y = 245 + 300 i, alternating in from the sides; one row in the accent.
3. Rotated word: `rot -90`, width 1760, `sy` 1.5, three copies at x 300 / 590 / 870 (ink fill, bone outline, ink outline).
4. Outline echo: 2 to 4 hollow copies above and below a solid centre row.
5. Numeral or glyph as a shape: `2000`, `?`, `%` at 940 wide and 500 to 760 tall, marble fill, band under it.
6. Spiral: a repeated phrase on an SVG `<textPath>`, 82 px italic red, rotating 240 degrees.
7. Tunnel: words at `z = -600 k`, the camera flies through.
8. Split screen: two colour blocks (top red, bottom bone), one word on each.

## Shape details
- Outline copies step by one row (about 265 to 300 px).
- Plates: 8 to 14 px rules or 130 to 370 px bands, padding 20 to 40 px behind a line. Red ring behind a giant glyph: `border-radius:50%` border 3 to 4 px, scaling out. Echo opacity .25 to .8.
- Tunnel perspective 1000 px, origin 50% 46%.

## Named shot types

```
STACK            WALL            NUMERAL          ROTATED ECHO     TAG+PLATE
+----------+     +----------+    +----------+     +----------+     +----------+
|WE  [tag] |     |REALITY   |    | 01 TAG   |     | |  |  |  |     | SMALL    |
|SUFFER    |     |REALITY   |    | ======== |     | |  |  |  |     |          |
|MORE      |     |REALITY*  |    |  2000    |     | s  s  s  |     |[PLATE   ]|
|OFTEN     |     |REALITY   |    |  (marble)|     | |  |  |  |     | MORE     |
| small    |     |REALITY   |    |[ BAND   ]|     | |  |  |  |     |SMALL TAG |
+----------+     +----------+    +----------+     +----------+     +----------+
```

Add a spiral/tunnel shot for fast speech or a "falling into it" idea. Tunnel camera: `#world` z moves to `600 k` at each word's start (`none` under 0.45 s, `sine.inOut` longer).

## Motion numbers (defaults are in the `helpers.md` functions)
- Slam: scale 1.9 to 2.6 to 1, 260 to 350 ms `expo.out`, with `shake` of the whole shot (`y: 14 to 24`, 320 ms `elastic.out(1,.5)`). Slide in `power4.out` 340 to 400 ms. `rise` 300 to 550 ms. Small tag: fade up 40 px, 250 ms `power3.out`.
- Emphasis: marble drift over the word's life (`ease: none`); skewX -8 over the shot (`sine.inOut`); rows drift +-26 px against each other.
- Exits: whip up `y: "-=2300"` 300 ms `power3.in`, stagger .02 to .04; or a colour flood 260 to 300 ms `power3.inOut`, or a growing `circle(0% at 50% 42%)` to `circle(150%)`.

## Shot plan template (32 to 40 s, 6 to 9 shots)

| Time | Beat | Shot type | Ground | Moves |
| --- | --- | --- | --- | --- |
| 0 to 6 s | Hook: the claim in 4 words | STACK | ink | slam each word, tag fades up, whip up + red flood |
| 6 s to 11 s | Who or where it comes from | ROTATED ECHO then WALL | red then bone | three echoes, wall rows alternate |
| 11 to 17 s | The turn: a number or date | NUMERAL | bone | marble numeral slams, band grows, italic echo |
| 17 to 24 s | Three parts of the idea | TAG+PLATE x3 | ink, red, bone | `01 / 02 / 03` counters, outline rows, floods |
| 24 to 30 s | Question or spiral for the problem | SPIRAL or TUNNEL | ink | spiral collapses to a glyph |
| 30 to 36 s | Payoff in 2 to 4 words | STACK | red or bone | big slam, longest hold, source tag |
| last 2 s | Hold | any | last ground | push only |
