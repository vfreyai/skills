# Post and comments: reference

Read before you write scenes. The rules are in `SKILL.md`; this file holds the recipes behind them.

## Shot types

```
A  Post hook            B  Fold + comment         C  Next comment          D  Takeaway
[ credit bar   ]        [ credit bar   ]          [ credit bar   ]         [ credit bar   ]
[ POST CARD    ]        [ post head    ]          [ post head    ]         [ post head    ]
[ title        ]        [ | comment 1  ]          [ | comment 2  ]         [ | last card  ]
[ body, meta   ]        [ | text, meta ]          [ | text, meta ]         [   (holds)    ]
[ plate ]               [ plate ]                 [ plate ]                [ plate ]
```

## Motion recipes

- Fold: body and meta collapse (height 0) 0.5 s `power3.inOut` while the card scales to 0.9 from its top.
- Comment in: from 140 px lower and scale .97, 0.6 s `power3.out` with a light `back.out(1.6)` on scale, 0.15 s before the voice reads it.
- Comment out: lifts 60 px and fades 0.35 s `power2.in` just before the next comes in.
- Ambient: one tween over the film: the white glow drifts 60 px and grows 15%, and the whole stack leans in (scale 1.03, up 14 px).

## Shot plan template (30 to 50 s)

| Time | Beat | Shot | Script line |
|---|---|---|---|
| 0 to 4 s | Hook: your framing | A post hook | your own question or claim about the thread |
| 4 to 12 s | The post | A | read the title, then the body (or its first part) |
| 12 to 20 s | Top comment | B fold + comment | "The top answer:" then the comment |
| 20 to 34 s | More comments | C | one line of yours linking them, then each comment |
| 34 to 40 s | Takeaway | D | your own conclusion, a question to the viewer |
