# Neon synthwave: reference

Read before you write scenes.

## Hero recipe
Outer silhouette (7 px, with fill), 1 to 3 inner details (3.5 to 5 px, no fill), optional LEDs (circles r 7 in yellow, cyan or magenta). Figures are simplified to a bust: an oval head, a trapezoid collar and an arc for the shoulders. A gear, bulb, cabinet, book, cassette, chip, screen or building front reads better than hands or animals. Symmetric objects use a mirrored group.

```js
const body = neon(g, `M${x},${HY} V${top} H${x + w} V${HY}`, C.cya, { w: 7, fill: C.ink, fa: .92 });
const grid = neon(g, cells, C.mag, { w: 3 });   // a second tube in the second accent
drawAll([body, grid], t0, .7, .1);               // draw on in .7 s, staggered .1 s
```

## Stock props (all in `starter.html`, same tube recipe)
`P.bulb` (filament and base), `P.gear` (8 teeth, spins at 30 degrees a second), `P.cabinet` (a tall plate with a cell grid), `P.arrow` (shaft and head), `P.plate` (a labelled box), `P.ring` (a bloom ring from r 50 to 420 in 1 s). Add in the same grammar: a cassette, a CRT monitor, a rocket, a cartridge, a palm tree, a lightning bolt, a chip with pins.

## Shot types
```
TITLE + SKYLINE        DIAGRAM              BIG NUMBER
  CHROME TITLE         CHROME TITLE          99%   (300 px)
   (  sun  )          [box]-->[box]          CHROME WORD
 |||| |||| ||||        gear      bulb        ring bloom
 ==== horizon ====     ==== horizon ====    ==== horizon ====
 [ caption plate ]    [ caption plate ]     [ caption plate ]
 [ HUD wave ]         [ HUD wave ]          [ HUD wave ]

PORTRAIT              PANEL GRID            LAST IMAGE
 TITLE                 TITLE                 hero small
  /bust/              +--+--+--+             ring blooms
 ==== horizon ====    +--+--+--+ LED         tag lights up
```

## Motion durations
Durations: a picture within 0.3 s of its line; draw-on 0.35 to 0.7 s; parts staggered 0.06 to 0.15 s; title entrance 0.4 s (y from -30); key-word pop 0.4 s from scale 1.5 plus `jit` of 6 frames at 14 to 18 px; ring bloom 1.0 s; HUD label in 0.35 s; flicker after strike: opacity .45, 1, .6, 1 at +.02, +.07, +.11, +.15 s.

## Shot plan template (35 to 40 s, 6 lines)

| Beat | Time | Shot type | Content | Accent |
|---|---|---|---|---|
| Hook | 0 to 6 s | title + skyline | chrome title and year pop, three cabinets draw on, the hero drops in with a ring | magenta + cyan, yellow hero |
| Beat 1 | 6 s to 13 s | diagram / panel grid | the mechanism: a plate or grid of cells, one LED lights | cyan |
| Beat 2 | 13 to 20 s | diagram | the artefact: object plus a tag that slaps on | magenta |
| Beat 3 | 20 to 27 s | portrait | the person or the twist, a quote tag | yellow |
| Beat 4 | 27 to 33 s | big number | one fact in 300 px chrome, ring | pink |
| Payoff | 33 to 40 s | last image | the hero returns large, a building or label lights up, final bloom | cyan |

Ambient: 8 to 10 drifting `+` sparks, tube flicker, HUD wave, grid drift .42 per second, tracking band about 6 times a film.
