# Paper cut-out: reference

Read before you write scenes. The rules are in `SKILL.md`; this file holds the recipes behind them.

## Puppets and stock objects

`J(parent, x, y)` makes a static translate group and an inner group that GSAP rotates about its own origin; nest hip > knee > foot, shoulder > elbow > hand, neck > head > hat.

```js
const P = Person(who.svg, { x: 300, y: CAP_TOP - 110, s: 1.8, seed: 4, shirt: C.teal, pants: C.deepteal, hat: "straw" });
personWalk(P, t0, t0 + 2.4); tl.to(P.mv, { x: 220, duration: 2.4, ease: STEP(2.4) }, t0);   // mid-stride on frame one; travel steps with the legs
personIdle(P, t0 + 2.4, t1, { aA: 10, fA: -50 });                                                 // end one loop where the next begins
```

Stock objects: wide-brim hat figure (Person); long-necked bird puppet; truck (box body, two polygon wheels, a gun on the roof); wooden crate with stacked bullets; fence (nine posts, two rails); hanging report page with ink lines; map (country polygon, state polygon in the accent colour, a pin); lined notebook page for numbers; rocks and tufts; calendar card that flips (`rotationX -90` to 0 stepped).

## Composition

Depth planes: sky 0.05, far hills 0.25, mid hills 0.5, ground 0.9, characters 1.0, nearer strata 1.2, foreground blobs, tufts and animals 1.55 to 1.7. Fixed text and HTML layers have no depth.

```
TITLE SHEET            MAP BEAT               CROWD / ACTION         NUMBER PLATE           DUSK EXIT
+------------+         +------------+         +------------+         +------------+         +------------+
| R A N S O M|         | MAP TITLE  |         |  [3 SOLD.] |         |  .----.    |         |  chips END |
| TITLE chips|         |  /country\ |         | o  o  o    |         | | 986  |   |         |   (sun)    |
|  (sun) o ->|         | (pin) ani. |         | /\ /\ /\   |         |  '----'    |         |  o -> walks|
|~hills~~~~~~|         |~~cloud~~~~~|         |~~hills~~~~~|         |~~hills~~~~~|         |~~hills~~~~~|
|[strip   ]  |         |[strip   ]  |         |[strip   ]  |         |[strip   ]  |         |[strip   ]  |
| strata+fence|        | strata     |         | strata+fence|        | strata     |         | strata+fence|
+------------+         +------------+         +------------+         +------------+         +------------+
```

## Motion recipes

- Pop: `tl.set(el, { autoAlpha: 1, scale: 1.3 }, t).set(el, { scale: 1 }, t + 0.1)`.
- Emphasis: pose change (aim `aA -78, fA -42`, salute `aA -118, fA 128`, droop torso 14, shrug), a counter on `steps(12)`, a card flip `rotationX -90` to 0 over 0.4 s in 4 steps, a hat pop (`y -190, rot 380`, stepped).
- Walk cycle: 8 frames, hip `-amp * sin p` (34 degrees), knee `lift * max(0, cos p)` (52), foot `-(hip + knee) * .8`, other leg +pi, neck and head lagging; run: amp 44, lift 55, 5 frames per cycle. Each step adds +-1.2 degrees and +-1 px seeded jitter. Clouds drift with a stepped ease.
- Blink: lid `scaleY .001 to 1 to .001` over 0.13 s. A map push uses the target point as camera origin.

```js
const o = { n: 0 };
tl.to(o, { n: 986, duration: 1.2, ease: "steps(12)" }, t);
vfrey.onFrame(() => { num.textContent = Math.round(o.n); });   // what a render runs: write the text from onFrame
```

## Transitions (0.82 s each)

1. `slide(i, t, "right" | "left" | "bottom")`: the new sheet enters with a 1.6 degree tilt settling to 0 (`power3.inOut`); the old sheet drifts 260 px and dims to 50%.
2. `fold(i, t)`: the old sheet rotates `rotationX 0 to -104` about its top edge (`transformPerspective 1500`, `power2.in`), darkening to 75%.
3. `tear(i, t)`: the new sheet is revealed bottom-up through a 31-point jagged `clipPath` with a cream torn band riding the same edge (`power2.inOut`).

The bed: a bass on beats 1 and 3, an eighth-note arpeggio, a small top melody from bar 2, quiet woodblock ticks on 2 and 4.
