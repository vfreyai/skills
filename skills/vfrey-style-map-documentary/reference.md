# Map documentary: reference

Read before you write scenes.

## Objects (all vector)
1. Plane: the 100-unit top-down airliner path in `starter.html`, cream fill, deep-ink 2 px outline, scale .55; its shadow is the same path black 40%, offset (8, 6), y-scaled by `cos(tilt)`.
2. Marker: dot r 8 `#ff5a36` with a cream 3 px ring, plus two ellipses pulsing (phase `t * .8 % 1`, `ry = rx * cos(tilt)`).
3. City label: see SKILL.md section 4.
4. Cloud: 9 radial-gradient circles at height z 150 to 330 with a soft shadow blob on the ground; 13 sprites, drifting slowly.
5. Compass rose: circle r 60, a long gold needle, a short crossbar, serif N.
6. Scale bar computed from the real scale at the focus latitude (px per degree times cos(lat)).
7. Chip: dark 90% plate, 34 px 700 cream text, 7 px left bar (red for a problem, gold otherwise).
8. Ghost outline: a dashed copy of a shape slid beside another to compare sizes.
9. Globe: orthographic sphere with sea pattern, radial shade, atmosphere ring `#6fb4ff`, graticule.
10. Lower third: kicker + serif line, gold bar.

## Shot types
```
A Opening close      B Route follow       C Pull-out           D Overlay explain      E Globe fold
[ HUD     compass ]  [ HUD    compass ]   [ HUD   compass ]    [ HUD    compass ]     [ HUD  compass ]
[ place A label   ]  [  ~~~~route~~~     [ A ~~~~~~~ B   ]    [ map + ghost shapes ]  [   ( globe )   ]
[ (tilt 34, k 1.9)]  [ plane + shadow ]  [ whole route    ]   [ circles, chips    ]   [ route straight ]
[ lower third     ]  [ lower third    ]  [ lower third    ]   [ lower third       ]   [ lower third   ]
[ plate           ]  [ plate          ]  [ plate          ]   [ plate             ]   [ plate         ]
```
F Hold: the camera stops, markers pulse, a chip names the result.

## Shot plan template (32 to 38 s, 4 long lines)

| Time | Beat | Shot |
|---|---|---|
| 0 to 5 s | Hook: place A, the route starts drawing, plane appears | A opening close, then B follow; lower third 1 |
| 5 to 14 s | The route crosses the map, camera follows | B route follow, label B enters |
| 14 to 22 s | The explanation: ghost shapes, circles, chips laid on the map | C pull-out, D overlay explain; lower third 2 |
| 22 to 30 s | The fold to a globe, the route turns straight | E globe fold; lower third 3 |
| 30 to 36 s | Payoff: the number or the contrast, then hold | F hold; chip with the result |
