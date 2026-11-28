# Hồi Ức Đà Nẵng (Pixel Art RPG)

Tựa game nhập vai phiêu lưu góc nhìn từ trên xuống (2D Top-Down Pixel Art RPG) lấy bối cảnh thành phố **Đà Nẵng, Việt Nam**.

## Bối cảnh Chương 1: Năm Cuối Cấp Hai
- **Nhân vật chính**: Học sinh lớp `9/1` trường **THCS Nguyễn Huệ** (`134 Quang Trung, Quận Hải Châu, TP. Đà Nẵng`).
- **Không gian thực tế**: Khu phố từ kiệt **Nguyễn Thị Minh Khai** ra ngã tư **Quang Trung – Nguyễn Thị Minh Khai** đến cổng trường **THCS Nguyễn Huệ**, với nhà phố hoa giấy, biển tên đường Đà Nẵng, xe máy/taxi lưu thông, hàng quán quen thuộc và lễ đài Tượng Bác Hồ cùng Cờ Đỏ Sao Vàng giữa sân trường.
- **Nhịp truyện**: Đời sống học trò thường ngày ấm áp xen lẫn áp lực kỳ thi tuyển sinh lớp 10 (Phan Châu Trinh, Trần Phú...) và các nhiệm vụ phụ khám phá lời đồn bí ẩn học đường (*"Cô Thủ Thư"*).

## Cách chơi ngay
Không cần cài đặt công cụ hay server phức tạp:
1. Tải hoặc clone dự án về máy.
2. Mở trực tiếp tệp `index.html` bằng trình duyệt web (Chrome, Edge, Firefox...).

### Phím điều khiển
- `W, A, S, D` hoặc `Phím mũi tên`: Di chuyển nhân vật (giữ `Shift` để chạy nhanh).
- `E` hoặc `Space` / `Enter`: Tương tác với đồ vật, biển báo, nói chuyện với NPC.
- `I`: Mở / đóng cặp sách (Túi đồ).
- `M`: Bật / tắt âm thanh.

## Cấu trúc thư mục
- `index.html`, `css/style.css`: Giao diện chính, HUD, hộp hội thoại và cặp sách.
- `data/`: Dữ liệu cấu hình (`config.js`), bản đồ (`maps.js`), hội thoại (`dialogues.js`), vật phẩm (`items.js`), nhiệm vụ (`quests.js`).
- `js/`: Bộ tải tài nguyên (`assets.js`), vẽ đồ họa pixel & phương tiện 2.5D (`sprites.js`, `renderer.js`), âm thanh (`audio.js`) và vòng lặp điều khiển chính (`engine.js`).
- `assets/tilesets/`: Các bộ tileset pixel art miễn phí phục vụ dựng cảnh.
