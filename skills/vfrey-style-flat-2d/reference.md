# 2D flat: recipes

Read before you write scenes. Rules, palette, typography and checklist are in `SKILL.md`; code is in `helpers.md`.

## Texture patterns

All `<pattern userSpaceOnUse>` in one hidden `<svg><defs>`:
- floor: `120x70` tile, one `6 px` black line at 7% and two `r 4` dots at 8%.
- dots (backgrounds): `26x26`, one `r 3.2` white dot at 35%.
- stripe (bars, stacks): `40x26`, a `4 px` black line at 16% along the bottom.

## Person

Feet at (0,0), 450 tall: legs `rect 44x118 rx 14` (ink), shoes white `62x26`, arms `rect 42x130 rx 21` pivoting at the shoulders with a skin circle r 25 hand, torso `rect 160x196 rx 52` with a 24 tall darker stripe, neck, head circle r 66 at (0,-348) with a fringe path (optional hair back and bun), eyes at (-26,-342) and (26,-342), mouth `M-18,-318 Q0,-300 18,-318` (the middle control y is `pose.smile`). `person()` in `helpers.md` builds it.

## Stock props

All flat, 6 to 10 px ink stroke, the value colour on the thing that matters:
1. Coin or disc: circle r 50 gold, edge ring 7 px `#E39B12`, inner ring r 35 5 px, a `$`-style glyph.
2. Money-bag style sack: one path `M-70,0 C-110,-10 -118,-120 -50,-170 L-34,-208 L34,-208 L50,-170 C118,-120 110,-10 70,0Z`, a coral tie `80x28`, a gold badge.
3. Jar: `rect 196x250 rx 34`, white at 16% fill, 9 px ink stroke, a navy lid `224x34`, a 16 px white highlight bar at 55%; contents are stacked ellipses.
4. Hourglass: two triangles, ink frame, sand as `scaleY` of two paths.
5. Balance scale: ink post, beam that rotates, two pans that follow the beam angle.
6. Tree: stroked trunk drawn with `stroke-dashoffset`, circle leaves in a teal pair, value objects as fruit.
7. Clock: white disc, 9 px ink ring, two rounded hands that rotate.
8. Stacked bars: `rect` with a stripe-pattern overlay of the same rect, a segment per component.
9. Cloud: three circles and an ellipse in white at 95%.
10. Badge: circle r 150 to 190 in the value colour, 9 px ink ring, a big number (0.78 x radius) and a small label.

## Motion

- Ambient (pure function of time, from `vfrey.onFrame`): head bob `sin(t * 2.6)` 2.6 px, arm sway 2.5 degrees, a blink every 3.4 s lasting 0.13 s, cloud drift 24 px at `sin(t * 0.3)`, floating shapes 12 to 14 px at `sin(t * 1.5)`.
- Pose cues: arm swing 150 degrees in 300 ms `back.out(2)`, hop 40 px up in 300 ms and back with `bounce.out`.

```js
const T1 = at("seventy-one", 0.34);                    // a word's start by text, with a fallback
tl.from("#badge", { scale: 0, svgOrigin: "200 250", duration: 0.5, ease: "back.out(1.8)" }, T1 - 0.2);
tl.to(pose("hero"), { aR: 150, smile: 1.6, duration: 0.3, ease: "back.out(2)" }, T1);
vfrey.onFrame((t) => ambient.forEach((f) => f(t)));      // what a render runs: ambient art as a pure function of time
```

## Shot plan template (30 to 40 s)

| Time | Beat | Shot type | Content |
| --- | --- | --- | --- |
| 0 to 4 s | hook | BADGE + OBJECT or HERO DUO | the claim as a big badge, hero and pal pop in, cream ground |
| 4 to 12 s | setup | HERO DUO | each character does one thing with the object, ground colour 2 |
| 12 to 20 s | mechanism | BADGE + OBJECT | one prop acts it out (tree, jar, hourglass), assumption chip visible, ground colour 3 |
| 20 to 30 s | evidence | CHART | bars rise within 1 s from a visible grid, both totals held 2 s, gap tag |
| 30 to 36 s | payoff | PAYOFF NUMBER or COMPARE | the one number big, hero hops, gold or teal ground |
| last 2 s | close | PAYOFF NUMBER | the last picture holds to the end |

## Shapes and line (section 3)

- Rounded rectangles everywhere (`rx` 14 limbs, 52 torsos, 34 jars, 48 plate, 80 "rise" wipe); sharp only on bars (square at the baseline) and hills.
- Stroke: props 6 to 10 px navy (`stroke-linejoin: round`); the baseline 10 px; character parts none; mouth 6 px round cap; glasses 6 px.
- Light and shadow: there is no light direction. The only shadow is a flat ellipse under a figure (`rx 120, ry 16`, black 13%) and the plate's `0 10px 0` 12% black lip. A prop gets a darker second tone of its own colour for its edge or underside (`#E39B12` under `#FFC233`), never a gradient.
- Background and foreground are two SVGs with the same viewBox so the background can drift. Texture patterns are in `reference.md`.


## Pitfalls

a `captions.style` in the script beats the scene's; `frames.text-overlap` can fire for text in stacked layers that are clipped away (confirm on a still first); a `tl.from` offset smaller than the object leaves it half visible, so slide in from at least its own height; label pills collide with arcs, so keep arcs below plates; a `--frame` still of attribute-driven art is only right when `vfrey.onFrame` repaints it.
