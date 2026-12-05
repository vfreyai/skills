# Vintage newspaper: reference

Read this before you write the scenes. SKILL.md holds the rules; this holds shot types, the shot plan, motion timings, pattern sizes and extra engravings.

## Shot types

```
FRONT PAGE              STORY PAGE              STAMP PAGE
 THE GAZETTE             == header ==            == header ==
 dateline                BIG WORDS               BIG WORDS
 BIG WORDS (red)         deck                    deck
 +--engraving--+         +---engraving---+       +--engraving--+
 [ caption strip ]       [ caption strip ]       |  STAMP  -7deg|
 ||| ||| ||| cols        ||| ||| ||| cols        [ caption strip ]
```

```
PORTRAIT                INK FLOOD (mid)         MAP / DIAGRAM
 header, headline        red then black          engraving with dotted
 +--( bust oval )--+     bands rise over page    route, two label boxes
```

## Shot plan (38 to 40 s, 7 lines)

| Beat | Time | Shot type | Content | Transition into it |
|---|---|---|---|---|
| Hook | 0 to 6 s | front page | masthead stamp, headline, hero engraving, first spark | none |
| Beat 1 | 6 s to 12 s | portrait | the person or the first fact, dateline, source | page turn |
| Beat 2 | 12 to 19 s | story page | the event, arcs and sparks | sheet stack |
| Beat 3 | 19 to 26 s | story page / map | the surprise, a route or a diagram | ink flood |
| Beat 4 | 26 to 32 s | story page | the spread or consequence, wide engraving | page turn |
| Payoff | 32 to 40 s | stamp page | the open question, a sourced figure, a red stamp ("EXPERT CONCERN - NOT A PREDICTION" style) | sheet stack |

## Motion timings

Headline words 0.22 s apart, red offset shadow easing in over 0.35 s, deck in 0.5 s, engraving reveal as a press wipe `clip-path: inset(0 0 100% 0)` to `0%` in 0.6 to 0.7 s; stamp slam 0.22 s from scale 2 / rotation -14 to rotation -7 with a thump of 14 px and a screen-blend flash at .45; flash 0.06 s up and back. Camera: pull-out 1.16 to 1.0, push-in 1.0 to 1.12 with y -50, drift x 56 to -56 at scale 1.1; `.thump` 5 to 22 px in 0.06 s then elastic. Ambient: corona one turn in 36 to 50 s, prominence `stroke-dashoffset` 420 to 0, sparks scale to 1 then yoyo to .35 while rotating, star twinkles opacity 1 to .25.

## Hatch pattern sizes

`hA/hB/hC` horizontal bars 2.6 / 1.6 / 0.9 px every 5 px; `vA/vC` vertical; `dA/dB/dC` diagonals at +45 and -45 degrees (bars 1.9 / 1.9 / 1.2 px every 6 to 8 px); red halftone `dotL/dotM/dotS` (r 3.9 / 2.5 / 1.3 px on a 12 / 9 / 7 px pitch, rotated 30); ink dots `dotK` (r 2.1 on 9 px, rotated 15). Tone masks are objectBoundingBox gradients white to black: `mTop`, `mBot`, `mMid`, `mRad` (dense at the edges), `mRadI` (dense at the centre). Roughness: `roughK` turbulence .05, 3 octaves, scale 4.5, blur .55; `rough` .04, 2 octaves, scale 3. Suns and lamps: radial hairlines .9 px at opacity .65, corona lines 2 to 3.4 px.

## More engravings

A telegraph pole with wires, a ship, a map with a dotted route, a telescope, a steam train, a crowd of heads, a document with a seal.
