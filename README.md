# Warriors — Lửa giữa rừng sâu

Game fan-made tiếng Việt, một chương hoàn chỉnh lấy cảm hứng từ chặng đầu Warriors: Into the Wild. Không phải game chính thức. Lời thoại được viết mới.

Mở `dist/index.html` trong trình duyệt hiện đại, hoặc phục vụ thư mục `dist` bằng HTTP. Không cần cài dependency hay build. Game dùng Canvas 2D với phép chiếu xiên, depth sorting và nhân vật 2D trên mặt phẳng có chiều sâu: phong cách 2,5D, không phải mô hình 3D.

## Chơi
WASD / mũi tên: đi; Shift: chạy; E: tương tác; Space: vồ; Q: dùng dược thảo; M: bản đồ; J: nhật ký; Esc: tùy chọn. Có điều khiển cảm ứng. Nhấp mặt đất để di chuyển. Game lưu tự động vào localStorage trên thiết bị, không đồng bộ tài khoản.

## Nội dung
Nói chuyện Bluestar → săn 3 con mồi → tìm 3 cúc vạn thọ → bảo vệ biên giới → trở về trại. Graypaw và Yellowfang có hướng dẫn. Có thể thất bại, được đưa về trại, rồi thử lại.

## Skill đã sử dụng
- **sites:sites**: triển khai game web tĩnh, chuẩn bị manifest, đóng gói và xuất bản riêng tư.
- **cloud-environment:cloud-environment-runtime**: đọc trạng thái và hướng dẫn môi trường, kiểm tra source và bản dựng.
- **cloud-environment:cloud-desktop**: hướng dẫn kiểm tra giao diện và luồng chơi qua trình duyệt Cloud.

Không dùng skill Pets vì skill đó tạo companion của ChatGPT, không dành cho nhân vật trong game.

## Art
Tham chiếu do người dùng cung cấp: https://www.pinterest.com/pin/419327415289518205/
Bảng nhân vật được dùng để tham khảo màu lông, mắt và vằn. Hình trong game được vẽ hoàn toàn bằng mã Canvas, không nhúng hoặc sao chép bảng ảnh. Font Google Fonts; nếu offline dùng font hệ thống.
