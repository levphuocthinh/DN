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
        short: 'Đi tới Cổng Trường 134 Quang Trung → vào sân trường → tìm Lớp 9/1 (dãy mái đỏ phía Bắc)',
        detail: 'Từ đầu kiệt đi ra đường Nguyễn Thị Minh Khai, xuống Ngã tư Quang Trung rồi rẽ phải tới Cổng Trường THCS Nguyễn Huệ (134 Quang Trung). Bước qua cổng để vào Đại khuôn viên trường, sau đó lên dãy phòng học mái đỏ phía Bắc vào Lớp 9/1 gặp Cô Hà!'
      };
    }
    if (!state.flags.solved_librarian_note) {
      return {
        type: 'side',
        title: 'Nhiệm vụ phụ: Lời đồn Cô Thủ Thư Nguyễn Huệ',
        short: 'Qua dãy nhà mái xanh phía Đông sân trường → vào Phòng Thư Viện tìm kệ sổ cũ',
        detail: 'Học sinh trường Nguyễn Huệ xôn xao lời đồn về "Cô Thủ Thư". Trong khuôn viên trường, hãy đi sang góc Đông-Bắc (dãy nhà mái xanh rợp bóng cây) để bước vào Phòng Thư Viện và kiểm tra kệ sổ lưu niệm cũ!'
      };
    }
    return {
      type: 'main',
      title: 'Khám phá Khu phố Hải Châu, Nhà hàng xóm & THCS Nguyễn Huệ',
      short: 'Ghé thăm nhà Hùng, nhà Bác Bảy, nhà Khánh, Căng tin trường & dạo phố Đà Nẵng',
      detail: 'Bạn đã hoàn thành buổi học đầu tiên ở Lớp 9/1 và giải mã lời đồn Thư viện Nguyễn Huệ! Hãy tự do ghé thăm nhà hàng xóm, khám phá sân bóng rổ, Phòng Hội Đồng, Lớp 9/2 và khu phố Hải Châu.'
    };
  }
};
