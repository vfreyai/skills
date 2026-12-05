# Pixel art: reference

Read before you write scenes. The rules are in `SKILL.md`; this file holds the catalogues and recipes behind them.

## Stock sprites and props (palette letters only)

Alien or bee (8x8, two frames); ship (9x8, `w` body, `r` wings, `c` cockpit) with a two-frame flame; explosion (three 9x9 frames, `y`, `o`, `r`); heart (11x10, `r` with a `w` glint, `e` shade); light bulb or coin (9x10, `y`); arcade cabinet (97 wide: `p` body, `k` screen frame, marquee in `y`/`o`); CPU chip (24x24, `i` body, `d` pins as 1 px dots, a label); monitor (`d` bezel, `n` screen, a stand); control panel (stick `g` with `r` ball, buttons `y` `m` `c` in 15x15 bezels); circuit board (`f` ground, black chips with white labels, `y` pins). A person (the desk worker) is 16 x 24: head 8 high, blue torso, one arm reaching, 2 px hands.

```js
S(ALIEN[tick(t) % 2], x, y, { x: "c", z: "h" });   // frame by the 10 fps clock, whole-pixel x and y
SS(SHIP, x, y, 2);                                 // the same, scaled by a whole number
```

## Motion recipes

- Entrance: a title letter drops 40 px in 0.4 s, letters 0.12 s apart.
- Emphasis: a 1 px bob (`[0, -1, -2, -1][tick % 4]`), a blink, a 4-tick screen shake with integer offsets `[2, -2, 1, -1, 0]`, a `y`/`w` flash for 0.1 s.
- Ambient: stars (three layers), twinkles, window flicker, floor-grid scroll `(t * 0.7) % 1`, panel stick leaning every 6 ticks, `1UP` blinking.

## Shot types (`HUD` top bar, `P` plate)

```
TITLE DROP             PLAY FIELD             CHIP / SCHEMATIC       ROOM CUTAWAY           PAYOFF PEDESTAL
+------------+         +------------+         +------------+         +------------+         +------------+
|  1 9 7 8   |         |ALIENS  54  |         |   [CPU]    |         | window     |         |   1UP      |
| ARCADE     |         | oo oo oo   |         | [monitor]  |         |  o  desk   |         |   <3 big   |
|   sprite   |         | oo oo oo   |         |  ONE FRAME |         |  person    |         |  ======    |
|~grid floor~|         |   /\ ship  |         |~~~~~~~~~~~~|         |~brick wall~|         |~grid floor~|
|[  P  ]     |         |[  P  ]     |         |[  P  ]     |         |[  P  ]     |         |[  P  ]     |
|stick  btns |         |stick  btns |         | ROM RAM IO |         | rug + cat  |         |stick  btns |
+------------+         +------------+         +------------+         +------------+         +------------+
```

## Shot plan template (30 to 40 s)

- 0 to 4 s, hook, TITLE DROP: the number or year drops in over the neon grid, hero sprite 3x, panel below.
- 4 to 12 s, setup, PLAY FIELD: the sprite crowd and the HUD counter begin; one rule shown as a game rule.
- 12 to 20 s, mechanism, CHIP / SCHEMATIC: the inside of the thing (a board, a screen, a bar filling), cued per sentence.
- 20 to 28 s, complication, ROOM CUTAWAY or PLAY FIELD: the person or the swarm reacts; the counter changes colour to `r` at danger.
- 28 to 36 s, payoff, PAYOFF PEDESTAL: one big sprite on a striped pedestal, "1UP" or the final number; the last 2 s hold to the end.

## Reference frames (copy these when drawing)

- `ref-1.jpg` the hook: big stepped-in title digits with the orange offset shadow, the arcade cabinet, the pink-horizon grid floor, the plate with a yellow active word.
- `ref-2.jpg` the play field: HUD (grey label, yellow 2x number, orange and cyan tick bars), alien rows marching in whole pixels, the 2x ship, the joystick panel below the plate.
- `ref-3.jpg` a room cutaway: night window with a skyline, brick wall and wooden desk below the plate, the 16x24 person, the background cat; foreground never empty.
- `ref-4.jpg` the payoff: pedestal with orange, yellow and pink stripes, CPU chip with a heart, grid floor with reflections, the plate.
