# 2.5D Diorama: reference

Read before you write scenes. The rules are in `SKILL.md`; this file holds the numbers and recipes behind them.

## Camera, light, depth of field

- Perspective camera, field of view 32 to 38 degrees (slightly long, so the miniature reads without fisheye; narrower keeps verticals straight, wider bends them), pitch 22 to 40 degrees down, distance 20 to 40 m.
- Sun from one side and a little in front, so the faces the camera sees are lit and the shadows fall long across open ground. A room is a cut-away box: no front wall, a `castOnly` roof, a window so a shaft of sun comes in.
- Depth of field focuses on the camera target; the default band (`sharp` 7% and `ramp` 22% of the distance) blurs the near wall and the far rooftops.

## Motion beats

- `pop`: an ease-out-back scale from 0 to 1, about 0.45 s, for awnings, loaves and heaps. `ease` for a patch that grows or a door that opens.
- A crane changes pitch and height; a dolly shortens the distance; an orbit changes yaw.
- Give a character a job: a vendor beside a stall, a baker at the oven, an apprentice grinding, a painter on a scaffold, people crossing the square.

## Shot plan template (30 to 40 s)

| Time | Beat | Place and move | Content |
| --- | --- | --- | --- |
| 0 to 9 s | hook, then the place | the square, crane down and around | title card at frame 0; people crossing; stalls open on their word |
| 9 to 16 s | the first thing made | a workshop or oven, dolly in | a character carries something in; a glow flares; the product appears |
| 16 to 28 s | the craft | a cut-away room, orbit | tags for the spoken figure; a surface is laid and painted on its words |
| 28 to 35 s | payoff | a tower or a view at dusk, crane up | a bell swings, windows light one by one, lanterns walk home |

## Reference frames

`ref-1.jpg` frame 0: market square, title card, stucco houses with tiled roofs and shuttered windows, fountain, long cool shadows across warm cobbles, a blurred tree. `ref-2.jpg` the oven: brick dome with a glowing mouth that blooms, a woman carrying dough, the baker, a tag, near wall and barrel blurred. `ref-3.jpg` a painter's workshop, cut-away: fresco wall, fresh plaster patch, painter on the scaffold, apprentice at the grinding table, a shaft of sun through the side window. `ref-4.jpg` the bell tower at dusk: violet sky, bell swinging in the belfry, warm windows lit below.

## Pitfalls

- The canvas is drawn by WebGL, so vfrey's picture checks run on the finished file: look at the contact sheet for a frozen picture or a green error box.
- A field of view over 45 degrees bends the houses; under 28 the miniature flattens.
- A camera that sits above an interior's ceiling films the ceiling: use a `castOnly` roof for a cut-away room.
- Too much haze (`fog`, `shafts`) washes the whole frame to beige; keep `fog` near 0.01 and `shafts` near 0.05 outdoors.
- A sunlit pale wall at `power` 3 or more clips to white: lower the sun or darken the wall.
- A tag anchored on a point that moves behind a character covers its face: anchor tags above the thing, in the upper half.
- Kokoro adds about a second at line breaks: fewer, longer lines; a scene re-made with the same title and hook needs `--rerender`.
