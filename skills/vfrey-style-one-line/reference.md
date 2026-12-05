# One Line: reference

Read before you write scenes.

## Stock props (recipes in `helpers.md` and the starter)
A scribble (Lissajous with decaying envelope), a head profile (a closed Catmull-Rom outline through about 25 points, ending at the neck), a clock (hands first, rim after; circle radius 300, four tick spikes), a to-do list, a tangle (`chord(u) + R * env(u) * lissajous(u)`, untied by lerping each point to its chord point), a pen (butt to nib, slit), a tick, a straight calm line, a lightbulb, a house, a heart, a cup, a door. Each is one pass of the pen with simple bold shapes: fine details vanish at the pull-back.

## Proportions
A head profile is about 640 px tall; a clock is a circle of radius 300 with four tick spikes; a list is a box with rows of check-box and wavy text lines (boustrophedon, rows linked by short swoops).

## Shot types
```
SCRIBBLE            OBJECT HOLD          TRAVEL (connector)
   ~~@              +------+             |
  ~~~~~             | head |             |
 (tip dot)          +------+              \__ (zoom dips 20%)
 ----caption----    ----caption----          o
```

```
LIST                TANGLE UNTIE          PULL-BACK + END
 [] ~~~~             ~~~~~~~~              (whole path, tiny)
 [] ~~~~               ~~~                    one line.
 [] ~~~~             ------ straight
```

## Motion durations
Scribble about 1.4 s; head 2 to 4 s; each object 3 to 5 s; connector 0.45 to 1.3 s; untie 2.3 s; final line 1.9 to 2.6 s; pull-back 2.6 s; labels 0.6 s; figure note 0.45 s in and 0.3 s out; end title 1.2 s.

## Shot plan template (35 to 40 s, 5 lines)

| Beat | Time | Shot type | Content |
|---|---|---|---|
| Hook | 0 to 7 s | scribble to head | the question as a scribble that resolves into a head; figure I |
| Beat 1 | 7 to 15 s | travel, clock | connector to a clock; a year label; figure II |
| Beat 2 | 15 to 23 s | list | the list of the idea in one boustrophedon pass; figure III |
| Beat 3 | 23 to 32 s | tangle untie | the problem as a tangle that untangles; a pen writes the fix; figure IV and V |
| Payoff | 32 to 40 s | pull-back + end title | one calm line, a tick, the whole journey, the end title |
