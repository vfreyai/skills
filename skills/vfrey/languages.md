# Language versions

One idea, one video per language. vfrey has no model, so **you translate**: one script file per language, and vfrey renders each.

## Steps

1. Write the base script `scripts/<idea>.json` and design the scene as usual.
2. Translate it to `scripts/<idea>.<lang>.json` per language (`.vi.json`, `.es.json`, `.ar.json`), same shape; an optional `"language"` must match the file's code.
3. Run `npx vfrey tick --now --about "<subject>" --script scripts/<idea>.json --scene scenes/<idea> --series <id> --languages vi,es,ar` (no `--engine`; the series' is used).
   - `--languages` lists the videos to make; list the base language too (`en,vi,es`) to get the original. A missing language file stops the run before anything renders, with a `Fix:` naming it.
   - Do not pass `--voice`: each language gets its own free voice, chosen by its code. Put `"voice"` in a language file to choose one.
   - **A series on an English voice needs nothing changed:** a Kokoro series reads other languages with the free multilingual voice (`supertonic:F1`, or `M1` for a male Kokoro voice) and keeps Kokoro for English. Do not run `desk series update --voice` for this. If the run stops with `The multilingual voice is not installed`, run its `Fix:` (`npx vfrey voice install --language <code>`) and the same tick again. If a `Fix:` says to put `"voice": "..."` in the language script, do that (a `--voice` flag is refused with `--languages`).
   - **Voice quality:** without the multilingual voice the system voice reads other languages and sounds robotic; `npx vfrey voice install --language vi` (sizes and licence: `voice.md`) speaks 31 languages, English included. Chinese and Thai have no free local voice yet: the system voice reads them (ElevenLabs, with the person's own key, is the natural option there). A `Tip: this is a computer voice. ...` on a non-English run: offer `npx vfrey voice install --language <code>` first, ElevenLabs second.
   - Voices: `supertonic:F1` to `F5`, `M1` to `M5`, each speaks every language; `npx vfrey voice list --language vi` shows what is ready.

## How to translate

- Keep every claim. Do not add, drop or strengthen one; do not invent a statistic, name or quote for the new language.
- Adapt idioms, jokes and examples so they read naturally; keep numbers, units and names right.
- Keep the hook first and the same number of lines where you can, so the shared scene's beats line up.
- The scene is shared, so it must not hard-code the title or any on-screen words: draw `vfrey.script.title` (HTML) or `useScript().title` (Remotion), which are this language's `title`.
- Respect the length limits per language: 4 to 30 lines, at most 220 characters a line, 6 to 180 s of speech. Measure the speech, not the word count: run `series kit` for the measured pace and time a draft (`voice.md`). Supertonic reads about 2.5 to 3 words a second in Vietnamese and 3 in French and Spanish, a 0.4 s pause per line break.
- Translate `title` (100 characters at most) and `hashtags` (start with `#`, in forms that language uses). Add `"subject"` in the new language when the title does not carry the topic's key words.
- Right to left (Arabic, Hebrew, Persian, Urdu): write normally; captions and the default template run right to left. In your own scene use `dir="rtl"` and check a `--frame` (`captions.md`).

## What you get

- One run per language sharing the scene (and media plan), each with its own voice, timing, captions and covers; captions and music are inherited from the base script when a language file sets none.
- `videos/<date> <title>.<lang>.mp4` with `.srt`, `.vtt`, `.txt`; timing per language in `scenes/<idea>/vfrey/timing.<lang>.json`.
- One idea with a tab per language in the dashboard; `language` and `ideaId` on each job in `tick --json`.
- `script.language`: lines that do not read as the file's language reject that run (the others render); fix the file or its name.
