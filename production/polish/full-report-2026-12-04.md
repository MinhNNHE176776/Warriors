# Đo hiệu năng PC — 2026-12-04

Scope: full PC render/frame pacing. Skill: perf-profile; enforcement `warn` (default). Inputs FOUND: mã Web/Canvas, project.yaml, baseline phát hành 9d77966, kiểm tra pixel/logic, Chromium CI và số đo trước/sau. Hardware của người dùng, tổng RAM/VRAM và profiler GPU riêng: ABSENT / NOT ASSESSED.

## Kết quả thực đo

CI [47342832589](https://github.com/MinhNNHE176776/Warriors/actions/runs/47342832589), head `2590986eba2925486f7d01114e2bdb6088b5d3d3`. Cả game và browser jobs thành công. So cùng runner Chromium headless, 1440 × 900, DPR 1, cùng asset; baseline JS/CSS là bản phát hành `9d77966fc4631ebc5f50c2c114212b220a9c6d93`, lưu trong `tests/perf/baseline/`.

| Cảnh | FPS trước → sau | Khoảng khung hình trung bình, ms | P95, ms |
| --- | --- | --- | --- |
| camp-walk | 15.3 → 36.8 | 65.17 → 27.15 | 66.80 → 33.40 |
| forest-run | 19.0 → 43.4 | 52.62 → 23.03 | 66.70 → 33.40 |
| camera-pan | 18.0 → 39.9 | 55.43 → 25.09 | 66.70 → 33.40 |

Tổng khoảng khung hình trung bình của ba cảnh giảm **56.54%**. Đây là so sánh trong một lượt CI; không suy rộng thành FPS bảo đảm trên mọi PC hoặc tuyên bố đạt 60 FPS. Số liệu gốc: `../qa/evidence/pc-performance/browser-performance.json`.

Mỗi cảnh warm-up 2 giây rồi thu 90 RAF intervals, bỏ mẫu đầu khi tổng hợp. Cảnh camp/forest chủ động đặt trạng thái đi/chạy cho renderer; camera-pan đi theo cùng đường fixture và thứ tự frame ở hai phiên bản. Đây là benchmark, không được mô tả thành người dùng chơi thủ công. Năm bài gameplay riêng vẫn dùng bàn phím/chuột thật qua Playwright. Mỗi variant dùng browser context riêng; ảnh và renderer của bản phát hành được giữ làm baseline.

## Nút thắt và thay đổi

1. **Địa hình/minimap bị dựng lại mỗi frame.** Cache địa hình theo ô chiếu 512 world px, bản đồ nền cache riêng; marker vẫn cập nhật. Số đo native ban đầu ghi nhận terrain và map cùng chiếm khoảng 11 ms/frame trên backend đó; không dùng con số này làm GPU time của Chromium.
2. **Thảm cỏ và đối tượng ngoài màn hình.** Gom cỏ thành các dải có cache, crop sát vùng có nét vẽ để giảm overdraw, loại cây ngoài viewport trước khi xếp thứ tự. Dải ở cùng độ sâu với chân nhân vật được tách ra từng bụi để giữ che khuất đúng. Nét gió/độ trong gần nhân vật còn hoạt động; các dải xa được raster tĩnh.
3. **Mesh chuyển động lặp hàng trăm tam giác.** Gameplay dùng cache 32 phase/từng model/động tác, từ chính phép biến dạng nguyên bản; idle vẫn vẽ atlas trực tiếp. Rig debug và workshop lớn dùng mesh live. Bỏ việc dựng lại thế giới phía sau modal mỗi frame; resize vẫn buộc làm mới nền.

Cache raster được freeze thành ImageBitmap khi trình duyệt hỗ trợ, LRU có giới hạn **128 MiB dữ liệu pixel RGBA được giữ** và giải phóng bitmap khi loại bỏ. Các checkpoint trong benchmark đều nằm trong giới hạn; có eviction khi đi sang vùng khác. Đây không phải số đo tổng RAM/VRAM của browser. Atlas/file art không bị thay thế hay giảm kích thước.

Các đoạn đường được tính sẵn; phép thử gần đường và mặt đá dùng bounding box trước phép tính chi tiết. HUD cập nhật nội dung thay đổi ở nhịp 10 Hz; bỏ backdrop blur đang chạy trên các panel live. Canvas thế giới dùng nền opaque. Vòng lặp chia tối đa 100 ms thời gian trễ thành các bước mô phỏng <=20 ms, vẽ một lần; không còn luôn bỏ phần thời gian vượt 40 ms ở frame chậm. Cửa, va chạm, săn/đánh, save và đường leo vẫn được kiểm tra hồi quy.

Không quy toàn bộ mức tăng FPS cho một thay đổi riêng lẻ: số đo trước/sau đo kết quả kết hợp. Ưu tiên được triển khai theo ba hotspot trên; kiểm tra thời gian ra frame là thước đo chính cho lần sửa này.

## Budget và giới hạn đo

| Chỉ tiêu | Budget đã cấu hình | Kết luận |
| --- | --- | --- |
| Target FPS / frame budget | Chưa đặt | NOT ASSESSED về budget/headroom; số thực đo ở trên |
| Tổng RAM/VRAM | Chưa đặt; chưa đo toàn process | NOT ASSESSED |
| GPU draw-call budget | Chưa đặt; không có GPU trace | NOT ASSESSED; số gọi Canvas không được gọi là GPU draw calls |
| Load/I/O latency | Chưa đặt, chưa profile riêng | NOT ASSESSED |

Probe native ban đầu (`native-before-2026-12-04.json`) giúp tìm ứng viên hotspot, không phải browser FPS. Lượt native readback dài sau thay đổi bị timeout/giới hạn tài nguyên; không dùng output cũ làm số đo sau hoặc ghi PASS. Một attempt trước đó bị exit 137. Bộ kiểm tra pixel native và toàn bộ gameplay vẫn chạy thành công; profiler tùy chọn là phép điều tra riêng.

Run 47340600161 có 5 gameplay case qua nhưng gate dựa riêng vào thời gian hàm `render()` thất bại: CPU enqueue lớn hơn dù completed RAF nhanh hơn khoảng 2 lần. Gate được sửa sang completed frame interval vì Canvas/GPU có thể thực thi trì hoãn. JSON cuối vẫn giữ cả CPU render-call timing; không che số CPU tăng hoặc đổi tên nó thành GPU time. Guard hiện tại yêu cầu tổng frame intervals giảm ít nhất 20% trên cùng runner; không phải budget FPS người dùng đã cam kết.

Cold-start full trace, total memory, long soak và phần cứng PC của người dùng chưa được đánh giá. Nếu còn hitch ngoài các cảnh này, bước tiếp theo là profile đường di chuyển cụ thể/driver trên máy tái hiện, dùng release này làm baseline. Không có lời khẳng định mọi metric đều đạt ngân sách.

## Verdict

**COMPLETE** — profile được lưu cùng bằng chứng, có số đo before/after trên Chromium và các phần NOT ASSESSED nêu rõ. Regression/visual gate: xem `../qa/smoke-2026-12-04-pc-performance.md`.
