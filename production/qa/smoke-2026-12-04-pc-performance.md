# PC performance regression — 2026-12-04

Skill: smoke-check quick --platform pc. Checklist source: `production/qa/smoke-tests.md`. Web/Canvas; minimal workflow, không có sprint QA plan bắt buộc. Project coherence: 0 DIFFERS, 3 NOT CHECKED (Web reference, Vite bundler, Godot-only project check); không coi các mục này là đã kiểm chứng.

## Final automated gate

[CI 47342832589](https://github.com/MinhNNHE176776/Warriors/actions/runs/47342832589), head `2590986eba2925486f7d01114e2bdb6088b5d3d3`: game + browser PASS.

- `npm run check`: PASS.
- `npm test`: 417 assertions về chương truyện, hunt/combat, save/migration, pause, đi vào/ra hang và leo đá; 360 pose pixel checks, 8 exterior masks, 8 proximity checks, 28 layout pairs: PASS.
- Chromium PC: **6 passed, 0 skipped, 0 unexpected, 0 flaky**, 84.21 giây. 5 bài gameplay: boot/quest, bảy cửa và services, cả hai đỉnh + jump/save/reload, cast/ages/eight animations workshop, keyboard/mouse/map/1280 × 720 resize. Bài thứ sáu đo completed frame cadence trước/sau ở ba cảnh, có camera pan, và kiểm tra retained cache không vượt cap.
- Kiểm tra cửa đo tốc độ dịch chuyển theo elapsed simulation time <=175.01 world px/s thay vì ràng buộc 7 px/frame cũ: vòng lặp mới có catch-up substeps, nên nhiều bước vật lý trong một frame là hợp lệ. Vẫn phát hiện teleport, vẫn dùng W/S thật và yêu cầu >3 mẫu.

## Review hình ảnh

Bằng chứng Chromium thật: `evidence/pc-performance/`. Tác giả đã mở và xem cảnh camera-pan (cached moving actors), medicine exterior, Highrock summit và PC 1280 × 720. Không thấy mất mảnh nhân vật/công trình hoặc khe chữ nhật trong cỏ ở các ảnh đã xem; UI rõ và chân đứng đúng cảnh. Các ảnh medicine interior/ridge/workshop/map cũng được giữ để review. Không mô tả ảnh native export thành browser screenshot; không có xác nhận manual playthrough của người dùng.

Art nguồn giữ nguyên; grouping của cỏ giữ layer quanh nhân vật, clip poses có cache từ rig gốc. Số liệu tương đối và giới hạn hardware/CPU/GPU nằm trong `../polish/full-report-2026-12-04.md`. Cloud preview trước đó có relay/sign-in limitations; lần này dùng workflow Chromium sẵn có của repo, không dựng đường browser thay thế trên Cloud host.

## Verdict

**PASS (quick — story coverage scan và full manual Batch 3 không chạy).** PC automated critical paths, performance comparator và author screenshot review qua. Không phải chứng nhận 60 FPS trên mọi máy hoặc full platform/manual QA. Không thêm tối ưu mobile.
