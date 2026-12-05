# Terminal / ASCII: reference

Read this before you write the scenes. SKILL.md holds the rules; this holds shot types, shot plans, motion timings and extra props.

## Shot types

```
HERO OBJECT          LIST + DICE            BIG NUMBER
$ cmd                $ cmd                  $ cmd
+---------+          +-----+ 1 word         ##  ##  ##
|  lock   |  val     | list| 2 word         ## #### ##   YEARS
+---------+  bar     +-----+ 3 word         flash + boom
```

```
SPLIT RACE           LOG TAIL (verdict)     STATEMENT
$ cmd                $ cmd                  $ cmd
+- assumption -+     words words words      BIG LABEL
A [#####---] 75%     6 words: n^6           assumption box
B [##-------] 9%     [object] [dice]        takeaway line
```

## Shot plans

15 s, 3 or 4 lines: cut the list + dice and the split race, keep three screens (delete the list screen from `SCENES`, `TR`, `TABS` and `LOG` in `index.html`). Write about 15 times the measured words a second in all; one clear number, one rule.

| Beat | Time | Shot type | Content | Sound cues |
|---|---|---|---|---|
| Hook | 0 to 5 s | hero object | command typed, object resolves from noise, the claim; alert once on the contradiction | type, alert |
| Beat 1 | 5 to 10 s | big number | the one quantity, settling digits, flash | whoosh, boom |
| Payoff | 10 to 15 s | statement | the rule in one line, cursor blinking, hold the last 1.5 s | whoosh, ok |

35 to 40 s, 5 lines:

| Beat | Time | Shot type | Content | Sound cues |
|---|---|---|---|---|
| Hook | 0 to 7 s | hero object | as above | type, alert |
| Beat 1 | 7 to 14 s | big number | the first quantity, settling digits, flash | whoosh, boom |
| Beat 2 | 14 to 21 s | list + dice | how the quantity arises, framed list, items picked | whoosh, tick x4 |
| Beat 3 | 21 to 29 s | split race | two bars, assumed rate stated in a box | whoosh, ok |
| Payoff | 29 to 38 s | big number + statement | the result, the rule in one line, cursor blinking | boom, hold 1.5 s |

## Motion timings

Typed command 30 to 40 characters a second; scramble resolve 0.35 to 0.4 s; shackle open 0.4 s with a 7 Hz shake decaying over 0.15 s; flash 0.4 s from alpha .45; number settle left to right in 0.4 s; progress bar fill 1.0 to 1.1 s; list word reveal every 0.38 s.

## More props

A cursor `█` that blinks at 2.2 Hz, a battery `[████░░]`, a table drawn with `┌┬┐`, a bar chart of `▁▂▃▄▅▆▇█`, a tick `✓` as `▌▀` shapes, an arrow `▶`. Minimal pane recipe:

```js
frame(1, 6, 24, 10, { c: "g" });                 // x, y, w, h in cells
put(1, 5, " list.txt ", { c: "g", inv: true });   // inverse-video label
put(3, 7, "first line", { c: "h" });
```

## Caption pane geometry

Framed `voice` pane at rows 32 to 38 (y 1280 to 1520), border `d`, title ` voice ` at row 32, prompt `>` in `g` at scale 2, words in `h` at scale 2 from column 5, at most 2 rows of 22 characters, row pitch 2.2 rows, current word underlined by a 5 px `g` bar, blinking `█` after the last letter at 3 Hz. Words type at 45 characters a second (`ceil((t - start) / .022)`); a group holds until the next starts (at most 1.6 s).

## CRT finish numbers

Refresh band: 360 px strip, `rgba(120,255,170,.045)` peak, moving down at 210 px/s. Barrel curve: 8 px strips scaled by `1 - .022 v^2` horizontally, then `1 - .013 u^2` vertically. A 6-digit block number is about 960 px wide at 28 px per pixel.

## Type sizes, case, sheen

Scale 1 is 33 px type (labels, log), 1.25 is 41 px, 1.5 is 50 px (values, takeaways), 2 is 66 px (commands, captions, list entries). Commands lower-case; labels lower-case or `UPPER` for alert tags and units; thousands commas; no letter-spacing. Sheen: `wv = sin(i * .55 + j * .9 - t * 2.6)`; `wv > .72` becomes `▓`, `wv < -.55` becomes `░`. CRT glow: the text layer added again with `lighter`, blur 7 px at alpha .62 then blur 26 px at alpha .34.
