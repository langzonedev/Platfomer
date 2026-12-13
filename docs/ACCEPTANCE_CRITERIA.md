# Acceptance criteria
Automated: stable floor, acceleration/brake, variable jump, coyote time, jump buffer, local lever, spring, checkpoint/seed retention and all levels solvable. Runtime: real Android landscape, simultaneous direction+jump, tap vs hold, pointer cancellation, no stuck keys, 60 fps target, readable HUD, clear puzzle cues, instant retries, progress after refresh, offline after first successful cache, clean launch from deployment URL. Device and hosted URL gates pending. No public arcade release until accepted.

Ghost control gate: no persistent movement/jump chrome; drag relative to first contact; independent simultaneous touch; release/cancel/blur reset; contextual action above touch zones; menu and pause remain accessible. Automated mocked events complement, not replace, Android testing.

Immersion gate: no floating gameplay words or event messages; contextual interaction symbol remains available in range during play; menu help and progression panels remain available.

Expansion gate: all six levels traversable, raft carries standing player, shadow absent in void and present on real platforms/activated bridges, existing save migration, no hardcoded level count. Device gameplay remains pending.

Living-world gate: core required for exit, local switches and persistent bridge state, readable hazard warning phases, shield/grace and retry, hiding/stomp, all old and new levels traversable; ghost controls and shadow remain intact. Mobile validation of visual telegraph and encounter difficulty pending.

Cohesion gate: defeated creatures cease patrol and retreat at impact; pod source anchored in terrain with clear attachment, release and landing; scenery deterministic, varied by biome, rooted and non-colliding; no gameplay text or movement changes. Actual visual cohesion remains human acceptance.

Progression gate: all ten revised routes complete with normal simulation inputs; difficulty focus increases by chapter; raised dependent switches reject ground-only and out-of-order activation; every checkpoint sits on terrain; no short wobbling ocean surface strokes. Phone testing remains mandatory for subjective curve.

Transport gate: all 13 routes complete, moving deck carries standing rider on X and Y, detached jump retains normal control, shadow follows actual deck, original ferry preserved, chapter-10 completion unlocks reopened routes, physical supports match visual mechanisms. Phone validation pending.

Regional gate: 13×10, original routes retained, region lock until preceding trial (legacy migration exception), stage unlocks, relic persistence, local powers, 130 route checks, guardian finale and final mother tree; map replay and no extra gameplay HUD. Device acceptance required.

Finale guardian trial: three rooted light relays are activated in order, during visible open windows, before the final waystone awakens. No added combat HUD. Region powers also work on original stage eight after the corresponding relic is recovered. Legacy replay routes return to the next accessible stage.

Tablet/guardian gate: active gameplay suppresses native multi-touch and WebKit gesture events without blocking single touch, menu/map pan remains available; relays accept a local early tap and resolve during open window, cancel if player leaves, activate once and in order; no exit before all relays. Validate on tablet in browser/PWA; mocked gesture events cannot prove browser behaviour.

Crossing gate: each region has an activatable bridge in early stages and recurring later; distinct bridge types, visible deployment, no collision/shadow until new deck fully deployed, one-time activation survives retry, no permanent HUD, preserved original route IDs and saves. Real-device visual review pending.

Polish gate: stable world-space peaks under camera translation; no base movement constants changed; all 130 normal routes traversable; regional powers functional; echo routes locked until all region finales, save migration preserves completion, thirteen return routes traversable, persistent returning lights and final reward. Weather and light remain readable with reduced motion. Real-device review pending.

## v0.7.1 — bridge contact
Replaces the earlier full-deployment collision gate. Visible horizontal bridge sections support the player as they extend, raised decks carry a standing rider, and hinged deck tops use their actual slope. Collision and shadows derive from the deployment pose; the unbuilt gap remains empty. All nine styles retain their visual identities. Original instant bridges, save records and base movement are unchanged. Automated tests verify actual no-wait crossings, partial contact and shadow gaps. Physical-device visual review remains pending.
