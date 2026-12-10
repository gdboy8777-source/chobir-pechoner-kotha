# ছবির পেছনের কথা — Remotion 2D animated short

Code-based 2D animation (React + SVG) in the approved *ছায়া-কাট* style, timed frame-by-frame to the real narration.

* `story/` – script, storyboard, `units.json` (every sentence / quote aligned to the narration audio)
* `scripts/align.mjs` – aligns script units to the narration waveform (pause-aware DP)
* `src/engine/` – the fixed-style character rig + scenes (new cast, props and 7 new locations added for this story)
* `src/film/` – shot list (`shots.ts`), audio-cue builder, overlays (handwritten letter, flashes, inserts)
* `scripts/plan.ts`, `sfx.py`, `mix.sh` – QA/plan, procedural SFX bed, final mix (narration + low Adana–Teental + SFX)
* `.github/workflows/render.yml` – the whole pipeline (QA stills → parallel chunk render → mix → verify → release)

Nothing is rendered locally; run the **render-film** workflow.
