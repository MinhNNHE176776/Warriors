# Origin campaign — Rỉ Sắt đến Chân Lửa

Summary: Phần mở đầu có thể chơi của Into the Wild, chuyển thể lời thoại mới bằng tiếng Việt. Người chơi bắt đầu là Rỉ Sắt, gặp các mèo ThunderClan, học cách sinh tồn và giúp Yellowfang. Đây là một cung truyện mở đầu, không phải toàn bộ series.

## Overview

User direction supersedes the old six-stage Firepaw intro: start as Rusty, distinct acceleration and two-hand attacks, supporting cats with their own personalities and task-driven movement. PC keyboard/mouse remains the target. Solo authoring using design-system lenses; no independent creative-director sign-off or specialist-agent review claimed.

## Detailed Design

State q=0..14 advances only on the required event; q=15 is completion/free exploration. Sequence: Smudge garden conversation → forest edge → nonlethal Graypaw spar → Bluestar invitation → farewell Smudge → physical Lionheart escort → Longtail collar challenge → Bluestar naming → Lionheart run/jump/stalk training → hunt and deposit three prey → Ravenpaw patrol and report → Spottedleaf herb collection and return → feed wounded Yellowfang → physical escort into medicine den → Bluestar report.

Naming changes the hero from Rusty to Firepaw. Actual movement distance, landing, prey delivery and healer return trigger completion; dialogue alone cannot bypass them. Two attack contacts occur at phases .28/.62 of .85s, with separate left/right rigid arms. Sparring is nonlethal. Run momentum builds over .28s from walking speed 175 to running speed 360.

Eleven NPCs have different profiles and jobs: Smudge garden/home attachment; Lionheart guide/guard; Longtail suspicious guard; Graypaw private rabbit stalk/pounce; Ravenpaw cautious scent patrol; Dustpaw competitive drills; Sandpaw impatient training; Spottedleaf gentle medicine work; Yellowfang irritable recovery; Bluestar leader; Tigerclaw border patrol. NPC jobs do not consume player quest prey. Positions persist, escorts physically walk and wait for a player behind them.

Decision cadence .2s; one queued route request per .25s, route-cache bound 96. Direct collision-checked segments precede A*. NPC raster poses use 16 phases; player 32. Existing 128MiB retained-pixel raster limit and bounded simulation catch-up remain.

## Edge Cases

Old saves migrate by previous stage into the new arc, preserving inventory and valid coordinates. Mid-escort saves reconstruct the route. Feeding consumes carried prey; withdrawal from the fresh-kill pile transfers food without creating it. Repeated conversation/deposit/report cannot duplicate progression or XP. Yellowfang remains hidden until her encounter. Garden fence has a real gate. Save/resume restores NPC jobs and positions. Manual player testing is separate from VM and CI results.

## Dependencies

origin-story.js adapts existing game.js input, actions, dialogue, persistence, navigation and HUD. world-art.js remains authoritative for walk-in rooms, stairs, rocks and collision. characters.js samples animation; painted-art.js renders source-texel rigid arms over the independent body mesh. Existing painted environment assets are retained. No pinned external Web engine API reference or formal registry/index exists for this minimal project.

## Acceptance Criteria

Complete q0→15 through real game events; both attack contacts register exactly once; training requires movement; escorts have no teleports; food and reports deduplicate; old and mid-escort saves resume. Every painted model retains connected silhouette and planted feet across eight states. Arm segment lengths and raster area remain invariant under animation; arm weights cannot move torso/head/tail probes. Chromium must exercise PC controls, walk-in rooms, climbable terrain, workshop, naming and persistence without missing assets or JS errors. Expanded-cast frame intervals must stay within the comparative regression guard versus the preceding optimized release; this is not a hardware FPS guarantee.
