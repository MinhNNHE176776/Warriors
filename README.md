# Phát triển dự án từ GitHub

Yêu cầu Node.js 22+ (khuyến nghị 24). Sau khi clone repository:

```sh
npm ci
npm run dev
```

Mở `http://localhost:3000`. Đổi cổng bằng biến `PORT` nếu cần. Game cũng mở trực tiếp từ `dist/index.html`; không cần build hay server phía backend.

```sh
npm run check
npm test
```

CI trong `.github/workflows/ci.yml` tự chạy hai kiểm tra này khi push hoặc mở pull request. CI không phát hành game và không cần token/secrets. Test hiện tại là VM/logic; trình duyệt và thiết bị thật cần được chơi thử riêng.

- `dist/`: mã game và asset runtime.
- `assets/environment-sources/`: PNG nguồn cho art môi trường.
- `design/`: brief, level và asset specs.
- `tests/`: kiểm thử game.
- `tools/`: server phát triển, xuất artwork, tối ưu asset và Skill Router upstream.
- `.claude/`, `.agents/skills/`: Game Studios và adapter routing đã tích hợp.
- `production/`: nhật ký skill, bằng chứng và giới hạn QA.

Các script `npm run export:*` cần devDependencies đã cài; xuất GIF còn cần `ffmpeg`. Xem `docs/DEVELOPMENT.md` và `THIRD_PARTY_NOTICES.md`. Phần dưới giữ tài liệu của bản game đã phát triển trong Cloud.

---

# Warriors — Lửa giữa rừng sâu · Anthropomorphic Edition

Game fan-made tiếng Việt lấy cảm hứng từ Warriors. Một chương có thể chơi với nhân vật mèo nhân hoá, lông vẽ mềm, vằn tự nhiên và nhiều thời kỳ trưởng thành. Không phải game chính thức; lời thoại và diễn giải nhân hoá được viết mới.

## Chạy
Mở `dist/index.html` bằng trình duyệt hiện đại hoặc phục vụ thư mục `dist` qua HTTP. Không cần build hoặc cài dependency để chơi. Các font Google Fonts có font hệ thống dự phòng.

## Chơi
- WASD / mũi tên: đi; Shift: chạy; Space: nhảy; giữ C: rình săn.
- F: vồ mồi khi ở gần con mồi trong nhiệm vụ săn, hoặc tấn công.
- E: tương tác; Q: dùng dược thảo; M: bản đồ; J: nhật ký; V: xưởng nhân vật; Esc: đóng cửa sổ/tùy chọn.
- Có nút cảm ứng tương ứng; nút Chạy/Rình trên cảm ứng bật/tắt chế độ. Nhấp mặt đất để đi tới vị trí đó.
- Nhấn “Tiếp tục” ở màn đầu để tải tiến trình localStorage trên trình duyệt hiện tại. Bản lưu cũ cùng key tiếp tục được hỗ trợ.

## Nội dung bản dựng lại
Firepaw là nhân vật điều khiển trong chương truyện. Bluestar, Graypaw, Yellowfang và Sandstorm ở trong rừng; Tigerclaw thực hiện bài kiểm tra chiến đấu. Mỗi mô hình có tóc/lông, tai, màu mắt, biểu cảm, vằn và tỷ lệ riêng. Xưởng nhân vật xem được cả 6 mô hình, riêng nhân vật chính có thêm bốn thời kỳ Rusty → Firepaw → Fireheart → Firestar. Chương truyện hiện tại vẫn theo Firepaw; các thời kỳ còn lại là xem trước hình ảnh/chuyển động. Có 8 trạng thái: idle, walk, run, jump, stalk, pounce, attack, hurt. Có phát/dừng, tua phase và đổi hướng. Bản hiện tại giữ art lông mềm, không trang phục; atlas runtime được làm sạch phần lem từ ô bên cạnh. Animation dùng một lưới da liên tục theo khớp, thay cách cắt rời từng mảnh vốn gây mất thân và tay/đuôi rời. Đây vẫn là game Canvas 2,5D.

Nhảy có độ cao thực, lấy đà và tiếp đất. Rình di chuyển chậm, còn chạy gần con mồi sẽ làm nó hoảng. Vồ nhận kết quả tại thời điểm chạm; các hành động không chồng lệnh. Tigerclaw có wind-up trước khi ra đòn, recoil khi người chơi trúng đòn và cú quét có thể tránh bằng nhảy đúng lúc. Trạng thái chơi đóng băng khi mở đối thoại/modal. Rừng chiếu xiên 2,5D, sắp xếp lớp và làm mờ cây chắn nhân vật.

## Skill đã sử dụng
Chi tiết theo từng lượt: `production/skill-usage.md`.
- `skill-router` (adapter Codex từ duckop102/skill-router): chọn quy trình theo yêu cầu dựng lại.
- Game Studios `asset-spec`, chế độ solo: đặc tả dàn nhân vật và animation, bám `design/game-brief.md` và ảnh chart người dùng gửi. Không thực hiện/không tuyên bố đã qua art-bible hay đánh giá độc lập từ art-director/technical-artist.
- Công cụ `image_gen`: tạo atlas 4 thời kỳ và 5 nhân vật phụ theo ảnh tham chiếu mới; hình được tích hợp trong `dist/assets/`.
- `sites:sites`: đóng gói và phát hành vào Site hiện tại, giữ nguyên audience riêng tư.
- Cloud runtime / desktop: hướng dẫn chạy, giới hạn preview và kiểm tra bản dựng.

Bộ 75 skill Game Studios + 3 alias nằm tại `.claude/skills`, expose qua `.agents/skills`. Mã Skill Router gốc ở `tools/skill-router-upstream`, adapter ở `.agents/skills/skill-router`. Native hook/status line Claude Code không tự chạy trong Codex. Commit nguồn được khóa tại `skill-installation.lock.json`; phạm vi cài là workspace, không toàn tài khoản/desktop.

## Kiểm tra & bản xuất artwork
`node --check dist/characters.js`, `node --check dist/painted-art.js` và `node --check dist/game.js` kiểm tra cú pháp.

`node tests/smoke/story-flow.cjs` kiểm tra luồng truyện, lưu/tải, nhảy, chạy/rình, đóng băng action, khóa hành động, bắt mồi đúng thời điểm, trúng đòn, né khi nhảy và lấy mẫu dàn nhân vật, 4 thời kỳ × 8 trạng thái × 5 phase. Đây là VM với DOM/Canvas mô phỏng, không phải playtest trình duyệt.

Các lệnh `node tools/export-art.cjs`, `node tools/export-scene.cjs` và `node tools/export-motion.cjs` xuất rig/world thực bằng `@napi-rs/canvas` (có trong môi trường tạo bản này); motion còn dùng `ffmpeg`. Những công cụ này chỉ dành cho tác giả, không phải dependency runtime của game. Output ở `production/qa/evidence`. Artwork/GIF xuất trực tiếp từ renderer không phải ảnh chụp UI trình duyệt. Báo cáo giới hạn xác minh tại `production/qa/rebuild-2026-12-04.md`.

Artwork 4 thời kỳ: `production/qa/evidence/fire-evolution-board.png`. Atlas nguồn giữ nguyên; `painted-art.js` clip runtime, không sửa PNG nguồn.

## Trại ThunderClan & bản đồ mới

Nền rừng, cây và công trình hiện dùng nét vẽ mềm cùng hướng với nhân vật, gồm 8 cụm: Mỏm Đá Cao (kèm hang thủ lĩnh), quân y, nhà trẻ, ổ chiến binh, ổ tập sự, ổ trưởng lão, kho mồi và cổng kim tước. Lấy cảm hứng từ trại trong khu rừng cũ; bố cục được điều chỉnh cho gameplay. Nguồn mô tả chính thức: https://warriorcats.com/content/article/the-forest-map-thunderclan .

Tới gần lối vào và nhấn E. Quân y chữa trị/nhận dược thảo; ổ tập sự hồi sức; chiến binh dạy thế thủ; nhà trẻ/trưởng lão có công việc chăm ổ; kho mồi nhận con mồi và cung cấp phần ăn; Mỏm Đá Cao có buổi tập hợp bộ tộc. Kho chung và lượt thưởng một lần được lưu cùng tiến trình cũ.

M mở bản đồ vẽ, bấm Xem để xem công trình hoặc Đi tới để nhân vật tự đi theo đường tránh vật cản. WASD huỷ dẫn đường. Không có dịch chuyển tức thời.

R hoặc nút ◇ bật rig/va chạm trên cảnh. Trong xưởng nhân vật bấm Hiện rig để xem các khớp thực từ sampler; từng công trình có cửa sổ xem riêng, nút hiện rig và thanh tua gió/lá. Công trình giữ nguyên silhouette và tỷ lệ nguồn. Cây chuyển động rất nhẹ quanh gốc; không khoét mái hoặc ghép texture đá lên khối hộp. Gameplay đóng băng khi mở cửa sổ, chỉ bản xem công trình chạy theo đồng hồ UI riêng.

Rig/môi trường nằm tại `dist/world-art.js`, ảnh WebP trong dist/assets; PNG nguồn được giữ tại assets/environment-sources. `node tools/export-camp.cjs` xuất bảng công trình/map rig; `node tools/export-scene.cjs` xuất cảnh toàn trại. Báo cáo và giới hạn kiểm tra: production/qa/camp-world-2026-12-04.md.


## Map rộng và QA hồi quy

Map hiện là 6.400 × 5.200; công trình tách nhau theo cả chiều cao khi chiếu lên màn hình. Đi bộ qua cửa vào cảnh nội thất, di chuyển ở cùng tọa độ và đi xuống để ra; E dùng dịch vụ. Bậc đá trên Mỏm Đá Cao và sườn đá mới khớp với artwork nguyên vẹn. M có nút dẫn đường lên hai đỉnh. Bản lưu layout cũ giữ chương truyện, đồ và kho chung, đưa nhân vật về trại an toàn.

`npm test` chạy 417 kiểm tra logic và kiểm tra pixel renderer: 360 pha nhân vật, 8 silhouette công trình, 8 ca đến gần, 28 cặp không chồng hình. `npm run test:browser` là bộ Chromium PC riêng; GitHub CI lưu ảnh UI và báo cáo, không đồng nhất với artwork xuất bằng Canvas. Xem `production/qa/smoke-2026-12-04-map-repair.md` cho kết quả và giới hạn thực tế.
