// Cấu hình chung cho toàn bộ trò chơi — tách riêng để dễ mở rộng sang các Chapter sau
window.GameConfig = {
  GAME_TITLE: 'Hồi Ức Đà Nẵng',
  CHAPTER: 1,
  CHAPTER_NAME: 'Chương 1: Con Hẻm Nguyễn Thị Minh Khai',

  // Kích thước 1 ô bản đồ chuẩn 32x32 pixel (khung nhìn nội bộ 640x384 = 20x12 ô, phóng nét lên 960x576)
  TILE_SIZE: 32,
  VIEW_WIDTH: 640,
  VIEW_HEIGHT: 384,

  // Tốc độ di chuyển (pixel / giây)
  WALK_SPEED: 120,
  RUN_SPEED: 175,

  // Khóa lưu game trên trình duyệt
  SAVE_KEY: 'hoi_uc_da_nang_save_v1',

  // Chỉ số khởi đầu của nhân vật chính (lớp 9, THCS Nguyễn Huệ)
  INITIAL_STATS: {
    hocLuc: 50,     // Học lực (0 - 100)
    theLuc: 85,     // Thể lực / Sức khỏe (0 - 100)
    tinhThan: 80,   // Tinh thần (0 - 100)
    tien: 30000     // Tiền tiêu vặt ban đầu (VNĐ)
  }
};
