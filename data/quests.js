// Hệ thống nhiệm vụ chính & phụ dẫn dắt người chơi từ Nhà (16.074739, 108.217947)
// -> gặp bạn thân Hùng -> đi dọc Nguyễn Thị Minh Khai -> Ngã tư Quang Trung -> vào Trường THCS Nguyễn Huệ (134 Quang Trung)
window.GameQuests = {
  getActiveQuest(state) {
    if (!state.flags.read_mom_note) {
      return {
        type: 'main',
        title: 'Đọc tờ giấy nhắn của Mẹ',
        short: 'Đọc tờ giấy nhắn của Mẹ trên bàn phòng khách',
        detail: 'Mẹ đi làm xa từ sáng sớm và để lại lời nhắn cùng tiền ăn sáng trên bàn phòng khách. Hãy lại gần bàn và nhấn Space.'
      };
    }
    if (!state.flags.talked_hung) {
      return {
        type: 'main',
        title: 'Gặp bạn thân Hùng ở đầu kiệt',
        short: 'Ra cổng nhà gặp Hùng đang đợi trong kiệt Nguyễn Thị Minh Khai',
        detail: 'Bước qua cổng sân trước ra con kiệt Nguyễn Thị Minh Khai, bạn thân Hùng (cùng lớp 9/1) đang đứng đợi để rủ bạn đi học.'
      };
    }
    if (!state.flags.attended_first_class) {
      return {
        type: 'main',
        title: 'Đi học tại Trường THCS Nguyễn Huệ (134 Quang Trung)',
        short: 'Đi xuống Ngã tư Quang Trung → rẽ phải vào Trường Nguyễn Huệ → vào Lớp 9/1 gặp Cô Hà',
        detail: 'Từ đầu kiệt đi ra đường Nguyễn Thị Minh Khai, đi xuống Ngã tư Quang Trung rồi rẽ sang hướng Tây (bên trái) để vào cổng Trường THCS Nguyễn Huệ (134 Quang Trung). Bước vào cửa Lớp 9/1 (bên trái dãy nhà học) để điểm danh với Cô Hà!'
      };
    }
    if (!state.flags.solved_librarian_note) {
      return {
        type: 'side',
        title: 'Nhiệm vụ phụ: Lời đồn Cô Thủ Thư Nguyễn Huệ',
        short: 'Vào Phòng Thư Viện (cửa phải dãy nhà học) tìm kệ sổ lưu niệm cũ',
        detail: 'Học sinh trường Nguyễn Huệ xôn xao lời đồn về "Cô Thủ Thư". Hãy bước vào Phòng Thư Viện (cửa bên phải dãy phòng học) và kiểm tra kệ sổ lưu niệm cũ ở góc cuối phòng!'
      };
    }
    return {
      type: 'main',
      title: 'Khám phá khu phố Hải Châu & THCS Nguyễn Huệ',
      short: 'Tự do trò chuyện với các NPC, ghé Xôi Gà Bà Hoa, Cửa Ngõ Café, XIU Café & sân trường',
      detail: 'Bạn đã hoàn thành buổi học đầu tiên ở Lớp 9/1 và khám phá sự thật về lời đồn Thư viện Nguyễn Huệ! Hãy tự do dạo phố, mua Xôi Gà Bà Hoa (37A NTMK) hoặc trò chuyện với mọi người.'
    };
  }
};
