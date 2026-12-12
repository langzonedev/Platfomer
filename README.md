# Tavi: The Wandering World (Platfomer)
Lang Systems Arcade • v0.1.0 first-look candidate, 13 December 2026.

Original landscape-first 2.5D platformer about a wayfinder reconnecting a living world. Three short levels, optional waylights, a watermill bridge and a spring-flower crossing. No accounts, dependencies, external assets or backend.

## Run
From repo root, run `python -m http.server 8000` and open http://localhost:8000. Direct file opening is not supported because the browser loads ES modules. For phone testing use a static HTTPS host or the PC's LAN IP on a trusted network (offline service worker requires secure context). Proposed Pages URL: https://langzonedev.github.io/Platfomer/ (requires Pages configuration; not verified).

Move with left thumb pad, A/D or arrows; jump with right button or Space (hold for height); contextual action ✧ or E. Rotate landscape. Pause top left; level unlock and best seed count saved locally when storage available. No forced collectibles or lives.

## Verify
`node tests/engine.test.mjs` — deterministic physics and scripted completion checks. See [handoff](docs/HANDOFF.md), [acceptance](docs/ACCEPTANCE_CRITERIA.md), [architecture](docs/ARCHITECTURE.md) and [product brief](docs/PRODUCT_BRIEF.md). Source candidate, not verified public release.
