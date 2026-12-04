# Kiểm tra PC — hành trình Rỉ Sắt và rig tay

Ngày: 2026-12-04. Web Canvas2D, project rigor minimal. Quy trình smoke-check quick --platform pc; coverage scan toàn dự án và Batch 3 thủ công không thực hiện. Không có kết quả chơi thủ công do người dùng xác nhận. Báo cáo này phân biệt kiểm thử tự động, ảnh kiểm tra và chơi thủ công.

## Thay đổi và lỗi gốc

Rig tay cũ dùng biến dạng mesh chung với thân, nên khi tăng góc vung có thể kéo lông ngực, phóng bàn tay và tạo tam giác nhọn. Tách texel tay trên/cẳng tay thành hai đoạn xoay quanh vai/khuỷu, giữ nguyên kích thước; thân không nhận trọng số tay. Đường tách riêng cho Yellowfang, Smudge, Ravenpaw, Spottedleaf tránh vùng alpha nối với ngực. Longtail có vùng gốc đuôi che bởi bàn tay và chuyển động đuôi độc lập khỏi chân.

Hệ thống mới có 15 mục tiêu mở đầu từ Rỉ Sắt, sáu mèo vẽ mới và 11 NPC với công việc/tính cách riêng. Lời thoại chuyển thể mới. Phạm vi là cung truyện mở đầu, chưa phải toàn bộ Warriors.

## Kết quả tại mã nguồn

- `npm run check`: PASS.
- 417 assertion cơ chế cũ: PASS; chạy chế độ tương thích, không thay cho kiểm tra chiến dịch mới.
- 575 assertion hành trình mới: PASS; q0→15, hai điểm chạm trái/phải, học bằng hành động thật, săn/giao mồi, lấy thuốc/trả quân y, cho ăn và hộ tống Yellowfang, không lặp XP/kho, lưu khi hộ tống và chuyển bản lưu cũ.
- 600 tư thế Canvas thực từ 15 mẫu × 8 trạng thái × 5 pha: PASS; tỷ lệ liền nét thấp nhất 99.547%, không nới ngưỡng 97.5%. Kiểm tra chân chạm đất giữ dung sai12px. Tám ngoại thất nguyên vẹn, tám kiểm tra chạm không làm biến mất asset và 28 cặp công trình không chồng hình: PASS.
- 2.040 tư thế rig: PASS; 8.160 probe xác nhận góc tay không tác động thân/đầu/đuôi/chân. Sai số chiều dài lớn nhất 1.42e-13px; dao động diện tích alpha đoạn tay khi xoay tối đa0.118%. Kiểm tra mask không lấy texel vùng giữa thân được thêm sau khi phát hiện lỗi Smudge/Ravenpaw. Các phép đo này không tự chứng minh animation đẹp.

## Hình ảnh và trình duyệt

Artwork xuất từ chính renderer, không gọi là screenshot trình duyệt: `evidence/origin-artwork/cast.png`, `all-rigs.png`, `run-two-hand-attack.png`. Đã xem bảng toàn dàn mèo ở chạy và hai điểm chạm; phát hiện rồi sửa lỗi tách ngực Smudge/Ravenpaw sau vòng đầu.

Chromium desktop 1440×900 và đổi cửa sổ1280×720: bộ kiểm tra chạy input thật cho khởi động/hội thoại, bảy lối vào và dịch vụ, hai mỏm đá/nhảy/lưu ở đỉnh, xưởng toàn dàn mèo/bốn tuổi/tám động tác, bàn phím/chuột/bản đồ, hành trình mở đầu/đánh hai tay/đặt tên/lưu và AI riêng. Một số bước thiết lập vị trí/quest fixture qua evaluate được ghi rõ trong test; không phải một lượt chơi toàn chiến dịch bằng tay.

Ảnh xưởng dừng pha27%/61% xác nhận không còn tay phình hoặc mảng ngực kéo thành tam giác. Ảnh đặt tên xác nhận UI Chân Lửa và model Firepaw. Toàn bộ chiến dịch q0→15 được kiểm ở VM; Chromium chơi mở đầu đến đặt tên, chưa chứng minh toàn bộ15 mục tiêu bằng input trình duyệt.

## Hiệu năng và giới hạn

Benchmark cùng runner/viewport/90 completed RAF mỗi cảnh, đối chiếu nguồn60c84da trước mở rộng NPC. Bản mới có thêm nhân vật/AI nên đây là kiểm tra hồi quy, không phải so sánh nội dung giống hệt. Guard tổng khoảng cách khung hình không tăng quá25%; cache giữ giới hạn128MiB pixel RGBA, không phải tổng RAM trình duyệt. CPU render enqueue không phải GPU frame time. Không kết luận60FPS trên mọi PC; không kiểm điện thoại.

Project coherence:0 DIFFERS,3 NOT CHECKED (không có pinned Web API version, không dùng Vite bundler, script chưa có equivalent project-file Web). Không diễn giải NOT CHECKED thành PASS. Không có QA agent hay art-director/technical-artist độc lập. Kết quả chơi thủ công người dùng: NOT ASSESSED.

## Theo dõi bằng chứng qua các vòng

CI47384776076 (a3fceeb): game +7 Chromium cases PASS, nhưng bảng nhân vật sau đó vẫn phát hiện lỗi lấy nhầm texel Smudge/Ravenpaw. CI47385253450 (2b60942): PASS7,0 skipped/flaky/unexpected; aggregate frame interval tăng4.75% so với bản tối ưu trước, trong guard25%. Camp24.50FPS, rừng31.98FPS, camera28.41FPS trên runner này; không quảng cáo đây là cải thiện FPS. Cache tối đa quan sát134.14MB dưới134.22MB limit.

Ảnh vòng2 cho thấy khi chọn Spottedleaf ở cuối danh sách, trình duyệt cuộn cả card làm đầu bị khuất. Đã sửa vùng cuộn PC độc lập và thêm assertion toàn khung rig phải nằm trong viewport. Đây là lý do test PASS cần được đối chiếu hình ảnh; ảnh bị cắt không được dùng làm bằng chứng đạt chất lượng.

## Bản kiểm tra cuối

CI [47386152503](https://github.com/MinhNNHE176776/Warriors/actions/runs/47386152503) trên0c93208a26a29605c915b497fd28bab8a00923b7: game PASS và Chromium7/7 PASS,0 bỏ qua,0 flaky,0 unexpected. Bộ kiểm tra mới xác nhận toàn bộ canvas nhân vật nằm trong viewport khi chọn mèo cuối danh sách. Đã xem lại ảnh Spottedleaf đầy đủ đầu/chân và hai pha tấn công Firepaw; không dùng ảnh bị cắt vòng trước làm bằng chứng cuối.

Benchmark cuối: tổng frame interval tăng 7.10% so với bản trước; guard25% PASS. FPS quan sát theo cảnh: camp-walk 25.19, forest-run 33.80, camera-pan 30.87. Giữ đầy đủ số liệu thô thay vì gọi đây là tăng hiệu năng.

Bằng chứng cuối: `evidence/origin-browser/` (hai JSON Chromium, bốn ảnh rig, hai ảnh chiến dịch, JSON rig native). Các ảnh `origin-artwork/` là Canvas native, không phải browser screenshots.

**Automated verdict: PASS (quick PC).** Người dùng chơi thủ công: NOT ASSESSED; không có chứng nhận QA độc lập hay đảm bảo60FPS mọi máy. Lượt phát hành chỉ thêm báo cáo/bằng chứng sau commit được CI kiểm; runtime giữ nguyên.
