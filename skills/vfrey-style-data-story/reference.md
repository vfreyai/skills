# Data story: recipes

Read before you write scenes. Rules, palette, typography and checklist are in `SKILL.md`; code is in `helpers.md` and `datadesk.js`.

## Dot-matrix world and dots

- Land dots `r0 = R * 1.7 deg * 0.36`, scaled `0.4 + 0.6 * depth`; lit land inside a circle uses 7 colour buckets from grey to tint with a 150 km soft edge.
- Recipe: hand-simplified `[lon, lat]` polygons (about 45 shapes), `DD.geoDots(shapes, holes, 1.7)` gives rows every 1.7 degrees with `round(360 cos(lat) / 1.7)` dots per row; orthographic projection `x = cos(lat) sin(lon - lon0)`; visible when depth > 0.
- Unit dots: 80 dots with `cat` (0 = counted, 1 = rest). Bar of dots: `DD.gridPos(i, 103, y0, 4, 46)`.
- Tag padding 5 x 14 px.

Stock objects: dot globe, accent circle (geodesic ring), radius line with end dot, leader line with anchor dot, unit-dot bar, unit-dot rows (one per category), dashed ghost circle (a previous value), progress rail, scoreboard cell, legend line.

## Shot types

GLOBE + CIRCLE (rail, headline, globe with accent circle); ZOOM + LEADER (push-in, circle, leader and tag); DOTS ON MAP (unit dots on land, legend); BAR OF DOTS (label and value above a 4 x 20 grid); ROWS (one dot row per category). Each with the caption plate and the three-cell scoreboard below.

## Motion

- Durations: spin 1.2 to 2 s; push-in 1.5 s (R 430 to 640, cy +6, `power3.inOut`); shrink to corner 1.7 s (R to 160); circle grow 1.6 s; label fade 0.3 s; leader draw 0.5 to 0.7 s; counter 1.2 to 1.3 s.
- Regroup recipe: `f = eio(clamp((F - delay * 0.5) / 0.5))` and a sideways bulge `min(150, len * 0.2) * sin(pi f)`, alternating sign by index.

## Sound bed

A quiet noise tick on the beat; filtered-noise whooshes at each camera move or morph, a low blip when the main shape completes, tick bursts under a counting number. Peak-normalise to 0.9, fade in 0.4 s and out 2 s, about -14 LUFS.

## Shot plan template (32 to 38 s)

| Time | Chapter | Shot type | Camera and build | Scoreboard |
| --- | --- | --- | --- | --- |
| 0 to 5 s | Hook: the whole picture | GLOBE + CIRCLE | globe spins in, tint circle grows, hero tag | dashes |
| 5 to 14 s | The count | ZOOM + LEADER | push-in R 430 to 640, leader and tag, counters start | first value |
| 14 to 22 s | Who is inside | DOTS ON MAP | unit dots pour, legend on | second value |
| 22 to 30 s | The comparison | BAR OF DOTS then ROWS | dots regroup, globe shrinks to the corner | share fills |
| 30 to 36 s | The catch or payoff | GLOBE + CIRCLE (new size) | ghost old circle, hero tag with the new share | all three |
| last 2 s | Hold | any | slow drift | all values |

## Easing

Easing: spins and camera `power2.inOut` or `power3.inOut`; labels `power3.out`; exits `power2.in`; counters `power2.out`; pours `none` (the stagger lives in the per-dot delay `(i * 0.618) % 1`).

## Frame grid (1080x1920)

rail y 100 to 180; headline y 205 to 318; hero canvas y 322 to 1310 (1080 x 988); caption plate y 1336 to 1528; scoreboard y 1566 to 1780 (three 320 px cells at x 60, 380, 700); footer y 1822+.

## Voice timing drift

the free voice's word times can be a second early after a line break, and inside a line they are spread by letters. If captions or counters drift from the voice, measure the real pauses (`ffmpeg -af silencedetect=n=-38dB:d=0.3`) and retime the words linearly inside each measured speech segment; re-measure after any script edit.

## Objects

Unit dot: a filled circle r 18 in accent or dark with a paper ring; one dot is a round unit (1, 10, 100 million) printed in the legend. Bar of dots: 4 rows x 20 columns, pitch 46 px; a solid bar `DD.bar(ctx, x, baseY, w, value, perPx, col)` is allowed when dots are not people. Tag: paper background, 7 px accent left border, mono 34 px with a mute second line; hero tag accent mono 56 to 58 px on an 88% paper plate. Counter cell: label (mono 28, mute) over a value (mono 84, ink or accent) with a small unit (36 px, mute). The stock object list is in `reference.md`.


## Strokes

- Strokes at 1080x1920: graticule 1.5 px (every 30 degrees); sphere rim 2 px at 35% ink; leader lines 3 px ink; the accent circle 6 px (3.5 px when the globe is small); headline rule 4 px; scoreboard top rule 5 px; rail 8 px.
