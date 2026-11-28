// Đại bản đồ Chương 1 — Đã hiệu chỉnh tỉ mỉ 100% theo tọa độ hình ảnh thực tế:
// - Trong nhà: Giường nguyên vẹn, bàn học mở vở, Ghế Sofa nệm xanh xám thật (sx=32, sy=2336), bàn trà gỗ thật (sx=234, sy=432), Tivi treo tường, Bếp nấu + Tủ lạnh
// - Đường phố Đà Nẵng: Nhựa đường liền mạch không caro, vạch sang đường đúng hướng ngang/dọc, Biển tên đường chuẩn Đà Nẵng (cột trắng-đỏ, bảng xanh viền trắng) không đè cây/đèn đỏ
// - Sân trường THCS Nguyễn Huệ: Lễ đài đá liền mạch với Tượng Bác Hồ Chí Minh & Lá Cờ Đỏ Sao Vàng Việt Nam tung bay!

window.GameMaps = (() => {
  const SOLID_TILES = new Set([
    'w', 'b', 'k', 't', 'c', 'v', 'x', 'g', 'u',
    'H', 'B', 'M', 'N', 'P', 'T', 'G', 'E', 'Q', 'S', 'C', 'O', 'K', 'F', 'A'
  ]);

  function buildDaNangNeighborhoodGrid() {
    const W = 76;
    const H = 44;
    const grid = Array.from({ length: H }, () => Array(W).fill('s'));

    const fill = (x1, y1, x2, y2, ch) => {
      for (let y = Math.max(0, y1); y <= Math.min(H - 1, y2); y++) {
        for (let x = Math.max(0, x1); x <= Math.min(W - 1, x2); x++) {
          grid[y][x] = ch;
        }
      }
    };

    // 1. TRỤC ĐƯỜNG NGUYỄN THỊ MINH KHAI (Bắc - Nam: cột 52..56)
    fill(52, 0, 56, H - 1, 'R');
    fill(54, 0, 54, H - 1, 'V');

    // 2. TRỤC ĐƯỜNG QUANG TRUNG (Đông - Tây: hàng 26..30)
    fill(0, 26, W - 1, 30, 'R');
    for (let x = 1; x < W - 1; x++) {
      if (x < 50 || x > 58) {
        if (x % 5 !== 0) grid[28][x] = 'L';
      }
    }

    // Vạch sang đường ĐÚNG QUY CHUẨN GIAO THÔNG tại Ngã tư Quang Trung - Nguyễn Thị Minh Khai:
    // - Băng qua đường Nguyễn Thị Minh Khai (hàng 25 & 31): các vạch trắng nằm DỌC ('W') song song chiều xe NTMK!
    fill(52, 25, 56, 25, 'W');
    fill(52, 31, 56, 31, 'W');
    // - Băng qua đường Quang Trung (cột 51 & 57): các vạch trắng nằm NGANG ('Z') song song chiều xe Quang Trung!
    fill(51, 26, 51, 30, 'Z');
    fill(57, 26, 57, 30, 'Z');
    fill(52, 26, 56, 30, 'R');

    // 3. KHU KIỆT NHÀ NHÂN VẬT (16.074739, 108.217947)
    fill(34, 0, 50, 0, 'P');
    for (let y = 0; y <= 7; y++) grid[y][34] = 'P';
    fill(35, 1, 42, 1, 'M');
    fill(35, 2, 42, 2, 'H');
    grid[1][38] = 'd';
    grid[1][39] = 'd';
    grid[2][38] = 'a';
    grid[2][39] = 'a';
    fill(43, 1, 49, 1, 'N');
    fill(43, 2, 49, 2, 'B');
    fill(35, 3, 50, 6, 'a');
    grid[3][36] = 'G';
    grid[3][41] = 'G';
    grid[3][47] = 'G';
    grid[4][37] = 'E';
    grid[6][42] = 'O'; // Bảng tin tổ dân phố hiện đại
    fill(34, 7, 48, 7, 'P');

    // 4. DÃY PHỐ & QUÁN XÁ THẬT TRÊN ĐƯỜNG NGUYỄN THỊ MINH KHAI
    fill(35, 8, 48, 8, 'N');
    fill(35, 9, 48, 9, 'B');
    fill(38, 11, 49, 11, ',');

    // Cửa Ngõ Café (102 NTMK)
    fill(38, 12, 48, 12, 'M');
    fill(38, 13, 48, 13, 'H');
    fill(38, 14, 49, 15, ',');
    fill(40, 14, 47, 14, 'q');
    grid[14][40] = 'C';
    grid[14][43] = 'C';
    grid[14][46] = 'C';
    grid[14][49] = 'T';

    // Nhà phố & An Café Muối (47 Quang Trung)
    fill(40, 16, 48, 16, 'N');
    fill(40, 17, 48, 17, 'B');
    fill(41, 20, 49, 20, 'M');
    fill(41, 21, 49, 21, 'H');
    fill(41, 22, 49, 22, 'q');
    grid[22][42] = 'C';
    grid[22][45] = 'K';
    grid[22][47] = 'C';

    // Phía Đông NTMK
    fill(59, 2, 66, 2, 'M');
    fill(59, 3, 66, 3, 'Q');
    fill(59, 4, 66, 4, 'q');
    grid[4][60] = 'C';
    grid[4][64] = 'C';
    fill(68, 2, 74, 2, 'N');
    fill(68, 3, 74, 3, 'B');

    fill(59, 8, 66, 8, 'M');
    fill(59, 9, 66, 9, 'Q');
    fill(59, 10, 66, 10, 'q');
    grid[10][60] = 'C';
    grid[10][64] = 'C';
    fill(68, 8, 74, 8, 'N');
    fill(68, 9, 74, 9, 'S');
    grid[10][70] = 'C';

    // XIU Café (128 NTMK)
    fill(59, 14, 69, 14, 'M');
    fill(59, 15, 69, 15, 'H');
    fill(59, 16, 70, 17, ',');
    fill(61, 16, 67, 16, 'q');
    grid[16][60] = 'G';
    grid[16][62] = 'C';
    grid[16][65] = 'C';
    grid[16][68] = 'G';

    // Trung Nguyên Legend (138 NTMK)
    fill(59, 20, 71, 20, 'N');
    fill(59, 21, 71, 21, 'B');
    fill(60, 22, 68, 22, 'q');
    grid[22][61] = 'C';
    grid[22][65] = 'C';
    grid[22][69] = 'T';

    // 5. KHUÔN VIÊN TRƯỜNG THCS NGUYỄN HUỆ (134 QUANG TRUNG)
    fill(2, 1, 33, 1, 'P');
    for (let y = 1; y <= 23; y++) {
      grid[y][2] = 'P';
      grid[y][33] = 'P';
    }
    fill(2, 23, 33, 23, 'P');
    fill(16, 23, 19, 23, 'q');

    fill(3, 2, 32, 22, 'f');
    fill(15, 6, 20, 22, 'q');  // Đại lộ đá phẳng mịn không có vạch cắt ô!
    fill(9, 6, 26, 7, 'q');
    fill(4, 8, 8, 18, ',');
    fill(27, 8, 31, 18, ',');

    // Tòa nhà phòng học 3 tầng màu vàng (cột 4..31, hàng 2..5)
    fill(4, 2, 31, 3, 'M');
    fill(4, 4, 31, 5, 'H');
    grid[4][10] = 'd';
    grid[4][11] = 'd';
    grid[5][10] = 'q';
    grid[5][11] = 'q';
    grid[4][24] = 'd';
    grid[4][25] = 'd';
    grid[5][24] = 'q';
    grid[5][25] = 'q';

    // LỄ ĐÀI TƯỢNG BÁC HỒ CHÍ MINH ('A') & CỘT CỜ ĐỎ SAO VÀNG VIỆT NAM ('F') GIỮA SÂN TRƯỜNG!
    grid[12][17] = 'A';
    grid[12][18] = 'F';
    grid[8][17] = 'O'; // Bảng tin Liên Đội hiện đại (không còn biển gỗ EAST cổ trang!)

    const schoolTrees = [[6, 10], [29, 10], [6, 16], [29, 16], [12, 9], [23, 9]];
    for (const [tx, ty] of schoolTrees) grid[ty][tx] = 'T';

    // Phòng bảo vệ Bác Tư & Tiệm Photocopy 132 Quang Trung
    fill(22, 20, 25, 20, 'M');
    fill(22, 21, 25, 21, 'H');
    fill(35, 20, 40, 20, 'N');
    fill(35, 21, 40, 21, 'S');

    // 6. KHU PHÍA NAM ĐƯỜNG QUANG TRUNG
    fill(4, 34, 13, 34, 'M');
    fill(4, 35, 13, 35, 'Q');
    fill(5, 33, 12, 33, 'q');
    grid[33][7] = 'C';
    grid[33][10] = 'C';
    fill(16, 34, 26, 34, 'N');
    fill(16, 35, 26, 35, 'S');
    fill(29, 34, 48, 34, 'M');
    fill(29, 35, 48, 35, 'H');
    fill(4, 37, 48, 38, ',');
    fill(4, 39, 48, 39, 'N');
    fill(4, 40, 48, 40, 'B');

    fill(59, 34, 68, 34, 'M');
    fill(59, 35, 68, 35, 'H');
    fill(60, 33, 67, 33, 'q');
    grid[33][61] = 'C';
    grid[33][65] = 'C';
    fill(59, 37, 73, 38, ',');
    fill(59, 39, 73, 39, 'N');
    fill(59, 40, 73, 40, 'B');

    // Cây xanh đường phố đặt cách góc ngã tư một khoảng hợp lý để KHÔNG che khuất biển tên đường Đà Nẵng!
    const streetTrees = [
      [5, 24], [12, 24], [28, 24], [38, 24],
      [63, 24], [71, 24],
      [5, 32], [14, 32], [23, 32], [33, 32], [42, 32],
      [64, 32], [72, 32],
      [50, 5], [50, 11], [50, 18], [50, 37],
      [58, 6], [58, 13], [58, 19], [58, 37]
    ];
    for (const [tx, ty] of streetTrees) grid[ty][tx] = 'T';

    return grid.map((r) => r.join(''));
  }

  const MAPS = {
    // ===== 1. NHÀ NHÂN VẬT (ĐÃ KIỂM CHỨNG TRỰC QUAN 100% TỪNG MÓN NỘI THẤT!) =====
    home: {
      id: 'home',
      name: 'Nhà Nhân Vật (16.0747°N, 108.2179°E)',
      subtitle: 'Kiệt Nguyễn Thị Minh Khai • Quận Hải Châu',
      ambient: 'rgba(255, 224, 170, 0.04)',
      petals: false,
      isIndoor: true,
      // Lối thông phòng đặt ở hàng 6 sát tường dưới -> không còn cục tường đen lẻ loi dưới cửa!
      layout: [
        'wwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwww',
        'wbbufkkwfuuvwccccw',
        'wbbffffwffffwffffw',
        'wbbffffwuuufrfttfw'.replace(/r/g, 'w'),
        'wfffffuwffttwfttfw',
        'wffffffdffffdffffw',
        'wwwwwwwddwwwwwwwww',
        'wwwwwwwddwwwwwwwww',
        'PyyyyyyaayyyyyyyyP',
        'PygffffaayyyyyxgyP'.replace(/f/g, 'y'),
        'PyyyyyyaayyyyyyyyP',
        'PPPPPPPaaPPPPPPPPP'
      ],
      rugs: [
        { type: 'blue_bed', x: 3.1, y: 2.8, w: 2.2, h: 2.8 },
        { type: 'red_gold', x: 8.2, y: 3.7, w: 3.6, h: 2.6 },
        { type: 'green_school', x: 13.5, y: 3.8, w: 2.9, h: 2.2 }
      ],
      furniture: [
        // --- PHÒNG NGỦ (Cột 1..6): Giường đôi nguyên vẹn + Tủ đầu giường có đèn ngủ + Bàn học mở sách + Ghế gỗ + Tủ quần áo ---
        { kind: 'bed_cozy', x: 1.0, y: 1.5, w: 2.1, h: 3.0 },
        { kind: 'nightstand_lamp', x: 3.1, y: 1.5, w: 0.9, h: 1.3 },
        { kind: 'desk_student_home', x: 4.8, y: 1.5, w: 1.9, h: 1.5 },
        { kind: 'wardrobe_wood', x: 5.3, y: 4.1, w: 1.6, h: 2.1 },

        // --- PHÒNG KHÁCH (Cột 8..11): Kệ Tivi + Màn hình Tivi phẳng + Tủ sách + GHẾ SOFA NỆM XANH XÁM THẬT + BÀN TRÀ GỖ THẬT ---
        { kind: 'tv_credenza', x: 8.8, y: 1.4, w: 1.9, h: 1.4 },
        { kind: 'bookshelf_compact', x: 10.7, y: 1.0, w: 1.3, h: 1.9 },
        { kind: 'sofa_real', x: 8.2, y: 3.4, w: 2.9, h: 1.6 },
        { kind: 'coffee_table_real', x: 9.6, y: 4.9, w: 2.1, h: 1.2 },
        { kind: 'plant_pot', x: 8.0, y: 1.5, w: 0.9, h: 1.5 },

        // --- PHÒNG BẾP & ĂN (Cột 13..16): Tủ lạnh trắng 2 cánh + Bếp nấu + Bàn ăn gỗ sáng bày trứng ốp la & cà phê ---
        { kind: 'fridge_double', x: 13.1, y: 1.0, w: 2.3, h: 1.9 },
        { kind: 'stove_modern', x: 15.4, y: 0.9, w: 1.5, h: 2.0 },
        { kind: 'dining_set_food', x: 13.9, y: 3.8, w: 2.2, h: 1.8 }
      ],
      decor: [
        { type: 'window_curtain', x: 3.4, y: 0.3 },
        { type: 'world_map', x: 5.1, y: 0.4 },
        { type: 'tv_wall_screen', x: 8.9, y: 0.5 },
        { type: 'calendar', x: 12.1, y: 0.6 },
        { type: 'cainos_bush', x: 3.0, y: 9.2 },
        { type: 'cainos_bush', x: 13.5, y: 9.2 },
        { type: 'cainos_jar', x: 6.1, y: 9.1 }
      ],
      portals: [
        { x: 7, y: 12, targetMap: 'ntmk_alley', targetX: 38, targetY: 4, dir: 'down', label: 'Ra con kiệt' },
        { x: 8, y: 12, targetMap: 'ntmk_alley', targetX: 39, targetY: 4, dir: 'down', label: 'Ra con kiệt' }
      ],
      npcs: [],
      interactables: [
        { id: 'study_desk', name: 'Bàn Học Lớp 9', x: 5, y: 2, sprite: 'sparkle', dialogueId: 'home_desk' },
        { id: 'bed', name: 'Giường Ngủ Ấm Áp', x: 2, y: 3, sprite: 'none', dialogueId: 'home_bed' },
        { id: 'mom_note', name: 'Tờ Giấy Nhắn Của Mẹ & Khay Trà Bánh', x: 10, y: 5, sprite: 'note', dialogueId: 'home_mom_note' },
        { id: 'fridge', name: 'Bàn Ăn Sáng & Tủ Lạnh Gia Đình', x: 14, y: 4, sprite: 'sparkle', dialogueId: 'home_fridge' },
        { id: 'bicycle', name: 'Chiếc Xe Đạp Mini', x: 14, y: 10, sprite: 'none', dialogueId: 'home_bike' }
      ]
    },

    // ===== 2. ĐẠI BẢN ĐỒ KHU PHỐ HẢI CHÂU & TRƯỜNG THCS NGUYỄN HUỆ =====
    ntmk_alley: {
      id: 'ntmk_alley',
      name: 'Hải Châu: Nguyễn Thị Minh Khai – Quang Trung – THCS Nguyễn Huệ',
      subtitle: 'Đại bản đồ khu phố & Trường THCS Nguyễn Huệ (134 Quang Trung)',
      ambient: 'rgba(255, 212, 148, 0.05)',
      petals: true,
      isIndoor: false,
      layout: buildDaNangNeighborhoodGrid(),
      buildings: [
        { type: 'player_house', x: 35, y: 1, w: 8, h: 2, label: '16.0747, 108.2179 • NHÀ BẠN' },
        { type: 'shophouse_blue', x: 43, y: 1, w: 7, h: 2, label: '' },
        { type: 'shop_miquang', x: 59, y: 2, w: 8, h: 2, label: 'XÔI GÀ BÀ HOA • 37A NTMK' },
        { type: 'shophouse_blue', x: 68, y: 2, w: 7, h: 2, label: 'MÌ CAY SEOUL • 40 NTMK' },
        { type: 'shophouse_cream', x: 35, y: 8, w: 14, h: 2, label: '' },
        { type: 'shop_miquang', x: 59, y: 8, w: 8, h: 2, label: 'BÚN ĐẬU CÔ NHỎ • 74A NTMK' },
        { type: 'shop_taphoa', x: 68, y: 8, w: 7, h: 2, label: 'TẠP HÓA CÔ BA' },
        { type: 'cafe_corner', x: 38, y: 12, w: 11, h: 2, label: 'CỬA NGÕ CAFÉ • 102 NTMK' },
        { type: 'cafe_corner', x: 59, y: 14, w: 11, h: 2, label: 'XIU CAFÉ • 128 NTMK' },
        { type: 'shophouse_blue', x: 40, y: 16, w: 9, h: 2, label: '' },
        { type: 'cafe_corner', x: 41, y: 20, w: 9, h: 2, label: 'AN CAFÉ MUỐI • 47 QUANG TRUNG' },
        { type: 'shophouse_blue', x: 59, y: 20, w: 13, h: 2, label: 'TRUNG NGUYÊN LEGEND • 138 NTMK' },
        { type: 'shop_taphoa', x: 35, y: 20, w: 6, h: 2, label: 'PHOTO 132 Q.TRUNG' },
        { type: 'shophouse_cream', x: 22, y: 20, w: 4, h: 2, label: 'BẢO VỆ' },
        { type: 'school_main', x: 4, y: 2, w: 28, h: 4, label: 'TRƯỜNG THCS NGUYỄN HUỆ • 134 QUANG TRUNG' },
        { type: 'shop_miquang', x: 4, y: 34, w: 10, h: 2, label: 'ĂN VẶT & TRÀ SỮA CỔNG TRƯỜNG' },
        { type: 'shop_taphoa', x: 16, y: 34, w: 11, h: 2, label: 'NHÀ SÁCH & VPP QUANG TRUNG' },
        { type: 'shophouse_cream', x: 29, y: 34, w: 20, h: 2, label: '' },
        { type: 'cafe_corner', x: 59, y: 34, w: 10, h: 2, label: 'ANGEL COFFEE • 87 QUANG TRUNG' },
        { type: 'shophouse_blue', x: 4, y: 39, w: 45, h: 2, label: '' },
        { type: 'shophouse_cream', x: 59, y: 39, w: 15, h: 2, label: '' }
      ],
      decor: [
        { type: 'school_gate_arch', x: 15, y: 23, w: 6 },
        { type: 'cainos_bench', x: 9, y: 12 },
        { type: 'cainos_bench', x: 25, y: 12 },
        { type: 'cainos_bench', x: 9, y: 17 },
        { type: 'cainos_bench', x: 25, y: 17 },
        { type: 'cainos_bush', x: 4, y: 8 },
        { type: 'cainos_bush', x: 30, y: 8 },
        { type: 'cainos_bush', x: 4, y: 18 },
        { type: 'cainos_bush', x: 30, y: 18 },
        { type: 'cainos_crate', x: 67, y: 4 },
        { type: 'cainos_crate', x: 74, y: 10 },
        { type: 'cainos_jar', x: 59, y: 15 },
        { type: 'cainos_bush', x: 38, y: 14 },
        { type: 'cainos_bush', x: 69, y: 16 },
        // Đèn giao thông đặt gọn sát mép đường (cột 50, 57), KHÔNG đè lên biển báo!
        { type: 'traffic_light', x: 50, y: 25 },
        { type: 'traffic_light', x: 57, y: 31 },
        // BIỂN TÊN ĐƯỜNG ĐÀ NẴNG CHUẨN THỰC TẾ (trụ sắt sọc trắng-đỏ + bảng xanh dương viền trắng bo góc, đứng thoáng không bị cây che!)
        { type: 'street_sign_dn', x: 47, y: 32, road: 'Đ. QUANG TRUNG', sub: 'QUẬN HẢI CHÂU' },
        { type: 'street_sign_dn', x: 59, y: 24, road: 'Đ. NGUYỄN THỊ MINH KHAI', sub: 'P. THẠCH THANG' },
        { type: 'street_sign_dn', x: 21, y: 24, road: '134 QUANG TRUNG', sub: 'THCS NGUYỄN HUỆ' },
        { type: 'street_sign_dn', x: 59, y: 32, road: 'HƯỚNG SÔNG HÀN →', sub: 'Đ. QUANG TRUNG' },
        // Giàn hoa giấy & dây điện trong kiệt
        { type: 'bougainvillea_arch', x: 49, y: 4, h: 3 },
        { type: 'wire_span', x1: 37, y1: 4, x2: 49, y2: 4 },
        { type: 'wire_span', x1: 49, y1: 4, x2: 51, y2: 10 },
        // Xe máy tay ga / xe số chi tiết đỗ vỉa hè
        { type: 'motorbike_parked', x: 35, y: 4, color: '#d62828' },
        { type: 'motorbike_parked', x: 45, y: 6, color: '#2a9d8f' },
        { type: 'motorbike_parked', x: 65, y: 4, color: '#264653' },
        { type: 'motorbike_parked', x: 44, y: 14, color: '#e9c46a' },
        { type: 'motorbike_parked', x: 36, y: 22, color: '#d62828' },
        { type: 'motorbike_parked', x: 12, y: 33, color: '#2a9d8f' },
        { type: 'street_cart', x: 58, y: 11 },
        { type: 'street_cart', x: 14, y: 33 }
      ],
      trafficLanes: [
        { axis: 'x', dir: 1, laneTile: 29, stopTile: 50 },
        { axis: 'x', dir: -1, laneTile: 27, stopTile: 58 },
        { axis: 'y', dir: 1, laneTile: 53, stopTile: 24 },
        { axis: 'y', dir: -1, laneTile: 55, stopTile: 32 },
        { axis: 'x', dir: -1, laneTile: 26, stopTile: 58 }
      ],
      portals: [
        { x: 38, y: 2, targetMap: 'home', targetX: 7, targetY: 10, dir: 'up', label: 'Vào nhà' },
        { x: 39, y: 2, targetMap: 'home', targetX: 8, targetY: 10, dir: 'up', label: 'Vào nhà' },
        { x: 10, y: 5, targetMap: 'classroom_9_1', targetX: 9, targetY: 11, dir: 'up', label: 'Vào Lớp 9/1' },
        { x: 11, y: 5, targetMap: 'classroom_9_1', targetX: 10, targetY: 11, dir: 'up', label: 'Vào Lớp 9/1' },
        { x: 24, y: 5, targetMap: 'school_library', targetX: 9, targetY: 11, dir: 'up', label: 'Vào Thư Viện' },
        { x: 25, y: 5, targetMap: 'school_library', targetX: 10, targetY: 11, dir: 'up', label: 'Vào Thư Viện' }
      ],
      npcs: [
        {
          id: 'hung_friend', name: 'Hùng (Bạn thân lớp 9/1)', charIdx: 2, x: 44, y: 5, dir: 'left', role: 'student', dialogueId: 'npc_hung',
          barks: ['Ê, đi học thôi kẻo trễ!', 'Nay có tiết chào cờ đầu tuần trước Tượng Bác Hồ đó!', 'Đi đường Quang Trung qua trường nha!']
        },
        {
          id: 'ba_hoa', name: 'Bà Hoa (Xôi Gà 37A NTMK)', charIdx: 1, x: 62, y: 4, dir: 'down', role: 'vendor', dialogueId: 'npc_bahoa',
          barks: ['Xôi gà nóng hổi thơm phức đây!', 'Học sinh ăn sáng giảm 5 ngàn nha con!']
        },
        {
          id: 'guest_xoiga', name: 'Chú Hải (Khách ăn sáng)', charIdx: 3, x: 60, y: 5, dir: 'up', role: 'citizen', dialogueId: 'npc_guest_xoiga',
          barks: ['Xôi gà Bà Hoa số 1 đường này rồi!']
        },
        {
          id: 'co_nho', name: 'Cô Nhỏ (Bún Đậu 74A NTMK)', charIdx: 1, x: 62, y: 10, dir: 'down', role: 'vendor', dialogueId: 'npc_conho',
          barks: ['Trưa tan học ghé ăn bún đậu nha tụi con!']
        },
        {
          id: 'co_ba', name: 'Cô Ba Tạp Hóa', charIdx: 1, x: 71, y: 10, dir: 'down', role: 'vendor', dialogueId: 'npc_coba',
          barks: ['Vở ô ly, bút bi, kẹo me, trà đá mát lạnh đây!']
        },
        {
          id: 'guest_cuango', name: 'Anh Khoa (Sinh viên Bách Khoa)', charIdx: 0, x: 41, y: 14, dir: 'down', role: 'citizen', dialogueId: 'npc_guest_cuango',
          barks: ['Cà phê sáng ở Nguyễn Thị Minh Khai mát ghê.', 'Ráng thi đậu Phan Châu Trinh hay Trần Phú nha em!']
        },
        {
          id: 'guest_xiu', name: 'Chị Thảo (Khách XIU Café)', charIdx: 1, x: 63, y: 16, dir: 'down', role: 'citizen', dialogueId: 'npc_guest_xiu',
          barks: ['Góc tường vàng hoa giấy ở XIU Café đẹp y như Hội An!']
        },
        {
          id: 'barista_ancafe', name: 'Anh Minh (An Café Muối - 47 Quang Trung)', charIdx: 3, x: 44, y: 22, dir: 'down', role: 'vendor', dialogueId: 'npc_ancafe',
          barks: ['Cà phê muối Đà Nẵng thơm béo đây!']
        },
        {
          id: 'anh_tuan_photo', name: 'Anh Tuấn (Tiệm Photo 132 Quang Trung)', charIdx: 3, x: 37, y: 22, dir: 'down', role: 'vendor', dialogueId: 'npc_tuan_photo',
          barks: ['Photo đề cương ôn thi lớp 10 Trần Phú, Phan Châu Trinh đây!']
        },
        {
          id: 'bac_tu_guard', name: 'Bác Tư Bảo Vệ (THCS Nguyễn Huệ)', charIdx: 3, x: 20, y: 22, dir: 'down', role: 'guard', dialogueId: 'npc_bactu',
          barks: ['Đi học nhớ đeo khăn quàng đỏ đầy đủ nha các cháu!', 'Sắp tới giờ đánh trống vào lớp rồi!']
        },
        {
          id: 'walker_student_1', name: 'Nam (Học sinh lớp 9/2)', charIdx: 0, x: 51, y: 8, dir: 'down', role: 'student', dialogueId: 'npc_student_street',
          patrol: [{ x: 51, y: 8 }, { x: 51, y: 24 }, { x: 25, y: 24 }, { x: 51, y: 24 }], speed: 52,
          barks: ['Đi bộ từ Nguyễn Thị Minh Khai qua trường Nguyễn Huệ gần xịt!', 'Sáng nay chưa ôn xong bài Văn nữa...']
        },
        {
          id: 'walker_student_2', name: 'Linh (Học sinh lớp 8/1)', charIdx: 1, x: 42, y: 25, dir: 'left', role: 'student', dialogueId: 'npc_student_street',
          patrol: [{ x: 42, y: 25 }, { x: 18, y: 25 }, { x: 18, y: 18 }, { x: 18, y: 25 }], speed: 48,
          barks: ['Cổng trường 134 Quang Trung đông vui quá!', 'Chiều nay tan học ghé uống trà sữa cổng trường nha!']
        },
        {
          id: 'walker_citizen_1', name: 'Bác Bảy (Tổ trưởng dân phố)', charIdx: 3, x: 57, y: 5, dir: 'down', role: 'citizen', dialogueId: 'npc_bacbay',
          patrol: [{ x: 57, y: 5 }, { x: 57, y: 23 }, { x: 72, y: 23 }, { x: 57, y: 23 }], speed: 42,
          barks: ['Đường Nguyễn Thị Minh Khai sáng nay mát mẻ quá!', 'Cháu nào đi học nhớ đi đúng vạch sang đường ngã tư Quang Trung nhé!']
        },
        {
          id: 'walker_citizen_2', name: 'Cô Lan (Phụ huynh đưa con đi học)', charIdx: 1, x: 10, y: 31, dir: 'right', role: 'citizen', dialogueId: 'npc_colan',
          patrol: [{ x: 8, y: 31 }, { x: 46, y: 31 }], speed: 45,
          barks: ['Trường Nguyễn Huệ năm nay tỷ lệ đậu Phan Châu Trinh cao lắm đó.']
        },
        {
          id: 'school_student_1', name: 'Vy (Sao Đỏ THCS Nguyễn Huệ)', charIdx: 1, x: 14, y: 16, dir: 'down', role: 'student', dialogueId: 'npc_vy_saodo',
          patrol: [{ x: 14, y: 19 }, { x: 14, y: 10 }, { x: 21, y: 10 }, { x: 21, y: 19 }], speed: 46,
          barks: ['Đội Sao Đỏ kiểm tra khăn quàng đỏ và bảng tên đây!', 'Đứng trước Tượng Bác Hồ và Cờ Đỏ Sao Vàng thấy trang nghiêm quá!']
        },
        {
          id: 'school_student_2', name: 'Đức (Học sinh lớp 9/1 - Mê chuyện tâm linh)', charIdx: 2, x: 24, y: 8, dir: 'up', role: 'student', dialogueId: 'npc_duc_rumor',
          barks: ['Ê... cậu có nghe chuyện Cô Thủ Thư ở phòng thư viện này chưa?', 'Tối cắm trại trường năm ngoái tụi nó kể nghe nổi da gà luôn!']
        },
        {
          id: 'school_student_3', name: 'Mai (Học sinh giỏi Văn 9/1)', charIdx: 1, x: 11, y: 12, dir: 'left', role: 'student', dialogueId: 'npc_mai_study',
          barks: ['Mình nhất định phải thi đỗ THPT Phan Châu Trinh!']
        }
      ],
      interactables: [
        { id: 'house_plate', name: 'Cổng Nhà (16.074739, 108.217947)', x: 37, y: 3, sprite: 'none', dialogueId: 'alley_house_plate' },
        { id: 'alley_board', name: 'Bảng Tin Kiệt Nguyễn Thị Minh Khai', x: 42, y: 6, sprite: 'sparkle', dialogueId: 'alley_board' },
        { id: 'sign_school_gate', name: 'Cổng Trường THCS Nguyễn Huệ (134 Quang Trung)', x: 21, y: 24, sprite: 'sparkle', dialogueId: 'sign_school_gate' },
        { id: 'uncle_ho_statue', name: 'Tượng Bác Hồ Chí Minh & Cột Cờ Tổ Quốc', x: 17, y: 13, sprite: 'sparkle', dialogueId: 'statue_uncle_ho' },
        { id: 'school_board', name: 'Bảng Tin Liên Đội THCS Nguyễn Huệ', x: 17, y: 8, sprite: 'sparkle', dialogueId: 'school_noticeboard' },
        { id: 'sign_intersection', name: 'Biển Tên Đường Quang Trung – Nguyễn Thị Minh Khai', x: 47, y: 32, sprite: 'none', dialogueId: 'sign_intersection' },
        { id: 'sign_songhan', name: 'Biển Đường Quang Trung → Bờ Sông Hàn', x: 59, y: 32, sprite: 'sparkle', dialogueId: 'sign_to_songhan' }
      ]
    },

    // ===== 3. PHÒNG HỌC LỚP 9/1 =====
    classroom_9_1: {
      id: 'classroom_9_1',
      name: 'Phòng Học Lớp 9/1 — THCS Nguyễn Huệ',
      subtitle: 'Dãy phòng học chính • 134 Quang Trung',
      ambient: 'rgba(255, 228, 175, 0.04)',
      petals: false,
      isIndoor: true,
      floorStyle: 'wood_classroom',
      layout: [
        'wwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwww',
        'wffffffffffffffffffw',
        'wffffftttffffffffffw',
        'wffffffffffffffffffw',
        'wffkkffkkffkkffkkffw',
        'wffffffffffffffffffw',
        'wffkkffkkffkkffkkffw',
        'wffffffffffffffffffw',
        'wffkkffkkffkkffkkffw',
        'wffffffffffffffffffw',
        'wffffffffffffffffffw',
        'wwwwwwwwwddwwwwwwwww',
        'wwwwwwwwwddwwwwwwwww'
      ],
      rugs: [
        { type: 'green_school', x: 5.5, y: 2.3, w: 4.0, h: 1.5 }
      ],
      furniture: [
        { kind: 'chalkboard_wall', x: 7.2, y: 0.3, w: 5.6, h: 1.7 },
        { kind: 'study_desk_wide', x: 5.5, y: 2.6, w: 3.5, h: 1.4 },
        { kind: 'globe', x: 14.2, y: 1.6, w: 0.9, h: 1.4 },
        { kind: 'bookshelf_compact', x: 16.3, y: 0.9, w: 2.0, h: 2.0 },
        { kind: 'plant_pot', x: 1.4, y: 1.6, w: 1.0, h: 1.6 },
        { kind: 'student_desk', x: 3.0, y: 4.6, w: 2.0, h: 1.5 },
        { kind: 'student_desk', x: 7.0, y: 4.6, w: 2.0, h: 1.5 },
        { kind: 'student_desk', x: 11.0, y: 4.6, w: 2.0, h: 1.5 },
        { kind: 'student_desk', x: 15.0, y: 4.6, w: 2.0, h: 1.5 },
        { kind: 'student_desk', x: 3.0, y: 6.6, w: 2.0, h: 1.5 },
        { kind: 'student_desk', x: 7.0, y: 6.6, w: 2.0, h: 1.5 },
        { kind: 'student_desk', x: 11.0, y: 6.6, w: 2.0, h: 1.5 },
        { kind: 'student_desk', x: 15.0, y: 6.6, w: 2.0, h: 1.5 },
        { kind: 'student_desk', x: 3.0, y: 8.6, w: 2.0, h: 1.5 },
        { kind: 'student_desk', x: 7.0, y: 8.6, w: 2.0, h: 1.5 },
        { kind: 'student_desk', x: 11.0, y: 8.6, w: 2.0, h: 1.5 },
        { kind: 'student_desk', x: 15.0, y: 8.6, w: 2.0, h: 1.5 }
      ],
      decor: [
        { type: 'window_curtain', x: 3.0, y: 0.3 },
        { type: 'world_map', x: 13.8, y: 0.4 }
      ],
      portals: [
        { x: 9, y: 12, targetMap: 'ntmk_alley', targetX: 10, targetY: 6, dir: 'down', label: 'Ra sân trường' },
        { x: 10, y: 12, targetMap: 'ntmk_alley', targetX: 11, targetY: 6, dir: 'down', label: 'Ra sân trường' }
      ],
      npcs: [
        {
          id: 'teacher_ha', name: 'Cô Hà (Giáo viên Chủ nhiệm 9/1)', charIdx: 1, x: 9, y: 3, dir: 'down', role: 'teacher', dialogueId: 'npc_coha',
          barks: ['Năm nay cuối cấp rồi, cả lớp cố gắng ôn thi vào lớp 10 nhé!']
        },
        {
          id: 'classmate_khanh', name: 'Khánh (Lớp trưởng 9/1)', charIdx: 0, x: 6, y: 6, dir: 'up', role: 'student', dialogueId: 'npc_khanh',
          barks: ['Mình đang giải thử đề Toán tuyển sinh lớp 10 Đà Nẵng năm ngoái.']
        }
      ],
      interactables: [
        { id: 'class_board', name: 'Bảng Phấn Lớp 9/1 & Ảnh Bác Hồ', x: 10, y: 2, sprite: 'sparkle', dialogueId: 'class_blackboard' },
        { id: 'player_seat', name: 'Bàn Học Của Bạn (Lớp 9/1)', x: 11, y: 7, sprite: 'sparkle', dialogueId: 'class_seat' }
      ]
    },

    // ===== 4. THƯ VIỆN TRƯỜNG THCS NGUYỄN HUỆ =====
    school_library: {
      id: 'school_library',
      name: 'Thư Viện Trường THCS Nguyễn Huệ',
      subtitle: 'Không gian đọc sách & kệ sổ lưu niệm cũ',
      ambient: 'rgba(95, 85, 145, 0.14)',
      petals: false,
      isIndoor: true,
      floorStyle: 'herringbone',
      layout: [
        'wwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwww',
        'wuuuuufffffffuuuuuuw',
        'wffffffffffffffffffw',
        'wuuuuffkkffkkffuuuuw',
        'wffffffffffffffffffw',
        'wuuuuffkkffkkffuuuuw',
        'wffffffffffffffffffw',
        'wffffffffffffffffffw',
        'wfftttfffffffffuuufw',
        'wffffffffffffffffffw',
        'wffffffffffffffffffw',
        'wwwwwwwwwddwwwwwwwww',
        'wwwwwwwwwddwwwwwwwww'
      ],
      rugs: [
        { type: 'green_school', x: 6.5, y: 3.8, w: 7.0, h: 4.2 }
      ],
      furniture: [
        { kind: 'bookshelf_compact', x: 1.2, y: 0.9, w: 2.2, h: 2.1 },
        { kind: 'bookshelf_compact', x: 3.5, y: 0.9, w: 2.2, h: 2.1 },
        { kind: 'bookshelf_compact', x: 14.0, y: 0.9, w: 2.2, h: 2.1 },
        { kind: 'bookshelf_compact', x: 16.3, y: 0.9, w: 2.2, h: 2.1 },
        { kind: 'bookcase_glass', x: 1.1, y: 3.2, w: 3.8, h: 2.1 },
        { kind: 'bookcase_glass', x: 15.1, y: 3.2, w: 3.8, h: 2.1 },
        { kind: 'bookcase_glass', x: 1.1, y: 5.3, w: 3.8, h: 2.1 },
        { kind: 'bookcase_glass', x: 15.1, y: 5.3, w: 3.8, h: 2.1 },
        { kind: 'student_desk', x: 7.0, y: 3.9, w: 2.0, h: 1.5 },
        { kind: 'student_desk', x: 11.0, y: 3.9, w: 2.0, h: 1.5 },
        { kind: 'student_desk', x: 7.0, y: 5.9, w: 2.0, h: 1.5 },
        { kind: 'student_desk', x: 11.0, y: 5.9, w: 2.0, h: 1.5 },
        { kind: 'study_desk_wide', x: 2.0, y: 8.7, w: 3.0, h: 1.4 },
        { kind: 'bookcase_glass', x: 15.0, y: 8.2, w: 3.0, h: 2.1 },
        { kind: 'globe', x: 12.6, y: 1.5, w: 0.9, h: 1.4 }
      ],
      decor: [
        { type: 'window_curtain', x: 8.8, y: 0.3 },
        { type: 'world_map', x: 6.2, y: 0.4 }
      ],
      portals: [
        { x: 9, y: 12, targetMap: 'ntmk_alley', targetX: 24, targetY: 6, dir: 'down', label: 'Ra sân trường' },
        { x: 10, y: 12, targetMap: 'ntmk_alley', targetX: 25, targetY: 6, dir: 'down', label: 'Ra sân trường' }
      ],
      npcs: [
        {
          id: 'librarian_thao', name: 'Cô Thảo (Phụ trách Thư Viện)', charIdx: 1, x: 3, y: 10, dir: 'down', role: 'teacher', dialogueId: 'npc_librarian',
          barks: ['Trong thư viện nhớ đi nhẹ nói khẽ nha các em.']
        }
      ],
      interactables: [
        { id: 'old_record_shelf', name: 'Kệ Sổ Lưu Niệm Cũ Trong Góc Tối', x: 16, y: 10, sprite: 'note', dialogueId: 'library_mystery_note' },
        { id: 'exam_prep_shelf', name: 'Tủ Sách Ôn Thi Tuyển Sinh Lớp 10', x: 3, y: 4, sprite: 'sparkle', dialogueId: 'library_exam_books' }
      ]
    }
  };

  return { SOLID_TILES, MAPS };
})();
