# Tavi: The Wandering World (Platfomer)
Lang Systems Arcade • v0.5.0 playful crossings candidate, 13 December 2026.

Original landscape-first 2.5D platformer about a wayfinder reconnecting a living world. Thirteen levels: ten original chapters and three reopened transport routes. Heartlights rekindle waystones; optional waylights reward exploration. New predators, concealment, defensive stomps, protective shells, warning-based falling pods, pulsing thorns and multi-switch bridges. No accounts, dependencies, external assets or backend.

## Run
From repo root, run `python -m http.server 8000` and open http://localhost:8000. Direct file opening is not supported because the browser loads ES modules. For phone testing use a static HTTPS host or the PC's LAN IP on a trusted network (offline service worker requires secure context). Pages: https://langzonedev.github.io/Platfomer/.

Drag anywhere on the left half from the initial touch (floating origin), or use A/D or arrows; tap/hold anywhere on the right half to jump, or Space; contextual action ✧ or E. Movement and jump zones are invisible. Independent touch pointers allow simultaneous movement and jumping. Rotate landscape. Pause top left; level unlock and best seed count saved locally when storage available. No forced collectibles or lives.

## Verify
`node tests/engine.test.mjs` — deterministic physics and scripted completion checks. See [handoff](docs/HANDOFF.md), [acceptance](docs/ACCEPTANCE_CRITERIA.md), [architecture](docs/ARCHITECTURE.md) and [product brief](docs/PRODUCT_BRIEF.md). Source candidate, not verified public release.

Gameplay has no floating text, tutorial prompts or event notifications. Discover the level through visual cues; control guidance stays on the menu. Context action remains visible when available.

Shadows project only onto actual terrain, bridges and moving platforms, with edge clipping and distance fade. Existing three-level saves migrate; an old completed final level with zero collected waylights cannot be distinguished from an unfinished one and may need replaying.

See [world bible](docs/WORLD_BIBLE.md). No new permanent controls or gameplay text. Legacy storage key remains unchanged. Test new chapters in landscape; timing and difficulty need device feedback.

World cohesion: fixed-position brambleback retreat; rooted canopy fruit with attached stem, descent and landing; distinct biome scenery and parallax. No level geometry or movement tuning changes. See the world bible for ecological rationale.

All ten stages now have an authored skill tier and revised routes, from forgiving gaps to sequential raised controls and combined hazards. Water rendering uses continuous gradients rather than animated short surface strokes. Movement constants, save identity and ghost controls are unchanged.

New: quarry hoist, suspended fruit carriers, water-channel trolley and a combined crossing. The rider moves with each platform on both axes; shadows use the same surface. Existing level-ten completion unlocks the new routes. No extra permanent controls.
