# Scene blocks

Ready-made pieces (lower thirds, charts, code panels, chat cards, overlays, backgrounds, transitions) to copy into your scene and restyle; ingredients, not templates. HTML scenes only (a Remotion scene gets a `Fix:`; write the piece in React).

## Find one

```
npx vfrey scene blocks                       # name, category, size, duration, fit
npx vfrey scene blocks --category chart      # one category
npx vfrey scene blocks --json
```

Categories: `lower-third`, `chart`, `diagram`, `chat`, `code`, `overlay`, `background`, `title`, `transition`. Choose by what the picture needs at that beat, and do not reach for a block when drawing the thing yourself says it better. One or two per short at most.

## Add and place it

```
npx vfrey scene add lt-clean-bar scenes/my-idea
```

It copies `blocks/<name>/<name>.html` into the scene and prints a snippet: paste its `<div>` inside `#root`, after your content (before it, for a background). Adding twice is a no-op; an edited copy needs `--force` to overwrite. Mount each block **once** per scene. The snippet's inline `style` places it by fit:

| Fit | Meaning |
| --- | --- |
| `native` | at most 1080 wide, centered as drawn |
| `crop` | the 1920x1080 canvas at full size, only its left 1080 px show (lower thirds); change `top` to move it, clear of the caption zone (`craft.md`) |
| `scale` | scaled to the frame width, a band across the middle; change `top` to move it |
| `cover` | scaled to the frame height, sides cropped: backgrounds and full-frame overlays |

## Time it

A block has its own GSAP timeline, seeked from `data-start` (0 without a call). After `const tl = vfrey.timeline()`:

```js
vfrey.onLine(1, (tl, t) => vfrey.block("#block-lt-clean-bar", t));       // when line 1 is spoken
vfrey.at(3.5, (tl, t) => vfrey.block("#block-data-chart", t, 4));        // at 3.5 s, for 4 s
```

`duration` is optional. Do not start it after the film ends (voice length plus 0.3 s). For a second use, copy the folder under another name.

## Restyle it

Edit `blocks/<name>/<name>.html` (plain CSS and markup):

- Replace the placeholder text ("Your Brand", "@yourhandle") with words from the script. Never leave placeholder text or a real person's or company's name on screen.
- Swap its colors and fonts for your scene's variables; a block in its default look is the clearest sign of a pasted-in piece.
- Keep it self-contained: its own timeline, no randomness, no clock. Do not add a CDN script, remote font or remote image; the render has no network.

Check a `--frame` just after the cue (placed, readable, clear of captions and focal element). Then a frame before the cue: it must not be visible yet.
