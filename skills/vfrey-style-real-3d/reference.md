# Real 3D: reference

Read before you write scenes. The rules are in `SKILL.md`; this file holds the recipes and numbers behind them.

## Surface recipe

One `ShaderMaterial`, 3D simplex noise on the unit-sphere normal, a `uType` switch (star, rocky world, gas giant, moon, prop). Terminator `smoothstep(-0.1, 0.3, N.L)`; night-side lights masked by `1 - smoothstep(-0.2, 0.15, N.L)`; water glint `pow(dot(reflect(-L,N), V), 70)`; rim `pow(1 - N.V, 3)`; star limb darkening `0.42 + 0.78 * pow(mu, 0.55)`.

Props with standard materials get one point light at the source.

## Stock objects

Star with corona; rocky world with oceans and night lights; banded gas giant; ringed planet (a flat `RingGeometry` with a shader); moon (grey noise, craters from a second octave); coin or disc (a cylinder plus a star relief); ball (a sphere with a seam line); door (box, panel insets, a knob); orbit ring (`Line2`); dust (seeded `LineSegments` wrapping around the camera).

## Camera and depth numbers

- Handheld drift on every shot: `dir.x += 0.03 sin(0.83 t)`, `dir.y += 0.022 cos(0.61 t)`, `dir.z += 0.02 sin(0.47 t + 1)`, `D *= 1 + 0.012 sin(0.9 t)`.
- Per frame: `near = D * 0.02`, `far = D * 6e4`.
- Secondary and ambient motion: body rotation 0.03 to 0.14 rad/s, star granulation animated by `uTime`, dust streaks scaled by velocity over `B`, corona rays.
- Depth cues: parallax from the camera drift, dust streaks, bloom, the atmosphere rim. At a 40 degree vertical FOV a tall frame shows `0.409 * D` across and `0.728 * D` up.

## Shot types

```
HERO PAIR          LIMB CLOSE-UP        FLIGHT / ROAD        SYSTEM PULL-OUT      LONG DISTANCE
+----------+       +----------+         +----------+         +----------+         +----------+
|786 m     |       |57,747 km |         |215 m     |         |10 km     |         | 2.2 km   |
| [tag] o  |       |x1.4 laps |         |  - - -   |         |    ___   |         |          |
|   (  )   |       |  .-~~~~-.|         | =  = =   |         |  ( o  )  |         |    .     |
|    ()    |       | (  Earth |         |   - - -  |         |   ---    |         | .tiny    |
|  caption |       | caption  |         |  caption |         |  caption |         |  caption |
+----------+       +----------+         +----------+         +----------+         +----------+
```

## Shot plan template (32 to 38 s)

| Time | Beat | Shot type | Camera | HUD |
| --- | --- | --- | --- | --- |
| 0 to 3 s | Hook: the subject, huge | LIMB CLOSE-UP | short D, slow push | label and first number |
| 3 to 9 s | The companion gives the scale | HERO PAIR | hold, drift | tags on both |
| 9 to 20 s | The journey: distance or growth | FLIGHT / ROAD | flights 1.5 to 2.5 s, dust | number counts up |
| 20 to 27 s | A second subject or a comparison | HERO PAIR then LONG DISTANCE | whip, hold | new label |
| 27 to 33 s | Pull out to the whole | SYSTEM PULL-OUT | geometric D x10 | final number |
| last 1.5 s | The payoff holds | LONG DISTANCE | slow drift | number and tag |

## Reference frames

- `ref-1.jpg` the star hero pair: corona rays and bloom on the bright side, the companion door beside it, the number and label top-left, the amber tags.
- `ref-2.jpg` a flight: dust streaks, the faint violet nebula, empty-space depth, the caption plate with the amber chip.
- `ref-3.jpg` two bodies stacked: vertical stacking that fills the frame, shader surfaces, tags beside (not on) the bodies.
- `ref-4.jpg` a world close-up: day side, soft terminator, night-side lights, atmosphere rim, the amber orbit line.
