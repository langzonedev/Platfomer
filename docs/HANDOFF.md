# First human handoff — v0.1.0
Date: 2026-12-13. Repository langzonedev/Platfomer, main candidate. Highest supported state: source candidate with deterministic engine checks; not runtime-verified. Executed in authoring isolate: idle and floor; speed and braking; variable jump; coyote time; jump buffer; lever and bridge persist; spring; checkpoint and seed retention; three levels traversable. Browser rendering, touch, offline, installability, CI and hosting not independently verified. First test: play three levels in landscape on Android; report movement, jump release, camera, control placement, visual identity, difficulty, puzzle discovery and desire to replay. No arcade catalogue changes. Next loop: movement tuning over content expansion. Art and naming provisional. No separate agents available. Regression: node tests/engine.test.mjs.

## v0.1.1 — human feedback
Operator liked first pass but requested removal of intrusive controls. Invisible left floating drag zone and right jump zone; context action only when needed. No physics/level changes. Updated cache version. Added mocked pointer regression in CI; actual phone feel and public delivery still require verification.

## v0.1.2 — immersion feedback
Removed the floating message element and its renderer (tutorial hints, checkpoint/retry messages and puzzle notices). Kept level/collectible HUD, menu guidance, visual feedback and contextual action symbol. No mechanics or level changes. Bumped service worker cache; added UI regression. Actual phone experience pending operator verification.

## v0.2.0 — world expansion
Added Ripple Coast (stepping stones), Copperpeak Crossing (moving raft) and The Lantern Reach (combined mechanics). Shared collision/visual/shadow surfaces; shadow clipped to real receiver and faded with height, absent in voids. Expanded save migration and dynamic progression. Old final level with zero collected waylights may need replay because v0.1.x did not persist completion separately. No controls or floating messages restored. Scripted six-level routes validated in authoring isolate; real phone difficulty, art and performance remain human gates.

## v0.3.0 — living world
Ten chapters; four longer wilderness chapters. Heartlight objective and visual waystone state, predators, hiding, defensive stomp, shells, thorn and pod timing, two-switch bridge sequence, mother tree finale. No new touch controls or floating text. Save key retained; old completion ambiguity remains for zero-waylight final chapters. See WORLD_BIBLE. Actual phone usability, art polish, difficulty and performance remain human gates. Same-session role review, no independent agent claim.

## v0.3.1 — world cohesion
Restored Tavi display name, preserved storage key. Corrected stationary retreat and removal, rooted fruit hosts, visible attachment/landing, shellfruit plant, biome-specific palettes, scenery types and parallax landmarks. No geometry or controls changed. Art smoke/engine regression added; real-device visual/performance review remains required. Repeating fruit cycle is an abstraction, not a full ecology simulation.

## v0.4.0 — progression
Rebalanced all ten stages, retained movement tuning, made coastal water continuous and removed wobbling strokes. Two late linked elevated switches require local activation and prior switch; checkpoints and geometry updated. Test on phone from level one; verify actual ease, hazard legibility, timings and stable ocean. Scripted traversal is not human difficulty evidence.

## v0.5.0 — playful crossings
Added three post-restoration levels (11–13) and shared moving-platform physics on both axes, cable rails, vertical hoists and suspended carriers. Existing ten chapters unchanged. Local save migration retains unlocked progression. Original ghost controls, surface shadows and motion tuning retained. Validate actual phone timing, art and feel before arcade promotion.

## v0.6.0 — regional campaign
13 regions, 130 stages, stage 3 relic and stage 10 guardian trial, 13 preserved originals at stage 8. Original IDs stable. Legacy progress migrates into corresponding region access and original stage records; new stages require play. Stage map accessible from menu/pause/completion. Generated layouts use authored recipes and shared mechanics; independent visual design and human balancing remain follow-up. Functional power families and campaign progression tested; actual device fun/UX pending.

Finale guardian trial: three rooted light relays are activated in order, during visible open windows, before the final waystone awakens. No added combat HUD. Region powers also work on original stage eight after the corresponding relic is recovered. Legacy replay routes return to the next accessible stage.

## v0.6.1 — tablet and guardian refinement
Tablet pinch-zoom mitigation: active play root touch-action:none and non-passive capture gesture guards, released logically on menu/pause. Guardian activation radius 44→66 horizontal, 30→55 vertical; ready window 80–86%, larger stable contextual button and queued activation if tapped while closed. Queue cancels on leaving range/respawn and cannot activate a later relay. No new permanent controls, no level or save changes. Actual tablet browser gesture validation remains required.

## v0.6.2 — living crossings
Bridge encounters distributed throughout all regions, nine biome styles, animated new decks, large contextual action. All 130 routes and bridge collision/activation checks run; phone/tablet visual enjoyment remains human validation. Original level geometry retained; original bridge visuals upgraded.

## v0.6.3 — arcade card and integration
Original cover artwork and self-contained card, return-to-arcade menu link, scope service worker to game path. Existing catalogue independently hosted; catalogue editing access unavailable, so card integration remains pending. Gameplay input unchanged.

## v0.7.0 — the returning light
Stable mountain ridge vertices, region weather/light, revised power assignments and subtle region difficulty, mixed ride recipes, shorter shield grace, post-campaign echo paths and completion record. Original stage IDs and save key retained. Automated traversal and effect tests required; device art/game feel remain unverified.

Return journeys begin near the restored waystone, so the player explores the newly accessible area without having to repeat the whole stage. Earlier bridges remain restored. Later enemy encounters have slightly quicker patrols, fewer replenishing shells and a brief loss of momentum when a shield absorbs contact. Three later guardian trials combine transport and ecological hazards.

## v0.7.1 — bridge contact
Replaces the earlier full-deployment collision gate. Visible horizontal bridge sections support the player as they extend, raised decks carry a standing rider, and hinged deck tops use their actual slope. Collision and shadows derive from the deployment pose; the unbuilt gap remains empty. All nine styles retain their visual identities. Original instant bridges, save records and base movement are unchanged. Automated tests verify actual no-wait crossings, partial contact and shadow gaps. Physical-device visual review remains pending.

- Night lighting: replaced player-centred ambient glow with fixed trail lanterns alongside existing checkpoint/switch lights. Ability effects unchanged. Added regression coverage; device visual QA pending.

## v0.8.0 — cumulative mastery
Earned relic abilities persist across regions and on revisits, including migrated saves. Existing touch zones remain; hold jump to glide, tap again while descending to air-hop, then hold to glide again. Existing contextual relays and carrier calls, passive ward and grip remain. Generated jump encounters widen after glide and again after air-hop; legacy layouts and existing post-game echo routes are retained. Campaign traversal and engine checks executed in authoring isolate; physical device and difficulty QA pending. Dedicated ability-gated secret routes and full legacy layout redesign remain follow-up.

## v0.8.1 — collectible protection
Shield is a temporary one-hit shellfruit pickup only. No automatic shield at stage start, relic pickup, checkpoint or respawn. Existing relic records and permanent mobility powers retained; map guidance updated. Existing shell placement and retry rules retained. Engine and campaign checks run in authoring isolate; device playtesting pending.
