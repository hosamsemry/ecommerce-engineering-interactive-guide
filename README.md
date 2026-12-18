# Ecommerce Engineering — Complete Guide & Interactive Video

A practical backend & software engineering reference for building reliable ecommerce systems — paired with a standalone **Interactive Video Player** featuring neural TTS voiceover, Web Audio sound effects, synchronized captions, 10 hands-on simulators, and 20 quiz checkpoints.

## Contents

- [`ecommerce_engineering_complete_guide.md`](ecommerce_engineering_complete_guide.md) — Complete 30-chapter engineering guide covering Catalog, Pricing, Inventory concurrency, Cart/Checkout, Order State Machines, Payments/Webhooks, Shipping, Returns, Architecture/Outbox, APIs, Security, Testing, Observability, Flash-Sale Scaling, and Mental Models.
- [`interactive-video/`](interactive-video/index.html) — Standalone HTML/CSS/JS interactive video experience (10 narrated modules, ~13.8 minutes of neural voiceover + 10 interactive labs).

## Quick Start

Open `interactive-video/index.html` directly in your browser, or run a local static server:

```bash
python3 -m http.server 8080 --directory interactive-video
```

Then visit `http://localhost:8080`.

### Regenerate Voiceover Audio (Optional)

```bash
uv run --with edge-tts python3 interactive-video/scripts/generate_audio.py
```
