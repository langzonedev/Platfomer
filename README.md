# Tavi: The Wandering World (Platfomer)
Lang Systems Arcade • v0.7.1 bridge contact candidate, 13 December 2026.

Original landscape-first 2.5D platformer about a wayfinder reconnecting a living world. 130 stages across 13 regions, ten per region (117 new authored-recipe stages plus 13 preserved originals). Heartlights rekindle waystones; optional waylights reward exploration. New predators, concealment, defensive stomps, protective shells, warning-based falling pods, pulsing thorns and multi-switch bridges. No accounts, dependencies, external assets or backend.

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

Campaign map: regions contain stages 1–10; stage 3 recovers a regional relic, stage 8 is the original route, stage 10 is a guardian trial. Four functional regional powers (glide, air hop, root resonance, living ward) are reused across differently named relics. Powers are active in their region's new stages after discovery, original stages retain their physics. Old saves retain original stage completions and best waylights, unlock corresponding regions; new stages are not falsely marked complete. The map allows replay of unlocked stages. The final mother-tree region is last.

Finale guardian trial: three rooted light relays are activated in order, during visible open windows, before the final waystone awakens. No added combat HUD. Region powers also work on original stage eight after the corresponding relic is recovered. Legacy replay routes return to the next accessible stage.

Gameplay uses a mode-scoped native gesture guard (including multi-touch and WebKit gesture events); menu/map can scroll normally. Guardian relays have larger reach and longer ready windows; a tap made early is queued until the current relay opens, as long as Tavi stays nearby. Saved progress and original controls are unchanged.

Activatable crossings occur throughout all thirteen regions, with nine bridge forms: drawbridge, lift, mushroom caps, floating pontoons, sliding rail deck, folding bridge, living vine, suspended rope and root bridge. New campaign bridges animate into place and only become walkable once deployed. Existing original routes keep their geometry, but their existing bridges receive regional visuals. Context controls stay local and forgiving.

Arcade catalogue card artwork and preview: [arcade-card.html](arcade-card.html), [integration notes](docs/ARCADE_CARD.md). Return to Arcade link added to menu. Existing gameplay gesture guard retained; service worker restricted to this game's path.

The Returning Light: fixed mountain ridges, regional weather and night lights, modest regional difficulty scaling, eight power families, mixed transport encounters and limited shield grace. Completing all region finales opens one optional echo route per region; return via the map, activate newly opened crossings and recover 13 returning lights for the Keeper of the Reach conclusion. Existing stage IDs and records retained.

The carrier whistle returns a carrier smoothly to its dock and holds briefly, rather than teleporting. The final mother-tree completion pauses for a short in-world restoration ceremony before the return-journey screen. Later shield pickups do not regenerate on retry.

Return journeys begin near the restored waystone, so the player explores the newly accessible area without having to repeat the whole stage. Earlier bridges remain restored. Later enemy encounters have slightly quicker patrols, fewer replenishing shells and a brief loss of momentum when a shield absorbs contact. Three later guardian trials combine transport and ecological hazards.

## v0.7.1 — bridge contact
Replaces the earlier full-deployment collision gate. Visible horizontal bridge sections support the player as they extend, raised decks carry a standing rider, and hinged deck tops use their actual slope. Collision and shadows derive from the deployment pose; the unbuilt gap remains empty. All nine styles retain their visual identities. Original instant bridges, save records and base movement are unchanged. Automated tests verify actual no-wait crossings, partial contact and shadow gaps. Physical-device visual review remains pending.
