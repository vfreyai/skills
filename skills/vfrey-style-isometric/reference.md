# Isometric: recipes

Read before you write scenes. Rules, palette, typography and checklist are in `SKILL.md`; code is in `helpers.md`.

## Texture and cylinders

- Slab earth is a vertical gradient with `wd / 14` seeded white ellipses at 6 to 16% (rx 1.5 to 4, ry 1 to 2.6); water is two layered translucent rects with slow light-ray polygons; kelp and fish live inside a section clip.
- A tree is a trunk box (6 x 6) plus two stacked pyramids.
- Cylinders are circles stacked every 3 units along an axis, each in the (y, z) plane matrix; a ground circle of radius r is an ellipse `rx 1.2247r, ry 0.7071r`.

## Objects

```js
const house = (x, y, w, d, h, base, roofc) => shadow(x, y, w, d, h + 20) + box(x, y, 0, w, d, h, base)
  + LF(x, y, 0, w, d, h, `<rect x="10" y="${h * .35}" width="14" height="${h * .35}" fill="#ffd47a" opacity=".9"/>`) + roof(x, y, h, w, d, 22, roofc);
const rack = (x, y, h) => box(x, y, 0, 14, 12, h, "#222b44")
  + LF(x, y, 0, 14, 12, h, `<rect x="2" y="4" width="10" height="2" fill="#7ff3e4" opacity=".8"/>`);
```

Stock objects (all from the helpers): house; tree; radio mast with beacon; server rack row with a wall display above the tallest rack; phone slab; ship; cable cut-away (cylinder with a core of glowing fibres); water section with fish and kelp; pool or pond (flat ellipse); a hose-sized comparison tube beside the cable. Pairs of faces carry flat 2D art through `LF`.

## Shot types

Each sits above the scrim: OPEN CLOSE-UP (hero and tile); WIDE SWEEP (tile row); DIORAMA (stage label, one model on a tile, marker); CUT-AWAY (wall display, racks); MACRO (IRIS) (tube, core, fibre inside the iris).

## Camera code

```js
const K = { home: { fx: P(60, 60, 20)[0], fy: P(60, 60, 20)[1], k: 3.3 }, wide: { fx: 20, fy: 80, k: 1.25 } };
function camTo(name, a, b, ease = "power2.inOut") { const to = K[name]; tl.fromTo(cam, { fx: prev.fx, fy: prev.fy, k: prev.k }, { fx: to.fx, fy: to.fy, k: to.k, duration: b - a, ease, immediateRender: false }, a); prev = to; }
vfrey.onFrame(applyCam);   // what a render runs: the camera paints from vfrey.onFrame
```

## Sound bed

Pad chords Am9 - Fmaj7 - Cmaj7 - G6, 5.33 s each (three detuned sines, slow attack), a sub note, a bell arpeggio on 8th notes at 90 bpm with a 62% hit rate (seeded). Accents: `blip` is a sine sweep 1100 to 1650 Hz, 0.14 s; `thunk` 95 to 55 Hz. Inside water or a macro window the bed is low-passed (14 kHz to 700 Hz in 0.6 s) while accents stay bright.

## Shot plan template (30 to 40 s)

| Time | Beat | Shot type | Content |
| --- | --- | --- | --- |
| 0 to 3 s | hook | OPEN CLOSE-UP then WIDE SWEEP | hero object with the starting action; the marker races the whole route as the camera pulls out; dive back |
| 3 to 11 s | station 1 | DIORAMA | the first tile explained; marker leg 1 |
| 11 to 19 s | station 2 | DIORAMA | the second tile; camera glide; marker leg 2 |
| 19 to 27 s | station 3 | CUT-AWAY | the inside of the machine; wall display above the racks |
| 27 to 33 s | macro | MACRO (IRIS) | a size comparison or inside view through the iris; chip with the cited fact |
| 33 to 38 s | payoff | DIORAMA | the marker arrives at the end tile, the destination lights up; last picture holds |

## Edges and shadows

- Edges: 0 px stroke on faces except the 0.7 px same-colour stroke that hides seams; rim line 0.9 px white at 28%; tile top edge 1.2 px white at 35%; there are no black outlines. Corners sharp; a roof overhangs the wall by 3 units.

## Camera vocabulary

Open close-up (zoom 2.2 relative to the model), wide sweep (0.45), diorama (1.3 to 1.5), object dive (2.4 to 2.7), iris. Every move starts before the marker leg so the camera leads. The camera focus is `P(...)` of the next object; a move never exceeds 2.2 zoom change per second.

## Depth, durations, ambient

- Stars move at 4% of the camera; nearer objects are drawn last (ascending x then y).
- Durations: camera move 1.0 to 1.4 s, hook pull-out 1.2 s, marker leg 1.5 to 3 s, iris 0.8 s, chip 1.5 to 2 s.
- Ambient motion (finite repeats only): beacon blink, LED `steps(1)` yoyo (0.35 to 1.2 s), pool pulse, water glints, rays, kelp, fish, bubbles, a ship bobbing 4 px over 2.2 s, star twinkle.
## Palette shares

Ground 40 to 70%, grass 5 to 20%, earth 3 to 10%, cream up to 8%, roof up to 4%, machinery up to 15%, water up to 30% in a water act, accent at most 4%, support at most 3%.

## Sound accents

`blip` at marker lift-off and arrivals, `chime` at a delivery, `whoosh` on camera moves and iris, `thunk` when something heavy lands, `click`s while something computes.
