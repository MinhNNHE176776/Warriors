# Nhật ký sử dụng skill

## 2026-12-04 — thêm hai repo do người dùng chỉ định

### Đã cài
- Claude Code Game Studios: 75 skill chính + 3 tên tương thích, giữ nguyên `.claude/skills`, references, scripts, docs, templates và agent definitions. Agent definitions được lưu nhưng không có agent nào được khởi chạy.
- Skill Router: mã plugin gốc tại `tools/skill-router-upstream`; adapter Codex tại `.agents/skills/skill-router/SKILL.md`; skill setup gốc được expose tại `.agents/skills/skill-router-setup`.
- Nguồn và commit chính xác: `skill-installation.lock.json`.
- Phạm vi: Cloud workspace `/workspace` và dự án Warriors; không phải cài toàn tài khoản hay cài trên máy desktop của người dùng.

### Đã thực sự áp dụng
| Skill / thành phần | Cách áp dụng | Kết quả cụ thể |
| --- | --- | --- |
| Skill Router: quy tắc upstream + adapter Codex | Dò skill trước khi làm; phân biệt game mới với game đã có mã nguồn | `/workspace/skill-routes.md`, `/workspace/AGENTS.md`, `AGENTS.md`; chọn project-stage-detect cho lượt này |
| Game Studios `project-stage-detect` | Đọc SKILL.md, resolve tier/engine/code root, chạy artifact-check, xem mã và test | `production/project-stage-report.md`: Pre-Production; thiếu brief và bằng chứng visual; không yêu cầu GDD/sprint ở minimal |
| Router scripts gốc | Test cô lập qua Node: reminder → tracker → statusline → reset | PASS; không đồng nghĩa hook native Codex đã được đăng ký |

### Chỉ đọc/tham khảo, không tính là đã thực hiện đầy đủ
- `skill-router:setup`: đọc để hiểu cài đặt Claude Code; không sửa status line của tài khoản.
- `art-bible`, `qa-plan`, `smoke-check`: đọc để chọn đúng quy trình/hiểu điều kiện; chưa hoàn tất các workflow này.
- Kiểm tra Node `tests/smoke/story-flow.cjs` được chạy lại và PASS. Không gọi đây là smoke-check toàn phần hay playtest trình duyệt.

### Bản game trước khi cài hai repo
Bản Canvas đang phát hành được dựng bằng Sites và hướng dẫn Cloud. Không gán ngược công lao dựng bản đó cho Game Studios. Lượt này thêm framework, routing, cấu hình và chẩn đoán; không thay đổi gameplay/đồ họa hay phát hành lại game.

## 2026-12-04 — dựng lại game với nhân vật nhân hoá và animation

- **skill-router**: đọc route và adapter trước khi làm. Chọn asset-spec theo yêu cầu hình ảnh/animation của game có sẵn; không tạo prototype trùng hoặc gán vai trò giả cho skill đã cài.
- **Game Studios / asset-spec (solo)**: áp dụng nhánh minimal, bám Label của brief thay vì yêu cầu art bible. Viết `design/game-brief.md`, `design/assets/specs/anthro-cast-assets.md`, `design/assets/asset-manifest.md`; cụ thể hoá 6 mô hình, rig chia khớp và 8 trạng thái; triển khai tại `dist/characters.js`. Yêu cầu người dùng đã xác định art/animation và cho phép dựng lại; không hỏi lại các xác nhận ghi file thường lệ. art-director và technical-artist không chạy, không có sign-off độc lập.
- **sites:sites**: tái sử dụng Site ID, kiểm tra audience, chuẩn bị source/archive và phát hành bản cập nhật. Helpers Sites không có trên filesystem; dùng Git/đóng gói trực tiếp, truyền credential qua stdin và chỉ giữ trong bộ nhớ.
- **cloud-environment-runtime / cloud-desktop**: xem trạng thái/hướng dẫn QA. Managed preview lỗi relay; trình duyệt từ chối file:// nên không thử vượt chính sách. Xuất artwork bằng Canvas trong Node để kiểm tra hình, không gán nó là screenshot hoặc browser playtest.
- **Không tính là đã chạy**: art-bible chỉ được đọc khi routing; không hoàn tất workflow đó. smoke-check không được chạy đầy đủ vì chưa có xác nhận/quan sát trình duyệt. Không có subagent được khởi chạy.
- Kết quả chính: nhân vật biped có tóc/markings/trang phục riêng, gameplay animation gắn input và thời điểm contact; workshop xem cả dàn cast, phát/dừng và scrub; thêm nhảy/rình săn thực; giữ luồng chương I và lưu/tải.

## 2026-12-04 — latest reference: soft painted fur and four life stages
- **skill-router + asset-spec (solo)**: route the user's new reference into an update of the brief/spec rather than treating the previous vector treatment as final. Current spec: `design/assets/specs/painted-evolution-assets.md`; earlier interpretation explicitly marked superseded.
- **image_gen** (tool, not a skill): generated a four-age orange-tabby atlas, cleaned its transparent background in a second call, then generated a coherent five-character supporting cast. Actual generated PNG assets are included in `dist/assets/`, not just displayed in chat.
- **Implementation**: new `painted-art.js` runtime segments the atlases into articulated parts; four hero forms selectable in the workshop, all eight motion states supported; story remains the Firepaw chapter. No automatic aging/four-campaign claim.
- **sites:sites**: same owner-private Site, push exact updated source, package and deploy as next version.
- Actual Canvas artwork exports were inspected. Node tests cover all painted models and four hero stages. Browser verification limitations remain as previously recorded; exports are not screenshots or a human playtest.

## 2026-12-04 — camp structures, rigs and matching environment art
- **skill-router**: read workspace routing and choose asset-spec for the existing level/visual request; no new project or unrelated skill applied.
- **Game Studios asset-spec (solo)**: use the minimal brief anchor and user's requested scope to produce `design/levels/thunderclan-camp.md`, `design/assets/specs/camp-world-assets.md` and ASSET-015–020. art-director/technical-artist were not spawned or claimed as reviewers.
- **image_gen**: generated painted ground, eight-structure atlas and six-item flora atlas using existing runtime painted artwork as style reference. A further flora transparency cleanup was generated; PNG alpha was checked before integration. Originals retained. Runtime assets were converted to WebP with alpha retained for delivery.
- **sites:sites**: keep the existing owner-private Site and source identity, push the exact source and deploy the matching archive.
- **Cloud runtime**: inspect the current environment and available preview infrastructure. Earlier managed preview relay failure remains unresolved; no forbidden file:// browser workaround is attempted.
- Concrete implementation: 8 physical structures / 9 named places including the leader cave, interactive recovery/stocks/training/care, saved camp state, collision-aware walking routes, per-layer wind/canopy/lichen motion, fixed ground shadows, water glints, sampled character joints and map/structure footprint overlays.
- Evidence: expanded story VM suite, actual Node Canvas exports (camp overview, eight-structure board and map/world rig). These are artwork exports, not browser screenshots; no human playtest or full smoke-check PASS claimed.

## 2026-12-04 — GitHub import and continued development
- skill-router: route repository work to the connected GitHub tools and Cloud repository guidance; no game-design pipeline or subagent needed.
- plugin-management: discover and suggest the missing GitHub integration; connection was subsequently confirmed.
- GitHub: authenticated login verified as MinhNNHE176776. CLI is used for repository creation and bulk Git push because those operations are not exposed by the connector's available tools; normal account authentication is used, no credentials written to source.
- Prepared a separate full-history checkout, npm development commands/lockfile, CI and portable instruction paths. Original Sites checkout remains intact.
- Re-ran syntax/game tests and reviewed tracked files/history for common credential patterns. Prior browser QA limitations remain unchanged.

## Confirmed GitHub import target
GitHub connector verified MinhNNHE176776/Warriors, empty/public with push permission. User explicitly supplied this repository after creation; update destination docs and import the prepared full history without changing its audience.

## 2026-12-04 — Walk-in camp, ground anchors and climbable terrain
- **Applied skill-router (Codex adapter)** before implementation; selected asset-spec for updated geometry/asset contracts and Sites for updating the existing hosted game. This remains instruction-driven routing, not native Claude hooks.
- **Applied Game Studios asset-spec, level:thunderclan-camp, solo.** Read original SKILL.md, project config, minimal brief Label, level brief, existing spec/manifest and technical-preference fallback. Updated ASSET-013/016–020 in place; added ASSET-021 den interior atlas and ASSET-022 textured climbable surfaces. User explicitly authorized the structures/rig/elevation changes; continued within that scope without renewed approval. art-director and technical-artist skipped in solo mode; no independent specialist validation claimed. No subagents.
- **Applied Cloud runtime** for environment status, workspace/preview guidance. **Applied Sites** for managed-preview attempt, preserving original Site identity/audience and publication workflow. Preview failed after an evidenced developer-server compatibility repair; browser testing remains unverified.
- **Used image_gen tool**, not a Game Studios skill: generated six den interiors against existing camp art. Integrated runtime WebP with source PNG retained.
- Read bug-triage and asset-audit while selecting the route; **did not apply them** (backlog triage and format/naming compliance do not perform this requested geometry fix). Installed skills are not counted as applied.
- Concrete implementation: real doorway/room movement, no whole-building fade, ground crop metadata, support-foot correction, root/crown rig markers, shared elevation for stone steps/ridge/camera/picking/routes, map climb routes, regression checks and render evidence. See production/qa/walkable-camp-2026-12-04.md.

## 2026-12-04 — Broken asset repair, spacious map and actual browser QA
- **Applied skill-router** before work. This is the Codex adapter, not activated Claude hooks/status line.
- **Applied Game Studios smoke-check (quick)**: read SKILL.md plus all six phase references; ran project-coherence and the Web test-run helper before/after fixes. Initial user report plus native render evidence established visual FAIL despite passing logic. Checklist is now production/qa/smoke-tests.md. Coherence reports three comparisons NOT CHECKED for this buildless Web project, with zero DIFFERS; this is not a proof of configuration coverage. The helper reads this custom npm runner by exit status and cannot infer zero-test counts; actual suite output records 417 assertions and 360 pixel poses separately.
- QA is separated into VM logic, actual Canvas pixel integrity, inspected artwork, and real Chromium UI controls/screenshots on GitHub CI. The Cloud preview relay timed out and the existing private Site browser reached a sign-in wall; no credentials were entered or access controls changed. Normal repository CI now installs/launches Chromium on its own Ubuntu runner. No browser installed or alternate preview server launched on the Cloud host. A successful CI run is required before publication; links and final results are in the smoke report.
- User explicitly authorized fixes, wider map and suitable QA. Source changes were implemented under that instruction after diagnosis; smoke-check's diagnostic role is distinct from the implementation work. Routine report/spec updates proceed under existing authorization without renewed approval. No subagents.
- **Applied Cloud runtime** for environment/package/preview guidance, **Sites** for original Site source synchronization and publication, preserving audience and ID. **image_gen tool** created an intact outcrop and ground material swatches; deterministic crops/atlas bleed cleanup use reproducible asset-preparation scripts. Image generation is a tool, not a Game Studios skill.
- Read qa-plan/playtest-report while routing, but did not apply them: there is no sprint/story scope to claim a plan for, and no new human playtest notes to fabricate. Asset-spec was used in earlier turns; this turn updates existing specifications to match the bug fix, not a new specialist-reviewed art spec.
- Previous QA gap acknowledged: asset-spec plus logic CI did not validate the visibly broken roof holes, stretched stone boxes and disconnected capsule rig. New regression checks assert whole silhouettes, proximity invariance, visible-foot contact, connected painted body, projected layout separation and real browser navigation/interaction/save behavior.

Final verification: smoke-check quick automated scope passed on PC, backed by Actions run 47329407125 and real Chromium captures in evidence/browser-pc. No manual/human answers were fabricated: critical control paths were executed in CI and images inspected in-session. Final suite: 417 VM assertions, 360 pixel poses, eight masks/eight proximity cases/28 separated pairs and five browser cases, all passed. Full coverage/long soak/physical devices remain outside this quick result. Latest user steering limits work to PC.

## 2026-12-04 — Lamp Keeper map reuse feasibility (read-only inquiry)
Applied skill-router to select public source/license inspection tools; no Game Studios art/QA pipeline applied to this inquiry. Search returned no licensing/source results, the web reader could not access the supplied site, and direct public HTML retrieval returned HTTP 403. Reuse permission, original asset source and technical format remain unverified. No Lamp Keeper files were copied or integrated; Warriors runtime and deployment were not changed. Await the user's asset/source link or ownership/permission information before choosing an integration approach.


### 2026-12-04 — Lush forest art from supplied screenshot

Applied skill-router (Codex adapter), asset-spec level:ThunderClan-camp --review solo, smoke-check quick --platform pc. Read upstream SKILL.md and applicable test/report references. Anchored to existing game brief plus supplied screenshot; no art bible or independent art-director/technical-artist review claimed. User already authorized implementation and original style-inspired art; routine spec/report writes and generation continued within that authorization. New flora/material source art generated with imagegen, transparent background corrected and checked before integration. Existing installation is distinct from this actual application; Claude router hooks are not activated in Codex.

Sites and Cloud runtime applied for existing owner-private Site publication and environment access. Smoke checks use project's npm/Canvas checks and existing GitHub CI Chromium keyboard/mouse regression suite. Browser evidence is recorded as CI evidence, not a Cloud browser playthrough or user-confirmed manual test. No mobile optimization or new mobile QA. Lamp Keeper's screenshot is a visual reference only; none of its game files copied.

Final glade evidence: `production/qa/smoke-2026-12-04-glade-art.md`; spec updates ASSET-017/024 and new ASSET-025 in `design/assets/specs/camp-world-assets.md`. Final GitHub CI 47334682518 passed game + all 5 PC Chromium cases on 658c043. Browser evidence captured on d2bfa46 (identical runtime); the only later change replaces a polling-duration-dependent door assertion with per-frame displacement sampling. No skipped/manual checks presented as passes.

### 2026-12-04 — PC frame pacing / lag fix

Applied skill-router (Codex adapter), perf-profile full (runtime input plus comparative browser data), and smoke-check quick --platform pc. Read the upstream instructions and applicable detection/test/report references. No agents or Claude hooks activated. User authorized algorithm changes and routine source/report writes; no renewed permission gate introduced.

Inputs found: Web source, project.yaml, actual Canvas tests, existing PC Chromium workflow, previous release source at 9d77966, prior glade QA. Performance FPS/frame/memory/draw-call budgets are unset after effective config resolution; enforcement defaults to warn. No invented budget/headroom or target-hardware pass. Initial native renderer probe located per-frame terrain/minimap reconstruction, hundreds of grass-card operations and moving-character triangle work. Native probes are not browser FPS; a later exhaustive readback attempt timed out and is not reported as a passing performance check.

Implemented bounded raster LRU, immutable ImageBitmap snapshots where supported, projected terrain tiles and static minimap cache, precomputed path segments/support broad phase, culled/tree and grouped meadow batches with exact actor-depth splitting, trimmed transparent batch area, cached 32-phase gameplay poses (live mesh for rig/large workshop), dirty/throttled HUD, and paused-scene reuse. HUD uses opaque panels instead of live backdrop blur. Original art files, collisions, story and saves remain the inputs to the same renderer/gameplay. Cache limit refers to retained RGBA pixel storage, not total browser memory.

Before/after Chromium benchmark uses source/CSS fixtures from the released commit and identical assets/viewport/runner; captures completed RAF intervals for camp walking, forest running and moving camera, plus render-call timing and cache statistics. CPU enqueue duration alone is not a GPU frame-time measurement. Existing five PC critical paths and pixel tests remain required. Final measurements, CI head and review evidence are recorded in the performance/QA reports. Sites and Cloud runtime applied for the same existing private publication.

Final performance output: `production/polish/full-report-2026-12-04.md`, QA `production/qa/smoke-2026-12-04-pc-performance.md`, raw JSON/screenshots `production/qa/evidence/pc-performance/`. CI 47342832589 on 2590986 passed all 6 PC cases (0 skipped/flaky/unexpected); completed frame intervals improved 56.54% in the same-runner comparison. Bounded <=20-ms simulation steps preserve elapsed movement timing; no target-user-hardware FPS guarantee.

### 2026-12-04 — Rỉ Sắt origin, NPC jobs and arm rig repair

Applied skill-router (Codex adapter), design-system solo for the origin-campaign GDD/state/events/edge cases, asset-spec character:origin-cast solo for atlas and anatomical rig requirements, smoke-check quick --platform pc for automated release evidence. Relevant upstream SKILL.md and references read; installed skills are not automatically applied. No Claude hooks/status line or multi-agent pipeline activated. Art-director/technical-artist skipped in solo; design lenses are author checks, not independent reviews. Existing user authorization covers routine design/spec/report writes and bug fixes.

The initial enlarged mesh-arm poses were visually wrong despite prior broad connectivity checks. User caught the tearing; that output is not accepted. Replacement partitions original texels into rigid upper/lower limbs, with rotation/translation only, torso-independent motion, per-cat connected-source contours and preserved source size. Added dedicated bone-length, limb-area and body-invariance checks, not merely existing broad screenshot assertions. Longtail tail and Yellowfang/Spottedleaf overlapping fur require explicit model treatment. Six original generated cats retained with source alpha and extraction metadata.

Implementation includes 15 origin objectives, old-save migration, physical escorts, task/voice profiles and independent NPC activity. Reports distinguish VM game-event simulation, native Canvas pixel/geometry checks, CI Chromium input/visual evidence, and human manual testing. Smoke failures are repaired under the user's explicit bug-fix request before rerunning the gate. Final release evidence and any unresolved checks are recorded in production/qa/smoke-2026-12-04-origin-rig.md. Sites and Cloud runtime apply only when publishing the existing private Site; audience preserved.

Final origin/rig evidence: CI47386152503 on0c93208 passed all7 PC Chromium cases; 417 legacy +575 origin assertions,600 native poses and2,040 rig poses passed. Visual review caught and repaired the expanded-cast scroll clipping after earlier test passes. Final screenshots/raw JSON in production/qa/evidence/origin-browser; report production/qa/smoke-2026-12-04-origin-rig.md. Human manual QA remains NOT ASSESSED.
