// Dữ liệu vật phẩm — dễ thêm đồ ăn Đà Nẵng, sách vở, vật phẩm nhiệm vụ ở các mốc sau
window.GameItems = {
  banh_mi_que: {
    id: 'banh_mi_que', name: 'Bánh mì que pa tê', type: 'food', price: 7000,
    icon: 'assets/canteen/banh-mi.png', desc: 'Bánh mì que còn nóng, phết pa tê (+10 Thể lực).',
    effects: { theLuc: 10 }
  },
  sua_dau_nanh: {
    id: 'sua_dau_nanh', name: 'Sữa đậu nành', type: 'food', price: 4000,
    icon: 'assets/canteen/sua-dau-nanh.png', desc: 'Chai sữa đậu nành mát lạnh (+5 Thể lực, +4 Tinh thần).',
    effects: { theLuc: 5, tinhThan: 4 }
  },
  com_me_nau: {
    id: 'com_me_nau',
    name: '🍱 Hộp Thịt Kho & Trứng Mẹ Nấu',
    icon: 'assets/tilesets/Free_pixel_food_16x16/Icons/eggs_fried.png',
    desc: 'Mẹ kho sẵn để lại trước khi đi làm xa. Ấm bụng và nhớ nhà (+20 Thể lực, +15 Tinh thần).',
    type: 'food',
    effects: { theLuc: 20, tinhThan: 15 }
  },
  mi_quang: {
    id: 'mi_quang',
    name: '🧋 Ly Trà Sữa Trân Châu Cổng Trường',
    icon: 'assets/tilesets/Free_pixel_food_16x16/Icons/boba_milktea.png',
    desc: 'Món khoái khẩu giờ tan học trên đường Quang Trung (+25 Thể lực, +10 Tinh thần).',
    type: 'food',
    price: 20000,
    effects: { theLuc: 25, tinhThan: 10 }
  },
  sach_toan_9: {
    id: 'sach_toan_9',
    name: '📘 Sách Ôn Thi Lớp 10 (Toán)',
    desc: 'Bộ đề tuyển sinh vào THPT Trần Phú & Phan Châu Trinh các năm trước.',
    type: 'key'
  },
  den_pin_mini: {
    id: 'den_pin_mini',
    name: '🔦 Đèn Pin Mini',
    desc: 'Nhỏ gọn, rất hữu ích khi đi hẻm tối... hoặc khám phá mấy lời đồn ở trường.',
    type: 'key'
  }
};
