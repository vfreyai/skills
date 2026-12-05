# Screen demo: reference

Read before you write scenes. The rules are in `SKILL.md`; this file holds the sizes and recipes behind them.

## Props (all built from divs)

1. List row: 150 px tall, avatar, bold sender 34 px, subject 29 px, preview 25 px muted, time right.
2. Search field: 300 x 56 pill `#f0f2f8`.
3. Primary button: 620 x 122, radius 24, `#1d2336`, white 38 px 800 text.
4. Outline button: 3 px accent border, white fill, accent text (fills with accent on click).
5. Info card: `#f3f5fb`, 2 px hairline, label muted left, mono value right.
6. Details panel: expands by tweening `height` 0 to N and shifting the group below by the same amount.
7. Toast: 780 x 150 white card, 90 px accent icon square, tiny caps source, bold headline, muted detail.

## Motion numbers

- Cursor path: control point offset 14% of the distance, alternating sides; scale `1 / k^0.4`.
- Entrances: callout pill `back.out(2)` 0.4 s, leader draw 0.4 s `power2.out`, dot `back.out(3)` 0.3 s, toast `x -910` `power3.out` 0.55 s, loupe `back.out(1.5)` 0.55 s then bob 10 px. Emphasis: scale 1.06 to 1.1 yoyo 0.25 s. Exits: 0.25 to 0.35 s fade, toast `power3.in` 0.5 s.
- Ambient: unread dots pulse (finite repeats), glow breathes, countdown ticks, caret blinks. Backdrop parallax 6 to 8% of camera; foreground cursor and overlays, midground window content, background ground glows.

## Shot types (the starter has A, B, C)

```
A  List hook           B  Detail + loupe       C  Toast / button      D  Wide pull-out
[ tracker ]            [ tracker ]             [ tracker ]            [ tracker ]
[ row  <- spot ]       [ title           ]     [ toast  ->     ]     [ whole window  ]
[ row  ][ pill ]       [ (loupe)         ]     [ key card      ]     [ small, 1.0    ]
[ row ...          ]   [ button ...      ]     [ button        ]     [ rows ...      ]
[ plate ]              [ plate ]               [ plate ]              [ plate ]
E  Typing field: a pill browser bar drops in from y -160 and types a mono URL with a caret.
F  Click close-up: zoom 1.4 on a small control, ripple, state change (fill, label swap), toast.
```

## Shot plan detail

- 16 to 22 s, Tell / step 2, F click close-up: hover lift, tooltip, spotlight, callout.
- 22 to 30 s, Tell / step 3, C toast / card: countdown or toast, callout, tracker done.
- 30 to 36 s, Payoff / action, E typing or F click: typed address or final click, success toast, tracker complete.

## Reference frames

- `ref-1.jpg` list hook: the spotlight cut-out on one row, the pill callout above it, the tracker, the plate.
- `ref-2.jpg` loupe shot: the stadium loupe with accent border and the highlight box on the real text.
- `ref-3.jpg` hover tooltip: the dark mono tooltip, the lifted button, the "It really goes here" pill.
- `ref-4.jpg` toast: the white toast sliding in from the right over a dimmed-free window and the done pills.
