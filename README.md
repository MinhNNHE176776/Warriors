# Warriors — Lửa giữa rừng sâu · Anthropomorphic Edition

Game fan-made tiếng Việt lấy cảm hứng từ Warriors. Một chương có thể chơi với nhân vật mèo nhân hoá, nét viền đậm và mảng bóng cel. Không phải game chính thức; lời thoại và diễn giải nhân hoá được viết mới.

## Chạy
Mở `dist/index.html` bằng trình duyệt hiện đại hoặc phục vụ thư mục `dist` qua HTTP. Không cần build hoặc cài dependency để chơi. Các font Google Fonts có font hệ thống dự phòng.

## Chơi
- WASD / mũi tên: đi; Shift: chạy; Space: nhảy; giữ C: rình săn.
- F: vồ mồi khi ở gần con mồi trong nhiệm vụ săn, hoặc tấn công.
- E: tương tác; Q: dùng dược thảo; M: bản đồ; J: nhật ký; V: xưởng nhân vật; Esc: đóng cửa sổ/tùy chọn.
- Có nút cảm ứng tương ứng; nút Chạy/Rình trên cảm ứng bật/tắt chế độ. Nhấp mặt đất để đi tới vị trí đó.
- Nhấn “Tiếp tục” ở màn đầu để tải tiến trình localStorage trên trình duyệt hiện tại. Bản lưu cũ cùng key tiếp tục được hỗ trợ.

## Nội dung bản dựng lại
Firepaw là nhân vật điều khiển trong chương truyện. Bluestar, Graypaw, Yellowfang và Sandstorm ở trong rừng; Tigerclaw thực hiện bài kiểm tra chiến đấu. Mỗi mô hình có tóc/lông, tai, màu mắt, biểu cảm, vằn, trang phục và tỷ lệ riêng. Xưởng nhân vật xem được cả 6 mô hình với 8 trạng thái: idle, walk, run, jump, stalk, pounce, attack, hurt. Có phát/dừng, tua phase và đổi hướng. Đây là rig vector khớp, không phải sprite sheet bitmap hay mô hình 3D.

Nhảy có độ cao thực, lấy đà và tiếp đất. Rình di chuyển chậm, còn chạy gần con mồi sẽ làm nó hoảng. Vồ nhận kết quả tại thời điểm chạm; các hành động không chồng lệnh. Tigerclaw có wind-up trước khi ra đòn, recoil khi người chơi trúng đòn và cú quét có thể tránh bằng nhảy đúng lúc. Trạng thái chơi đóng băng khi mở đối thoại/modal. Rừng chiếu xiên 2,5D, sắp xếp lớp và làm mờ cây chắn nhân vật.

## Skill đã sử dụng
Chi tiết theo từng lượt: `production/skill-usage.md`.
- `skill-router` (adapter Codex từ duckop102/skill-router): chọn quy trình theo yêu cầu dựng lại.
- Game Studios `asset-spec`, chế độ solo: đặc tả dàn nhân vật và animation, bám `design/game-brief.md` và ảnh chart người dùng gửi. Không thực hiện/không tuyên bố đã qua art-bible hay đánh giá độc lập từ art-director/technical-artist.
- `sites:sites`: đóng gói và phát hành vào Site hiện tại, giữ nguyên audience riêng tư.
- Cloud runtime / desktop: hướng dẫn chạy, giới hạn preview và kiểm tra bản dựng.

Bộ 75 skill Game Studios + 3 alias nằm tại `.claude/skills`, expose qua `.agents/skills`. Mã Skill Router gốc ở `tools/skill-router-upstream`, adapter ở `.agents/skills/skill-router`. Native hook/status line Claude Code không tự chạy trong Codex. Commit nguồn được khóa tại `skill-installation.lock.json`; phạm vi cài là workspace, không toàn tài khoản/desktop.

## Kiểm tra & bản xuất artwork
`node --check dist/characters.js` và `node --check dist/game.js` kiểm tra cú pháp.

`node tests/smoke/story-flow.cjs` kiểm tra luồng truyện, lưu/tải, nhảy, chạy/rình, đóng băng action, khóa hành động, bắt mồi đúng thời điểm, trúng đòn, né khi nhảy và lấy mẫu 6 nhân vật × 8 trạng thái × 5 phase. Đây là VM với DOM/Canvas mô phỏng, không phải playtest trình duyệt.

Các lệnh `node tools/export-art.cjs`, `node tools/export-scene.cjs` và `node tools/export-motion.cjs` xuất rig/world thực bằng `@napi-rs/canvas` (có trong môi trường tạo bản này); motion còn dùng `ffmpeg`. Những công cụ này chỉ dành cho tác giả, không phải dependency runtime của game. Output ở `production/qa/evidence`. Artwork/GIF xuất trực tiếp từ renderer không phải ảnh chụp UI trình duyệt. Báo cáo giới hạn xác minh tại `production/qa/rebuild-2026-12-04.md`.
