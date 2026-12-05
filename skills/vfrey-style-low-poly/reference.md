# Low-poly 3D: reference

Read before you write scenes.

## Extra props
Straw hive, wooden stand, mushroom (cone cap on a cylinder), fence (boxes), lantern (octahedron), bridge (boxes), crystals (stretched octahedra).

## Shot types (camera `{ t, F, dir, D, off }`)
```
A Hero close-up      B Follow / orbit      C Pull-out wide        D Interior            E Panel map + subject
[ tag             ]  [ tag           ]     [ title plate     ]    [ plum, honey glow ]  [ +-----map------+ ]
[  ( hero 55% )   ]  [ (hero, moving)]     [   .--island--.  ]    [ close to the     ]  [ +--------------+ ]
[  petals/foreg.  ]  [  trees, flowers]    [  (  ~~~~~~~~  ) ]    [ subject, 1 prop  ]  [ ( subject )      ]
[ plate           ]  [ plate         ]     [ plate           ]    [ plate            ]  [ plate          ]
```
F Takeover: the panel grows to the full frame while its camera eases to the final orbit.

## Camera and motion numbers
- Camera moves: orbit while pushing in (D 3 to 3.6), follow a flight while pulling out to reveal the island (D 27 to 33), dolly into a doorway, end on a slow orbit.
- Ambient: island bobs 0.1 at 0.9 rad/s, clouds drift 0.05 units/s, flowers sway with their own phase, sun spikes turn, minis rotate.

## Shot plan template (32 to 40 s)

| Time | Beat | Shot |
|---|---|---|
| 0 to 5 s | Hook: the hero doing the thing, tag names it | A hero close-up, then B follow |
| 5 to 14 s | Explain the mechanism: enter the set or show the part | D interior or B orbit; chime on the fact |
| 14 to 24 s | Diagram in the 3D world: dashed reference, coral answer, wedge sweeps | E panel map + subject, tags (at most 3) |
| 24 to 32 s | Show the consequence at scale: crowd, distance, the island | C pull-out, followers, F takeover |
| 32 to 38 s | Payoff and credit/number on a plate, last image holds 1.5 s | C wide, slow orbit |
