# Comic halftone: recipes

Read before you write scenes. Rules, palette, typography and checklist are in `SKILL.md`; code is in `helpers.md`.

## Halftone, burst, paper

- Halftone: shared hidden `<defs>` patterns (`dk` ink 15 px r3.4, `dkS` 9 px r2, `dkW` white 13 px, `dkR`, `dkO`, `dkB`, `dkM`, `dkH`) with `patternTransform` rotate 15 to 45; gradients by `ht(w, h, spacing 20 to 26, angle, rMax = 0.6 * spacing, fn(x, y))`, one path of circles.
- Burst: `burstD(cx, cy, R, r, n 13 to 15)` jagged star; an ink offset copy, yellow burst, red inner burst, number inside.
- Paper recipe: a 256 px canvas with a seeded generator (1800 specks alpha .04 to .14, 160 hairlines), `data:` url on a full-frame `mix-blend-mode: multiply` div at opacity .25 (higher makes the file over 12 Mbps).
- Light: none; shadows are hard ink offsets.

## Hero construction

- Body: a rounded rectangle or ellipse 300 to 400 px wide with the halftone shade on the lower third; head-to-body about 1:1 for critters, 1:2.5 for people; no neck for creatures.
- Eyes: white circle r 40 to 47 with a 7 px ink outline, an ink pupil (r 17) offset toward the action and a small white glint; stalks or brows as `LN` strokes.
- Limbs: nested groups, upper limb a `RR` pill 44 px thick, forearm an ellipse, joints rotated about the shoulder by the ticker; smear: three ghosts in pale yellow, yellow and orange at the pose from t - 0.045, 0.09, 0.135, opacity `clamp(speed / 40)`.
- Mouth: one `LN` curve in white or ink; hands are blobs.
- Minimal recipe: `P(E(0,0,190,125), GRN, {sw:8, shade:"dkH", sr:[-190,10,380,120]})` plus two stalks, two eyes and a grin (see `hero()` in the starter).

Stock props (each a few `P` calls): burst with number, SFX lettering, label box, dial with needle, stopwatch, bubble (translucent circle with an ink ring), impact shards, ground strip of sand or floor, plant fronds, speed-line fan and streaks.

## Motion recipes

- Panels slam in: set off-screen (`x/y` +-1250 to 1500, rotation +-4), `back.out(1.25)` 0.36 s with stagger 0.06; the old page is shoved out the opposite way (`power3.in`, 0.28 s) starting 0.06 s after the new one starts; a camera jolt (`elastic.out`) 0.34 s after arrival.
- Pops (SFX, bursts, labels): `fromTo(scale 0, rotation -14, svgOrigin)` to 1, `back.out(2.2)`, 0.3 to 0.4 s, on the word's start; bursts then breathe: rotation -4 to 3 over 2.6 s `sine.inOut`.
- Hero moment in slow motion: `power1.in` approach over 1.2 s while the camera pushes in (scale 1.0 to 1.12) and radial speed lines fade up to .55; freeze on impact: burst, lettering and shards flying slowly (2.4 s `power2.out`), a "SLOW-MO" tag; a 0.4 s total silence before the boom.
- Camera: slow push-in on `in-<panel>` (scale 1.0 to 1.06) while `sk-<panel>` handles shakes; a panel with push-in and shake on one group fights itself, so two groups, `sk-` outside `in-`.

## Sound bed

126 bpm over Am, F, G, E7, thinner under explanations, a snare roll and riser into the hero hit, then a 0.4 s total silence and a boom. Accents: a whoosh per page change, a pop per burst, a zip and thwack per strike, bubble blips, a boom, a bell, ticks.

## Shot plan template (32 to 36 s)

| Time | Beat | Shot type | Ground |
| --- | --- | --- | --- |
| 0 to 5 s | Hook: the hero and the claim | HERO SCENE | cyan |
| 5 to 11 s | The unexpected fact | HERO SCENE or CLOSE-UP + GAUGE | yellow |
| 11 to 18 s | The wind-up (push-in, radial lines fade up, counter) | CLOSE-UP + GAUGE | red |
| 18 to 23 s | The hit (flash, shake, burst, SFX, shards) | SLOW-MO FREEZE | red then cyan |
| 23 to 30 s | Consequence in numbers (stopwatch or bars, jitter) | BIG NUMBER | magenta or navy |
| 30 to 35 s | Payoff and caption (last burst, boom, hold 1.5 s) | IMPACT PAGE | yellow |

## Pitfalls

- `tl.fromTo` on a shared element (the flash overlay) applies its FROM state at build and leaves it lit: use `set` then `to`.
