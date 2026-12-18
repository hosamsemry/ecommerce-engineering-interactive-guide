# Ecommerce Engineering — Complete Guide & Interactive Video

A practical backend & software engineering reference for building reliable ecommerce systems — paired with a standalone **Interactive Video Player** featuring neural TTS voiceover, Web Audio sound effects, synchronized captions, 10 hands-on simulators, and 20 quiz checkpoints.

## Contents

- [`index.html`](index.html) — Standalone HTML/CSS/JS interactive video player (**10 fast-paced narrated modules**, **74 kinetic visual beats** switching every ~12–15s, **animated SVG diagrams**, **10 hands-on simulators**, **20 quiz checkpoints**, and an interactive **22-question Interview Trainer** with saved progress).
- [`ecommerce_engineering_complete_guide.md`](ecommerce_engineering_complete_guide.md) — Complete 30-chapter engineering guide featuring **8 Mermaid architecture, sequence, state & ER diagrams** and **22 structured interview model answers** (*Invariant → Failure Mode → DB Mechanism → Test & Monitor*).

## Quick Start

Open `index.html` directly in your browser, visit GitHub Pages once enabled (`https://hosamsemry.github.io/ecommerce-engineering-interactive-guide/`), or run a local static server from the repo root:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

### Regenerate Voiceover Audio (Optional)

```bash
uv run --with edge-tts python3 interactive-video/scripts/generate_audio.py
```
