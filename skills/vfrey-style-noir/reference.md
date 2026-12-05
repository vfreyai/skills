# Silhouette noir: reference

Read before you write scenes.

## Stock objects
1. lighthouse on a rock with a lit lamp; 2. figure in coat and hat; 3. ship with lit windows; 4. room with a window of cold light and a shaft; 5. bed and furniture silhouettes; 6. empty coat hooks drawn as an amber dashed outline (absence); 7. a slate or notebook page with scrawled amber lines; 8. a doorway; 9. a cliff edge with a path; 10. a table with a lantern. Figure groups: a row of three at x 300, 450, 610, heights 300, 330, 310.

## Motion, edge and typing numbers
- Edges: soft where blurred (`b3`, `b8`, `b22` filters at 3, 8 and 22 px), hard where black meets light. Water crests carry a 2 px pale blurred rim line at 25 to 50% opacity.
- Ambient: waves scroll by exactly one period and bob (`sine.inOut`, 2.4 to 4 s), fog bands drift yoyo over 4 s, clouds drift linearly, glow breathes 0.7 to 1 opacity over 1.3 to 1.5 s, dust floats, beam swings -14 to +9 degrees over 4 s `sine.inOut` (`rotation` with `svgOrigin`), the dashed outline pulses 1.1 s.
- Lightning: a `#flash` div (screen blend) set to 0.5 to 0.9 and eased to 0 over 0.5 s.
- Evidence is typed at 0.034 s per character, held 1 to 2 s, then faded out in 0.25 s.

## Shot types
```
WIDE LAMP              TOWER CLOSE            INTERIOR SHAFT         SHORE FIGURES          DETAIL / EVIDENCE
+------------+         +------------+         +------------+         +------------+         +------------+
|[ev typed]  |         |[ev typed]  |         |  [window]  |         |  moon      |         |  [page]    |
|  moon  .   |         |     (*)--->|         |   \\ shaft  |         |        (*) |         |  ~~~~~~~   |
|      (*)>> |         |     ||     |         | ..\\.. dust |         |  o o o  /\\ |         |  ~~~~~~~   |
|  rock/sea  |         |    /||\\    |         | bed  [ ]   |         | figures    |         |  amber     |
|~~fog glints|         |~~fog sea~~~|         |~~floor fog~|         |~~fog sea~~~|         |~~dark fog~~|
|[ subtitle ]|         |[ subtitle ]|         |[ subtitle ]|         |[ subtitle ]|         |[ subtitle ]|
+------------+         +------------+         +------------+         +------------+         +------------+
```

## Sound recipe
Bed (ffmpeg filters only, no downloads): continuous wind (brown noise low-passed at 520 Hz with a slow tremolo), sea swell (pink noise low-passed at 800 Hz, tremolo 0.16 Hz depth 0.85), rain (white noise high-passed at 2.5 kHz at volume 0.10), a drone of sines at 55, 55.45 (beating), 82.4 and 110.3 Hz through a 260 Hz low-pass with tremolo 0.1 Hz. One-shots at story beats: a 46 Hz sine thump (fast attack, 1.5 s tail) plus a quiet 233 Hz tone with tremolo and `aecho` starting 0.4 s earlier (the sting) at each reveal; thunder as brown noise low-passed at 170 Hz with a 3 s swell at lightning flashes. Dark, cold, patient. Mix: `volume: -10`, `duck: true`; global `aecho=0.7:0.4:900:0.25`, `alimiter`, fade in 1.5 s and out 2.4 s.

## Shot plan template (30 to 40 s)

| Time | Beat | Shot type | Content |
| --- | --- | --- | --- |
| 0 to 4 s | hook | TOWER CLOSE or WIDE LAMP | the lamp in the dark, evidence line types the place and date, last words flicker the lamp |
| 4 to 12 s | setting | WIDE LAMP | the place in its fog and rain, a ship or a path, evidence with coordinates |
| 12 to 20 s | the night | INTERIOR SHAFT | the room, the window shaft, dust, the absence as an amber dashed outline |
| 20 to 27 s | the clue | DETAIL / EVIDENCE | a slate, a note or a door, typed amber evidence, a flash if something violent is named |
| 27 to 34 s | the search | SHORE FIGURES | silhouettes of the searchers, the lamp far away, fog wipe in |
| 34 to 40 s | the question | WIDE LAMP | the open question, the light going out as the last line ends |
