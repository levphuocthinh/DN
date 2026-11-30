// Hệ thống 10 Bản Đồ Liên Thông Chương 1 — "Hồi Ức Đà Nẵng":
// 1. home: Nhà nhân vật chính (3 gian ngăn nắp + sân gạch đỏ Đà Nẵng)
// 2. ntmk_alley: Đại bản đồ Khu phố Hải Châu (Đ. Nguyễn Thị Minh Khai – Đ. Quang Trung – Hoa Viên Hồ Hoa Súng – Cổng Trường 134 Quang Trung & các Kiệt nhà dân sầm uất)
// 3. house_hung: Nhà Bạn Thân Hùng (45 Kiệt NTMK — Nội thất gạch xanh mát, góc PC & kệ truyện tranh, có Cô Mai mẹ Hùng)
// 4. house_bacbay: Nhà Bác Bảy Tổ Trưởng (82 NTMK — Nội thất gỗ cổ truyền Đà Nẵng, bộ trường kỷ đỏ, tủ kỷ vật xưa, có Bà Bảy)
// 5. house_khanh: Nhà Lớp Trưởng Khánh (Nam Quang Trung — Nội thất gia đình trí thức hiếu học, phòng tự học đôi, có Chú Hoàng kỹ sư cầu đường)
// 6. school_campus: ĐẠI KHUÔN VIÊN TRƯỜNG THCS NGUYỄN HUỆ (56x42 ô) dựng chuẩn theo ảnh vệ tinh thực tế 134 Quang Trung:
//    - Dãy phòng học chính Mái Ngói Đỏ dài phía Tây-Bắc + Tháp Đồng Hồ
//    - Cầu nối hành lang trên cao sang Dãy nhà Mái Xanh dài phía Đông (Thư Viện & Căng Tin)
//    - Mái vòm sân khấu lớn phía Bắc + Lễ đài Tượng Bác Hồ Chí Minh & Cột Cờ Tổ Quốc
//    - Sân Bóng Rổ chuẩn vệ tinh + Nhà Đa Năng mái tôn có dải lấy sáng góc Tây-Nam
//    - 2 cụm Nhà xe học sinh mái xanh giữa sân + Dãy Hiệu Bộ phía Nam + 16 NPC học sinh/thầy cô đi lại tấp nập!
// 7. classroom_9_1: Phòng Học Lớp 9/1 (Cô Hà & Lớp trưởng Khánh)
// 8. classroom_9_2: Phòng Học Lớp 9/2 (Bảo & Ngọc)
// 9. teachers_office: Phòng Hội Đồng Giáo Viên (Thầy Phó Hiệu Trưởng Phúc & Hồ sơ tuyển sinh lớp 10)
// 10. school_library: Thư Viện Trường THCS Nguyễn Huệ (Cô Thảo & Nhiệm vụ bí ẩn "Cô Thủ Thư")

window.GameMaps = (() => {
  const SOLID_TILES = new Set([
    'w', 'b', 'k', 't', 'c', 'v', 'x', 'g', 'u',
    'H', 'B', 'M', 'N', 'P', 'T', 'G', 'E', 'Q', 'S', 'C', 'O', 'K', 'F', 'A',
    '~', 'h', 'z'
  ]);

  // ===== 1. XÂY DỰNG ĐẠI BẢN ĐỒ KHU PHỐ HẢI CHÂU (76x44) =====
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

    // A. TRỤC ĐƯỜNG NGUYỄN THỊ MINH KHAI (Bắc - Nam: cột 52..56) & ĐƯỜNG QUANG TRUNG (Đông - Tây: hàng 26..30)
    fill(52, 0, 56, H - 1, 'R');
    fill(54, 0, 54, H - 1, 'V');

    fill(0, 26, W - 1, 30, 'R');
    for (let x = 1; x < W - 1; x++) {
      if (x < 50 || x > 58) {
        if (x % 5 !== 0) grid[28][x] = 'L';
      }
    }

    // Vạch sang đường tại Ngã tư Quang Trung - Nguyễn Thị Minh Khai & trước Cổng trường 134 Quang Trung!
    fill(52, 25, 56, 25, 'W');
    fill(52, 31, 56, 31, 'W');
    fill(51, 26, 51, 30, 'Z');
    fill(57, 26, 57, 30, 'Z');
    fill(19, 26, 20, 30, 'Z'); // Vạch sang đường học sinh trước cổng trường THCS Nguyễn Huệ!
    fill(52, 26, 56, 30, 'R');

    // B. KHU KIỆT NHÀ NHÂN VẬT & NHÀ BẠN THÂN HÙNG (cột 34..50, hàng 0..7)
    fill(34, 0, 50, 0, 'P');
    for (let y = 0; y <= 7; y++) grid[y][34] = 'P';
    // Nhà nhân vật chính (cột 35..42, cửa 38..39)
    fill(35, 1, 42, 1, 'M');
    fill(35, 2, 42, 2, 'H');
    grid[1][38] = 'd'; grid[1][39] = 'd';
    grid[2][38] = 'a'; grid[2][39] = 'a';
    // NHÀ DÂN #1 CÓ THỂ VÀO: Nhà Bạn Hùng (45 Kiệt NTMK — cột 43..49, cửa mở tại cột 45..46!)
    fill(43, 1, 49, 1, 'N');
    fill(43, 2, 49, 2, 'B');
    grid[1][45] = 'd'; grid[1][46] = 'd';
    grid[2][45] = 'a'; grid[2][46] = 'a';

    fill(35, 3, 50, 6, 'a');
    grid[3][36] = 'G';
    grid[3][40] = 'E';
    grid[3][43] = 'G';
    grid[3][49] = 'E';
    grid[6][42] = 'O';
    fill(34, 7, 49, 7, 'P');

    // C. KHU PHỐ TÂY HẢI CHÂU & CỔNG TRƯỜNG THCS NGUYỄN HUỆ (cột 2..33, hàng 1..25 — Dày đặc phố thị Đà Nẵng như ảnh vệ tinh!)
    // Hẻm Kiệt 136 Quang Trung chạy dọc cột 10..12 & hẻm ngang hàng 6..7
    fill(10, 1, 12, 24, 'a');
    fill(2, 6, 33, 7, 'a');

    // Ô phố Tây-Bắc 1 (cột 3..9, hàng 1..5): Quán Mì Quảng Phú Chiêm Dì Năm
    fill(3, 1, 9, 2, 'M');
    fill(3, 3, 9, 3, 'Q');
    fill(3, 4, 9, 5, 'q');
    grid[4][4] = 'C';
    grid[4][7] = 'C';

    // Ô phố Tây-Bắc 2 (cột 14..32, hàng 1..5): Dãy nhà ống 3 tầng lệch mái & Biệt thự sân vườn Hải Châu
    fill(14, 1, 21, 2, 'N');
    fill(14, 3, 21, 3, 'B');
    fill(22, 1, 24, 5, ',');
    grid[2][23] = 'T';
    grid[4][22] = 'm'; grid[4][24] = 'm';
    fill(25, 1, 32, 2, 'M');
    fill(25, 3, 32, 3, 'H');
    fill(14, 4, 21, 5, 's');
    fill(25, 4, 32, 5, 's');
    grid[4][15] = 'G';
    grid[4][31] = 'G';

    // Ô phố Tây-Nam 1 (cột 3..9, hàng 9..22): Biệt thự sân vườn & Tiểu cảnh ghế đá khu dân cư Quang Trung
    fill(3, 9, 8, 10, 'M');
    fill(3, 11, 8, 11, 'H');
    fill(3, 12, 9, 16, ',');
    fill(3, 12, 9, 12, 'h');
    grid[12][6] = ',';
    grid[14][4] = 'm'; grid[14][8] = 'm';
    grid[15][6] = 'T';
    fill(3, 18, 9, 19, 'N');
    fill(3, 20, 9, 20, 'B');
    fill(3, 21, 9, 22, 's');

    // Ô phố Giữa (cột 14..32, hàng 9..15): Tiệm Cà Phê Yên (theo đúng bản đồ thật sát trường Nguyễn Huệ!) & Nhà phố
    fill(14, 9, 22, 10, 'M');
    fill(14, 11, 22, 11, 'H');
    fill(14, 12, 23, 14, 'q');
    grid[12][15] = 'C';
    grid[12][19] = 'C';
    grid[13][22] = 'G';
    fill(24, 9, 25, 14, ',');
    grid[11][24] = 'T';
    grid[13][25] = 'm';
    fill(26, 9, 32, 10, 'N');
    fill(26, 11, 32, 11, 'B');
    fill(26, 12, 32, 14, 's');

    // CỔNG TRƯỜNG THCS NGUYỄN HUỆ • 134 QUANG TRUNG (cột 13..32, hàng 17..23 -> bước vào cổng chuyển cảnh sang Đại Khuôn Viên!)
    fill(13, 17, 32, 17, 'P');
    for (let y = 17; y <= 23; y++) {
      grid[y][13] = 'P';
      grid[y][32] = 'P';
    }
    fill(13, 23, 32, 23, 'P');
    fill(17, 23, 22, 23, 'q'); // Cổng trường mở rộng 6 ô uy nghiêm trên đường Quang Trung!
    fill(14, 18, 31, 22, 'q');
    // Khối mái cổng hành chính phía sau cổng chào + lối vòm chuyển cảnh ở cột 19..20, hàng 21!
    fill(15, 18, 24, 19, 'M');
    fill(15, 20, 24, 20, 'H');
    grid[19][19] = 'd'; grid[19][20] = 'd';
    grid[20][19] = 'q'; grid[20][20] = 'q';
    // Bốt bảo vệ Bác Tư bên phải cổng trường (cột 26..29, hàng 19..20)
    fill(26, 19, 29, 19, 'M');
    fill(26, 20, 29, 20, 'H');
    grid[21][15] = 'T';
    grid[21][30] = 'T';

    // D. DÃY PHỐ ĐƯỜNG NGUYỄN THỊ MINH KHAI (Gồm Nhà Bác Bảy có thể vào + Cửa Ngõ Café + An Café Muối + Hàng quán)
    // NHÀ DÂN #2 CÓ THỂ VÀO: Nhà Bác Bảy Tổ Trưởng (82 NTMK — cột 35..41, hàng 8..10, cửa mở cột 37..38!)
    fill(35, 8, 41, 9, 'M');
    fill(35, 10, 41, 10, 'H');
    grid[9][37] = 'd'; grid[9][38] = 'd';
    grid[10][37] = 'q'; grid[10][38] = 'q';

    fill(42, 8, 43, 10, 'a');
    fill(44, 8, 49, 9, 'N');
    fill(44, 10, 49, 10, 'B');
    fill(35, 11, 49, 11, 's');
    grid[11][35] = 'm'; grid[11][41] = 'G';

    // Cửa Ngõ Café (102 NTMK)
    fill(38, 12, 48, 12, 'M');
    fill(38, 13, 48, 13, 'H');
    fill(38, 14, 49, 15, ',');
    fill(39, 14, 48, 14, 'q');
    fill(35, 12, 37, 15, ',');
    grid[13][36] = 'T';
    grid[15][36] = 'm'; grid[15][39] = 'm'; grid[15][47] = 'm';
    grid[14][40] = 'C'; grid[14][43] = 'C'; grid[14][46] = 'C';
    grid[14][49] = 'T';

    // Nhà phố & Tiệm Photo 132 Quang Trung + An Café Muối (47 Quang Trung)
    fill(40, 16, 48, 17, 'N');
    fill(40, 18, 48, 18, 'B');
    fill(35, 16, 39, 18, ',');
    grid[17][37] = 'm'; grid[17][38] = 'G';

    fill(35, 20, 40, 20, 'N');
    fill(35, 21, 40, 21, 'S');
    fill(41, 20, 49, 20, 'M');
    fill(41, 21, 49, 21, 'H');
    fill(41, 22, 49, 22, 'q');
    grid[22][42] = 'C'; grid[22][45] = 'K'; grid[22][47] = 'C';

    // Phía Đông NTMK: Xôi Gà Bà Hoa (37A), Mì Cay Seoul (40), Bún Đậu Cô Nhỏ (74A), Tạp Hóa Cô Ba, XIU Café (128), Trung Nguyên (138)
    fill(59, 1, 66, 2, 'M');
    fill(59, 3, 66, 3, 'Q');
    fill(59, 4, 66, 4, 'q');
    grid[4][60] = 'C'; grid[4][64] = 'C';
    fill(68, 1, 74, 2, 'N');
    fill(68, 3, 74, 3, 'B');
    fill(67, 1, 67, 4, 'a');
    fill(69, 5, 74, 6, ',');
    grid[5][70] = 'm'; grid[5][72] = 'm'; grid[6][73] = 'T';

    fill(59, 7, 66, 8, 'M');
    fill(59, 9, 66, 9, 'Q');
    fill(59, 10, 66, 10, 'q');
    grid[10][60] = 'C'; grid[10][64] = 'C';
    fill(68, 7, 74, 8, 'N');
    fill(68, 9, 74, 9, 'S');
    grid[10][70] = 'C';
    fill(60, 12, 74, 12, 's');
    grid[12][67] = 'h'; grid[12][68] = 'h';

    fill(59, 13, 69, 14, 'M');
    fill(59, 15, 69, 15, 'H');
    fill(59, 16, 73, 18, ',');
    fill(60, 16, 68, 16, 'q');
    grid[16][60] = 'G'; grid[16][62] = 'C'; grid[16][65] = 'C'; grid[16][68] = 'G';
    grid[17][61] = 'm'; grid[17][64] = 'm'; grid[17][67] = 'm'; grid[17][71] = 'T';
    fill(70, 13, 74, 15, 'N');

    fill(59, 19, 71, 20, 'N');
    fill(59, 21, 71, 21, 'B');
    fill(60, 22, 68, 22, 'q');
    grid[22][61] = 'C'; grid[22][65] = 'C'; grid[22][69] = 'T';

    // E. KHU PHÍA NAM ĐƯỜNG QUANG TRUNG (Sân ẩm thực học trò + NHÀ LỚP TRƯỞNG KHÁNH CÓ THỂ VÀO + Hoa Viên Hồ Hoa Súng + Angel Coffee)
    fill(4, 33, 13, 34, 'M');
    fill(4, 35, 13, 35, 'Q');
    fill(14, 33, 16, 43, 'q');
    fill(17, 33, 27, 34, 'N');
    fill(17, 35, 27, 35, 'S');
    fill(4, 36, 27, 38, 'q');
    grid[36][6] = 'C'; grid[36][9] = 'C'; grid[36][19] = 'C';
    grid[37][4] = 'G'; grid[37][27] = 'G';

    fill(4, 39, 9, 40, 'M');
    fill(4, 41, 9, 41, 'H');
    fill(10, 39, 13, 42, ',');
    grid[40][11] = 'T'; grid[41][12] = 'm';

    // NHÀ DÂN #3 CÓ THỂ VÀO: Nhà Lớp Trưởng Khánh (cột 17..23, hàng 39..41, cửa mở cột 19..20, sân gạch hàng 42..43!)
    fill(17, 39, 23, 40, 'N');
    fill(17, 41, 23, 41, 'B');
    grid[40][19] = 'd'; grid[40][20] = 'd';
    grid[41][19] = 'q'; grid[41][20] = 'q';
    fill(14, 42, 27, 43, 'q');
    fill(24, 39, 27, 41, ',');
    grid[40][25] = 'T'; grid[41][26] = 'm';

    // Công viên Hoa Viên Quang Trung & Hồ Hoa Súng
    fill(29, 33, 50, 42, ',');
    fill(29, 33, 50, 33, 'h');
    fill(29, 42, 50, 42, 'h');
    for (let y = 33; y <= 42; y++) {
      grid[y][29] = 'h';
      grid[y][50] = 'h';
    }
    fill(37, 33, 40, 33, 'q');
    fill(50, 37, 50, 38, 'q');
    fill(33, 36, 41, 37, 'q');
    fill(38, 34, 39, 41, 'q');
    fill(41, 38, 49, 38, 'q');
    fill(42, 34, 48, 37, '~');
    fill(31, 34, 35, 35, 'm');
    fill(31, 39, 36, 40, 'm');
    fill(42, 39, 47, 40, 'm');
    grid[35][36] = 'T'; grid[40][48] = 'T'; grid[39][32] = 'T';

    // Angel Coffee • 87 Quang Trung
    fill(59, 33, 61, 42, 'q');
    fill(62, 33, 71, 34, 'M');
    fill(62, 35, 71, 35, 'H');
    fill(62, 36, 73, 38, 'q');
    grid[36][64] = 'C'; grid[36][68] = 'C'; grid[37][72] = 'G';
    fill(72, 33, 74, 35, ',');
    grid[34][73] = 'T';
    fill(62, 39, 66, 41, ',');
    grid[40][63] = 'm'; grid[40][65] = 'm';
    fill(67, 39, 73, 40, 'N');
    fill(67, 41, 73, 41, 'B');

    const streetTrees = [
      [5, 24], [12, 24], [33, 24], [40, 24],
      [63, 24], [71, 24],
      [5, 32], [13, 32], [23, 32], [33, 32], [44, 32],
      [64, 32], [72, 32],
      [50, 5], [50, 11], [50, 18], [50, 35],
      [58, 6], [58, 13], [58, 19], [58, 36]
    ];
    for (const [tx, ty] of streetTrees) grid[ty][tx] = 'T';

    return grid.map((r) => r.join(''));
  }

  // ===== 2. XÂY DỰNG ĐẠI KHUÔN VIÊN TRƯỜNG THCS NGUYỄN HUỆ (56x42 — CHUẨN BỐ CỤC ẢNH VỆ TINH 134 QUANG TRUNG!) =====
  function buildNguyenHueCampusGrid() {
    const W = 56;
    const H = 42;
    const grid = Array.from({ length: H }, () => Array(W).fill('f'));

    const fill = (x1, y1, x2, y2, ch) => {
      for (let y = Math.max(0, y1); y <= Math.min(H - 1, y2); y++) {
        for (let x = Math.max(0, x1); x <= Math.min(W - 1, x2); x++) {
          grid[y][x] = ch;
        }
      }
    };

    // Viền cây xanh ngoài tường rào trường học
    fill(0, 0, W - 1, H - 1, ',');
    fill(3, 2, 52, 39, 'f');

    // Tường rào đá bao quanh khuôn viên trường (cột 2..53, hàng 1..40)
    fill(2, 1, 53, 1, 'P');
    fill(2, 40, 53, 40, 'P');
    for (let y = 1; y <= 40; y++) {
      grid[y][2] = 'P';
      grid[y][53] = 'P';
    }
    // Cổng chính 134 Quang Trung phía Nam (cột 24..29, hàng 40..41)
    fill(24, 39, 29, 41, 'q');

    // Đại lộ đá trung tâm từ Cổng Chính thẳng lên Lễ Đài Tượng Bác Hồ & Sân Khấu Vòm!
    fill(24, 7, 31, 39, 'q');
    fill(10, 7, 42, 8, 'q');
    fill(20, 13, 38, 17, 'q');
    fill(20, 33, 42, 34, 'q');

    // 1. DÃY PHÒNG HỌC CHÍNH MÁI NGÓI ĐỎ PHÍA TÂY-BẮC (cột 5..34, hàng 2..6 + cánh trái cột 4..8, hàng 7..19)
    fill(5, 2, 34, 4, 'M');
    fill(5, 5, 34, 6, 'H');
    // Cửa vào Lớp 9/1 (cột 12..13, hàng 6) & Lớp 9/2 (cột 23..24, hàng 6)
    grid[5][12] = 'd'; grid[5][13] = 'd';
    grid[6][12] = 'q'; grid[6][13] = 'q';
    grid[5][23] = 'd'; grid[5][24] = 'd';
    grid[6][23] = 'q'; grid[6][24] = 'q';

    // Cánh phòng học mái đỏ nối dài xuống phía Tây (đúng theo khối mái đỏ chéo dài trong ảnh vệ tinh!)
    fill(4, 7, 8, 18, 'M');
    fill(4, 19, 8, 19, 'H');
    fill(9, 7, 9, 19, 'q');

    // 2. CẦU NỐI HÀNH LANG TRÊN CAO (cột 35..42, hàng 3..4) & DÃY NHÀ MÁI XANH DÀI PHÍA ĐÔNG (cột 43..51, hàng 4..33)
    // Gầm cầu nối (hàng 5..6, cột 36..41) lát đá đi qua lại thông thoáng!
    fill(35, 3, 42, 4, 'N');
    fill(35, 5, 42, 7, 'q');

    // Khối Bắc Dãy Đông: THƯ VIỆN TRƯỜNG THCS NGUYỄN HUỆ (cột 43..51, hàng 5..12, cửa tại cột 45..46, hàng 12!)
    fill(43, 5, 51, 11, 'N');
    fill(43, 12, 51, 12, 'B');
    grid[11][45] = 'd'; grid[11][46] = 'd';
    grid[12][45] = 'q'; grid[12][46] = 'q';
    fill(39, 13, 51, 15, 'q'); // Khoảng sân đọc sách yên tĩnh rợp bóng cây trước cửa Thư Viện!

    // Khối Nam Dãy Đông: Dãy Phòng Bộ Môn & Căng Tin Học Đường (cột 43..51, hàng 16..33)
    fill(43, 16, 51, 32, 'N');
    fill(43, 33, 51, 33, 'B');
    // Sân Căng Tin Trường râm mát (cột 38..42, hàng 22..28)
    fill(38, 22, 42, 28, 'q');
    grid[23][40] = 'C';
    grid[26][40] = 'C';
    grid[28][41] = 'G';

    // 3. MÁI VÒM SÂN KHẤU LỚN PHÍA BẮC (cột 25..31, hàng 9..10) & LỄ ĐÀI TƯỢNG BÁC HỒ + CỘT CỜ TỔ QUỐC (cột 26..29, hàng 14)
    fill(25, 9, 31, 10, 'M');
    grid[14][26] = 'A';
    grid[14][27] = 'A';
    grid[14][28] = 'F';
    grid[14][29] = 'F';
    grid[10][21] = 'O'; // Bảng tin Liên Đội kính lớn

    // 4. NHÀ ĐA NĂNG CÓ DẢI LẤY SÁNG (cột 4..8, hàng 23..31) & SÂN BÓNG RỔ CHUẨN ẢNH VỆ TINH (cột 10..19, hàng 21..32 -> ký hiệu 'J')!
    fill(4, 23, 8, 30, 'N');
    fill(4, 31, 8, 31, 'B');
    fill(10, 21, 19, 32, 'J'); // 'J' = Mặt sân bóng rổ xanh lá - đỏ cam kẻ vạch trắng chuẩn vệ tinh!

    // 5. HAI CỤM NHÀ XE HỌC SINH MÁI XANH GIỮA SÂN TRƯỜNG (y hệt 2 dải mái xanh giữa sân trong ảnh vệ tinh!)
    fill(22, 21, 26, 22, 'N');
    fill(22, 26, 26, 27, 'N');
    fill(31, 21, 35, 22, 'N');
    fill(31, 26, 35, 27, 'N');

    // Vườn cây & Hàng rào cây cảnh cắt tỉa trong sân trường
    fill(11, 10, 18, 17, ',');
    fill(11, 10, 18, 10, 'h');
    fill(11, 17, 18, 17, 'h');
    grid[13][11] = ','; grid[13][18] = ',';
    grid[12][13] = 'm'; grid[12][16] = 'm';
    grid[15][13] = 'm'; grid[15][16] = 'm';

    fill(35, 9, 40, 12, ',');
    grid[10][36] = 'm'; grid[10][39] = 'm';

    // Sân đá cầu giờ ra chơi phía Đông-Nam (cột 36..41, hàng 29..32)
    fill(36, 29, 41, 32, 'q');

    // 6. DÃY NHÀ HIỆU BỘ / HÀNH CHÍNH PHÍA NAM (cột 6..21, hàng 35..37 -> cửa Phòng Hội Đồng cột 13..14, hàng 37!) & PHÒNG BẢO VỆ (cột 31..35)
    fill(6, 35, 21, 36, 'N');
    fill(6, 37, 21, 37, 'B');
    grid[36][13] = 'd'; grid[36][14] = 'd';
    grid[37][13] = 'q'; grid[37][14] = 'q';
    fill(6, 38, 23, 39, 'q');

    fill(31, 35, 35, 36, 'M');
    fill(31, 37, 35, 37, 'H');
    fill(31, 38, 50, 39, 'q'); // Sân trước bên phải cổng trường rợp bóng cây cổ thụ

    // Hệ thống đại thụ Phượng Vĩ & Bàng cổ thụ rợp bóng khắp sân trường (đúng vị trí các tán cây lớn trong ảnh vệ tinh!)
    // Two garden walks frame the entrance plaza, with a west path to class 9/1.
    fill(23, 34, 30, 38, 'q');
    fill(11, 8, 13, 19, 'q');
    fill(12, 18, 31, 19, 'q');
    fill(17, 11, 18, 16, ',');
    fill(36, 17, 39, 19, ',');
    fill(22, 35, 23, 37, ',');
    fill(36, 35, 37, 37, ',');
    for (const [bx, by] of [[23, 36], [31, 38], [21, 30], [36, 25], [19, 12], [35, 14], [39, 18], [15, 9]]) {
      grid[by][bx] = 'z';
      grid[by][bx + 1] = 'z';
    }

    const campusTrees = [
      [22, 37], [30, 35], [10, 11], [17, 15], [15, 19], [21, 19],
      [34, 11], [39, 11], [41, 16], [41, 20],
      [21, 31], [28, 31], [38, 35], [45, 36], [50, 36]
    ];
    for (const [tx, ty] of campusTrees) grid[ty][tx] = 'T';

    return grid.map((r) => r.join(''));
  }

  const MAPS = {
    // ===== 1. NHÀ NHÂN VẬT CHÍNH (24x17) =====
    home: {
      id: 'home',
      name: 'Nhà Nhân Vật (16.0747°N, 108.2179°E)',
      subtitle: 'Kiệt Nguyễn Thị Minh Khai • Quận Hải Châu',
      ambient: 'rgba(255, 228, 180, 0.03)',
      petals: false,
      isIndoor: true,
      layout: [
        'wwwwwwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwwwwwww',
        'wbbufkkwgffvvfuuwcccccfw',
        'wbbffffwffffffffwffffffw',
        'wffffffwffuuuuffwffffffw',
        'wffffffdfffttfffdffttffw',
        'wuuffffdffffffffdffffffw',
        'wuuffffwffffffffwffffffw',
        'wwwwwwwwwwwddwwwwwwwwwww',
        'wwwwwwwwwwwddwwwwwwwwwww',
        'PyyyyyyyyyyaayyyyyyyyyyP',
        'PyyyyyyyyyyaayyyyyyyyyyP',
        'PyyyyyyyyyyaayyyyyxgyyyP',
        'PygyyyyyyyyaayyyyyyyyyyP',
        'PyyyyyyyyyyaayyyyyyyyyyP',
        'PPPPPPPPPPPaaPPPPPPPPPPP'
      ],
      rugs: [
        { type: 'blue_bed', x: 3.3, y: 4.8, w: 2.6, h: 3.0 },
        { type: 'red_gold', x: 9.8, y: 4.3, w: 4.4, h: 3.5 },
        { type: 'green_school', x: 18.1, y: 5.2, w: 3.6, h: 2.6 }
      ],
      furniture: [
        { kind: 'bed_cozy', x: 1.1, y: 2.4, w: 2.0, h: 2.9 },
        { kind: 'nightstand_lamp', x: 3.15, y: 2.55, w: 0.95, h: 1.45 },
        { kind: 'desk_student_home', x: 4.85, y: 2.55, w: 2.0, h: 1.5 },
        { kind: 'wardrobe_wood', x: 1.1, y: 6.1, w: 1.9, h: 2.5 },

        { kind: 'plant_pot', x: 8.15, y: 2.15, w: 1.0, h: 1.75 },
        { kind: 'tv_credenza', x: 11.0, y: 2.45, w: 2.0, h: 1.45 },
        { kind: 'lib_shelf1', x: 13.9, y: 1.65, w: 1.95, h: 2.25 },
        { kind: 'sofa_real', x: 10.4, y: 4.45, w: 3.2, h: 1.55 },
        { kind: 'coffee_table_real', x: 10.9, y: 6.25, w: 2.2, h: 1.15 },

        { kind: 'home_fridge', x: 17.15, y: 1.85, w: 1.25, h: 2.1 },
        { kind: 'kitchen_counter', x: 18.55, y: 2.15, w: 3.25, h: 1.8 },
        { kind: 'dining_set_food', x: 18.85, y: 5.55, w: 2.2, h: 1.85 }
      ],
      decor: [
        { type: 'window_curtain', x: 2.6, y: 1.05 },
        { type: 'world_map', x: 4.95, y: 1.2 },
        { type: 'framed_painting', x: 9.55, y: 1.25 },
        { type: 'tv_wall_screen', x: 11.18, y: 1.12 },
        { type: 'calendar', x: 22.0, y: 1.25 },
        { type: 'kenney_clothesline', x: 2.0, y: 11.3 },
        { type: 'cainos_jar', x: 9.8, y: 11.0 },
        { type: 'cainos_bush', x: 5.2, y: 14.1 },
        { type: 'cainos_bush', x: 20.5, y: 11.4 }
      ],
      portals: [
        { x: 11, y: 16, targetMap: 'ntmk_alley', targetX: 38, targetY: 4, dir: 'down', label: 'Ra con kiệt' },
        { x: 12, y: 16, targetMap: 'ntmk_alley', targetX: 39, targetY: 4, dir: 'down', label: 'Ra con kiệt' }
      ],
      npcs: [],
      interactables: [
        { id: 'study_desk', name: 'Bàn Học Lớp 9', x: 5, y: 3, sprite: 'sparkle', dialogueId: 'home_desk' },
        { id: 'bed', name: 'Giường Ngủ Ấm Áp', x: 2, y: 4, sprite: 'none', dialogueId: 'home_bed' },
        { id: 'mom_note', name: 'Tờ Giấy Nhắn Của Mẹ & Khay Trà Bánh', x: 11, y: 6, sprite: 'note', dialogueId: 'home_mom_note' },
        { id: 'fridge', name: 'Bàn Ăn Sáng & Gian Bếp Gia Đình', x: 19, y: 6, sprite: 'sparkle', dialogueId: 'home_fridge' },
        { id: 'bicycle', name: 'Chiếc Xe Đạp Mini', x: 18, y: 13, sprite: 'none', dialogueId: 'home_bike' }
      ]
    },

    // ===== 2. ĐẠI BẢN ĐỒ PHỐ HẢI CHÂU (NGUYỄN THỊ MINH KHAI – QUANG TRUNG – CỔNG TRƯỜNG 134 QUANG TRUNG) =====
    ntmk_alley: {
      id: 'ntmk_alley',
      name: 'Quận Hải Châu: Đ. Nguyễn Thị Minh Khai – Đ. Quang Trung',
      subtitle: 'Khu phố sống động, Nhà hàng xóm & Cổng Trường THCS Nguyễn Huệ',
      ambient: 'rgba(255, 212, 148, 0.05)',
      petals: true,
      isIndoor: false,
      layout: buildDaNangNeighborhoodGrid(),
      buildings: [
        // Khu kiệt NTMK: Nhà Bạn + Nhà Bạn Thân Hùng (có cửa vào!)
        { type: 'player_house', x: 35, y: 1, w: 8, h: 2, label: '16.0747, 108.2179 • NHÀ BẠN' },
        { type: 'enterable_house_blue', x: 43, y: 1, w: 7, h: 2, doorCol: 45, label: 'NHÀ BẠN HÙNG • 45 KIỆT NTMK' },

        // Khu phố Tây Hải Châu & Hẻm 136 Quang Trung (xung quanh trường Nguyễn Huệ)
        { type: 'shop_miquang', x: 3, y: 1, w: 7, h: 3, label: 'MÌ QUẢNG DÌ NĂM' },
        { type: 'shophouse_blue', x: 14, y: 1, w: 8, h: 3, label: '' },
        { type: 'villa_garden', x: 25, y: 1, w: 8, h: 3, label: '' },
        { type: 'villa_garden', x: 3, y: 9, w: 6, h: 3, label: '' },
        { type: 'shophouse_blue', x: 3, y: 18, w: 7, h: 3, label: '' },
        { type: 'cafe_corner', x: 14, y: 9, w: 9, h: 3, label: 'TIỆM CÀ PHÊ YÊN' },
        { type: 'shophouse_cream', x: 26, y: 9, w: 7, h: 3, label: '' },

        // Cổng & Khối nhà trước Trường THCS Nguyễn Huệ (134 Quang Trung) — đi qua cổng vòm chuyển cảnh vào school_campus!
        { type: 'school_gate_building', x: 15, y: 18, w: 10, h: 3, doorCol: 19, label: 'THCS NGUYỄN HUỆ • 134 QUANG TRUNG' },
        { type: 'shophouse_cream', x: 26, y: 19, w: 4, h: 2, label: 'BẢO VỆ' },

        // Dãy phố Nguyễn Thị Minh Khai (gồm Nhà Bác Bảy có cửa vào!)
        { type: 'enterable_house_ochre', x: 35, y: 8, w: 7, h: 3, doorCol: 37, label: 'NHÀ BÁC BẢY • 82 NTMK' },
        { type: 'shophouse_blue', x: 44, y: 8, w: 6, h: 3, label: '' },
        { type: 'shop_miquang', x: 59, y: 1, w: 8, h: 3, label: 'XÔI GÀ BÀ HOA • 37A NTMK' },
        { type: 'shophouse_blue', x: 68, y: 1, w: 7, h: 3, label: 'MÌ CAY SEOUL • 40 NTMK' },
        { type: 'shop_miquang', x: 59, y: 7, w: 8, h: 3, label: 'BÚN ĐẬU CÔ NHỎ • 74A NTMK' },
        { type: 'shop_taphoa', x: 68, y: 7, w: 7, h: 3, label: 'TẠP HÓA CÔ BA' },

        { type: 'cafe_corner', x: 38, y: 12, w: 11, h: 2, label: 'CỬA NGÕ CAFÉ • 102 NTMK' },
        { type: 'cafe_corner', x: 59, y: 13, w: 11, h: 3, label: 'XIU CAFÉ • 128 NTMK' },
        { type: 'villa_garden', x: 70, y: 13, w: 5, h: 3, label: '' },

        { type: 'shophouse_blue', x: 40, y: 16, w: 9, h: 3, label: '' },
        { type: 'shop_taphoa', x: 35, y: 20, w: 6, h: 2, label: 'PHOTO 132 Q.TRUNG' },
        { type: 'cafe_corner', x: 41, y: 20, w: 9, h: 2, label: 'AN CAFÉ MUỐI • 47 QUANG TRUNG' },
        { type: 'shophouse_blue', x: 59, y: 19, w: 13, h: 3, label: 'TRUNG NGUYÊN LEGEND • 138 NTMK' },

        // Khu Nam đường Quang Trung (gồm Nhà Lớp Trưởng Khánh có cửa vào!)
        { type: 'shop_miquang', x: 4, y: 33, w: 10, h: 3, label: 'ĂN VẶT & TRÀ SỮA CỔNG TRƯỜNG' },
        { type: 'shop_taphoa', x: 17, y: 33, w: 11, h: 3, label: 'NHÀ SÁCH & VPP QUANG TRUNG' },
        { type: 'villa_garden', x: 4, y: 39, w: 6, h: 3, label: '' },
        { type: 'enterable_house_blue', x: 17, y: 39, w: 7, h: 3, doorCol: 19, label: 'NHÀ LỚP TRƯỞNG KHÁNH' },

        { type: 'cafe_corner', x: 62, y: 33, w: 10, h: 3, label: 'ANGEL COFFEE • 87 QUANG TRUNG' },
        { type: 'villa_garden', x: 67, y: 39, w: 7, h: 3, label: '' }
      ],
      decor: [
        { type: 'street_sprite', asset: 'shutter_balcony', x: 40.0, y: 1.45, w: 2.45, h: 1.55 },
        { type: 'street_sprite', asset: 'shutter_balcony', x: 39.1, y: 8.85, w: 2.45, h: 1.55 },
        { type: 'street_sprite', asset: 'flowering_vine', x: 35.1, y: 0.85, w: 2.4, h: 2.4 },
        { type: 'street_sprite', asset: 'flowering_vine', x: 46.8, y: 8.9, w: 2.4, h: 2.4 },
        { type: 'street_sprite', asset: 'flowering_vine', x: 25.9, y: 18.95, w: 2.4, h: 2.4 },
        { type: 'street_sprite', asset: 'noodle_counter', x: 5.4, y: 2.65, w: 2.45, h: 1.85 },
        { type: 'street_sprite', asset: 'noodle_counter', x: 60.5, y: 2.65, w: 2.45, h: 1.85 },
        { type: 'school_gate_arch', x: 16.5, y: 23, w: 7 },
        { type: 'cainos_jar', x: 59, y: 16 },
        { type: 'cainos_bush', x: 38, y: 14 },
        { type: 'cainos_bush', x: 69, y: 16 },

        { type: 'kenney_manhole', x: 18, y: 26 },
        { type: 'kenney_manhole', x: 41, y: 30 },
        { type: 'kenney_manhole', x: 52, y: 12 },
        { type: 'kenney_manhole', x: 56, y: 35 },

        { type: 'kenney_crates', x: 64.8, y: 4.1 },
        { type: 'kenney_crates', x: 68.4, y: 10.1 },
        { type: 'kenney_crates', x: 3.4, y: 4.2 },
        { type: 'kenney_boxes', x: 73.4, y: 10.1 },
        { type: 'kenney_boxes', x: 39.6, y: 22.1 },
        { type: 'kenney_vending', x: 24.8, y: 36.1 },

        { type: 'kenney_bench', x: 34.5, y: 35.4 },
        { type: 'kenney_bench', x: 43.5, y: 38.2 },
        { type: 'kenney_bench', x: 45.5, y: 14.1 },
        { type: 'kenney_bench', x: 65.5, y: 16.1 },
        { type: 'kenney_bench', x: 5.0, y: 15.6 },

        { type: 'kenney_bus_stop', x: 29.5, y: 31.1 },
        { type: 'kenney_recycle', x: 23.8, y: 24.1 },
        { type: 'kenney_recycle', x: 61.5, y: 23.2 },
        { type: 'kenney_recycle', x: 36.0, y: 32.2 },
        { type: 'kenney_trash', x: 49.2, y: 13.2 },
        { type: 'kenney_trash', x: 15.0, y: 36.0 },
        { type: 'kenney_hydrant', x: 45.2, y: 24.1 },
        { type: 'kenney_hydrant', x: 57.2, y: 17.2 },

        { type: 'kenney_streetlamp', x: 8, y: 24 },
        { type: 'kenney_streetlamp', x: 35, y: 24 },
        { type: 'kenney_streetlamp', x: 67, y: 24 },
        { type: 'kenney_streetlamp', x: 15, y: 31.2 },
        { type: 'kenney_streetlamp', x: 41, y: 31.2 },
        { type: 'kenney_streetlamp', x: 60, y: 31.2 },
        { type: 'kenney_streetlamp', x: 50, y: 15 },
        { type: 'kenney_streetlamp', x: 58, y: 9 },

        { type: 'kenney_clothesline', x: 43.5, y: 2.9 },
        { type: 'kenney_clothesline', x: 26.5, y: 4.2 },

        { type: 'parked_car_25d', x: 69.2, y: 22.6, variant: 'white' },
        { type: 'parked_car_25d', x: 4.2, y: 22.2, variant: 'blue' },

        { type: 'traffic_light', x: 50, y: 25 },
        { type: 'traffic_light', x: 57, y: 31 },
        { type: 'street_sign_dn', x: 47, y: 32, road: 'Đ. QUANG TRUNG', sub: 'QUẬN HẢI CHÂU' },
        { type: 'street_sign_dn', x: 59, y: 24, road: 'Đ. NGUYỄN THỊ MINH KHAI', sub: 'P. THẠCH THANG' },
        { type: 'street_sign_dn', x: 24, y: 24, road: '134 QUANG TRUNG', sub: 'CỔNG THCS NGUYỄN HUỆ' },
        { type: 'street_sign_dn', x: 59, y: 32, road: 'HƯỚNG SÔNG HÀN →', sub: 'Đ. QUANG TRUNG' },

        { type: 'bougainvillea_arch', x: 48.8, y: 3.0, h: 3.6 },
        { type: 'wire_span', x1: 40, y1: 3, x2: 49, y2: 3 },

        { type: 'motorbike_parked', x: 35, y: 4, color: '#d62828' },
        { type: 'motorbike_parked', x: 47.5, y: 3.3, color: '#2a9d8f' },
        { type: 'motorbike_parked', x: 63.5, y: 4.1, color: '#264653' },
        { type: 'motorbike_parked', x: 44, y: 14.1, color: '#e9c46a' },
        { type: 'motorbike_parked', x: 36, y: 22.2, color: '#d62828' },
        { type: 'motorbike_parked', x: 11.5, y: 36.3, color: '#2a9d8f' },
        { type: 'motorbike_parked', x: 22.5, y: 36.3, color: '#e9c46a' },
        { type: 'motorbike_parked', x: 70.0, y: 36.3, color: '#d62828' },
        { type: 'motorbike_parked', x: 16.5, y: 13.2, color: '#264653' },

        { type: 'street_cart', x: 58, y: 11, variant: 'orange' },
        { type: 'street_cart', x: 13.0, y: 36.0, variant: 'green' },
        { type: 'street_cart', x: 40.2, y: 22.1, variant: 'orange' }
      ],
      trafficLanes: [
        { axis: 'x', dir: 1, laneTile: 29, stopTile: 50 },
        { axis: 'x', dir: -1, laneTile: 27, stopTile: 58 },
        { axis: 'y', dir: 1, laneTile: 53, stopTile: 24 },
        { axis: 'y', dir: -1, laneTile: 55, stopTile: 32 },
        { axis: 'x', dir: -1, laneTile: 26, stopTile: 58 }
      ],
      portals: [
        // 1. Vào Nhà Nhân Vật
        { x: 38, y: 2, targetMap: 'home', targetX: 11, targetY: 14, dir: 'up', label: 'Vào Nhà Bạn' },
        { x: 39, y: 2, targetMap: 'home', targetX: 12, targetY: 14, dir: 'up', label: 'Vào Nhà Bạn' },
        // 2. Vào Nhà Bạn Thân Hùng (45 Kiệt NTMK)
        { x: 45, y: 2, targetMap: 'house_hung', targetX: 9, targetY: 12, dir: 'up', label: 'Vào Nhà Bạn Hùng' },
        { x: 46, y: 2, targetMap: 'house_hung', targetX: 10, targetY: 12, dir: 'up', label: 'Vào Nhà Bạn Hùng' },
        // 3. Vào Nhà Bác Bảy Tổ Trưởng (82 NTMK)
        { x: 37, y: 10, targetMap: 'house_bacbay', targetX: 9, targetY: 12, dir: 'up', label: 'Vào Nhà Bác Bảy' },
        { x: 38, y: 10, targetMap: 'house_bacbay', targetX: 10, targetY: 12, dir: 'up', label: 'Vào Nhà Bác Bảy' },
        // 4. Vào Nhà Lớp Trưởng Khánh (Nam Quang Trung)
        { x: 19, y: 41, targetMap: 'house_khanh', targetX: 9, targetY: 12, dir: 'up', label: 'Vào Nhà Khánh' },
        { x: 20, y: 41, targetMap: 'house_khanh', targetX: 10, targetY: 12, dir: 'up', label: 'Vào Nhà Khánh' },
        // 5. CHUYỂN CẢNH QUA CỔNG CHÍNH VÀO ĐẠI KHUÔN VIÊN TRƯỜNG THCS NGUYỄN HUỆ (134 QUANG TRUNG)!
        { x: 19, y: 20, targetMap: 'school_campus', targetX: 26, targetY: 38, dir: 'up', label: 'Vào Trường THCS Nguyễn Huệ' },
        { x: 20, y: 20, targetMap: 'school_campus', targetX: 27, targetY: 38, dir: 'up', label: 'Vào Trường THCS Nguyễn Huệ' },
        { x: 19, y: 21, targetMap: 'school_campus', targetX: 26, targetY: 38, dir: 'up', label: 'Vào Trường THCS Nguyễn Huệ' },
        { x: 20, y: 21, targetMap: 'school_campus', targetX: 27, targetY: 38, dir: 'up', label: 'Vào Trường THCS Nguyễn Huệ' }
      ],
      npcs: [
        {
          id: 'hung_friend', name: 'Hùng (Bạn thân lớp 9/1)', charIdx: 2, x: 45, y: 4, dir: 'left', role: 'student', dialogueId: 'npc_hung',
          barks: ['Ê, đi học thôi kẻo trễ!', 'Nhà tớ ngay căn 45 kế bên nhà cậu đó, rảnh ghé chơi với mẹ Mai nha!', 'Qua đường Quang Trung nhớ coi chừng xe tông đó!']
        },
        {
          id: 'dinam_miquang', name: 'Dì Năm (Mì Quảng Phú Chiêm)', charIdx: 1, x: 6, y: 5, dir: 'down', role: 'vendor', dialogueId: 'npc_dinam_miquang',
          barks: ['Mì Quảng gà trứng bánh tráng mè nóng hổi đây!', 'Ăn sáng no bụng lấy sức ôn thi lớp 10 nha tụi con!']
        },
        {
          id: 'chinhi_cafeyen', name: 'Chị Nhi (Tiệm Cà Phê Yên)', charIdx: 1, x: 17, y: 13, dir: 'down', role: 'vendor', dialogueId: 'npc_cafeyen',
          barks: ['Cà Phê Yên bên hông trường Nguyễn Huệ mát rượi đây!']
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
          id: 'gate_guard_outer', name: 'Chú Lực (Trật tự Cổng trường 134 Quang Trung)', charIdx: 3, x: 22, y: 22, dir: 'down', role: 'guard', dialogueId: 'npc_bactu',
          barks: ['Các cháu học sinh đi thẳng qua cổng vào Đại sân trường nhé!', 'Phụ huynh dừng xe gọn sát lề đường Quang Trung giùm nha!']
        },
        {
          id: 'walker_student_1', name: 'Nam (Học sinh lớp 9/2)', charIdx: 0, x: 51, y: 8, dir: 'down', role: 'student', dialogueId: 'npc_student_street',
          patrol: [{ x: 51, y: 8 }, { x: 51, y: 25 }, { x: 20, y: 25 }, { x: 51, y: 25 }], speed: 52,
          barks: ['Đi bộ từ Nguyễn Thị Minh Khai qua cổng 134 Quang Trung gần xịt!', 'Qua đường nhớ ngó xe không thôi bị tông té đó!']
        },
        {
          id: 'walker_student_2', name: 'Linh (Học sinh lớp 8/1)', charIdx: 1, x: 42, y: 25, dir: 'left', role: 'student', dialogueId: 'npc_student_street',
          patrol: [{ x: 42, y: 25 }, { x: 11, y: 25 }, { x: 11, y: 15 }, { x: 11, y: 25 }], speed: 48,
          barks: ['Cổng trường THCS Nguyễn Huệ đông vui quá!', 'Chiều tan học ghé Nhà bạn Khánh học nhóm nha!']
        },
        {
          id: 'walker_citizen_1', name: 'Bác Bảy (Tổ trưởng dân phố)', charIdx: 3, x: 57, y: 5, dir: 'down', role: 'citizen', dialogueId: 'npc_bacbay',
          patrol: [{ x: 57, y: 5 }, { x: 57, y: 23 }, { x: 72, y: 23 }, { x: 57, y: 23 }], speed: 42,
          barks: ['Nhà bác ở số 82 Nguyễn Thị Minh Khai, rảnh ghé uống nước chè với Bà Bảy nhé!', 'Qua ngã tư Quang Trung nhớ đi đúng vạch trắng nghen các cháu!']
        },
        {
          id: 'walker_citizen_2', name: 'Cô Lan (Phụ huynh đưa con đi học)', charIdx: 1, x: 10, y: 31, dir: 'right', role: 'citizen', dialogueId: 'npc_colan',
          patrol: [{ x: 8, y: 31 }, { x: 46, y: 31 }], speed: 45,
          barks: ['Trường Nguyễn Huệ rộng rãi, có cả sân bóng rổ với nhà vòm lớn luôn đó!']
        },
        {
          id: 'student_milktea', name: 'Thảo Nhi (Học sinh lớp 9/3)', charIdx: 1, x: 8, y: 37, dir: 'up', role: 'student', dialogueId: 'npc_student_street',
          barks: ['Trà sữa trân châu với bánh tráng kẹp cổng trường ngon bá cháy!', 'Nhà lớp trưởng Khánh ngay sát bên Nhà sách Quang Trung kìa!']
        },
        {
          id: 'park_elder', name: 'Bác Sáu (Dạo mát Hoa Viên Quang Trung)', charIdx: 3, x: 38, y: 36, dir: 'right', role: 'citizen', dialogueId: 'npc_bacbay',
          patrol: [{ x: 34, y: 36 }, { x: 40, y: 36 }, { x: 40, y: 38 }, { x: 47, y: 38 }, { x: 40, y: 38 }, { x: 34, y: 36 }], speed: 36,
          barks: ['Hoa Viên Quang Trung có hồ hoa súng mát rượi cả góc phố!']
        }
      ],
      interactables: [
        { id: 'house_plate', name: 'Cổng Nhà Bạn (16.074739, 108.217947)', x: 37, y: 3, sprite: 'none', dialogueId: 'alley_house_plate' },
        { id: 'alley_board', name: 'Bảng Tin Kiệt Nguyễn Thị Minh Khai', x: 42, y: 6, sprite: 'sparkle', dialogueId: 'alley_board' },
        { id: 'sign_school_gate', name: 'Cổng Trường THCS Nguyễn Huệ (134 Quang Trung)', x: 24, y: 24, sprite: 'sparkle', dialogueId: 'sign_school_gate' },
        { id: 'sign_intersection', name: 'Biển Tên Đường Quang Trung – Nguyễn Thị Minh Khai', x: 47, y: 32, sprite: 'none', dialogueId: 'sign_intersection' },
        { id: 'sign_songhan', name: 'Biển Đường Quang Trung → Bờ Sông Hàn', x: 59, y: 32, sprite: 'sparkle', dialogueId: 'sign_to_songhan' }
      ]
    },

    // ===== 3. NHÀ BẠN THÂN HÙNG (45 KIỆT NTMK — NỘI THẤT GẠCH MEN XANH MÁT, GÓC PC & TRUYỆN TRANH, SOFA ĐỎ!) =====
    house_hung: {
      id: 'house_hung',
      name: 'Nhà Bạn Hùng — 45 Kiệt Nguyễn Thị Minh Khai',
      subtitle: 'Hàng xóm thân thiết sát vách nhà bạn',
      ambient: 'rgba(200, 240, 255, 0.04)',
      petals: false,
      isIndoor: true,
      floorStyle: 'aqua_tile',
      layout: [
        'wwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwww',
        'wbbufkkffwffuuuccccw',
        'wbbffffffwfffffffffw',
        'wffffffffwffuuuffffw',
        'wuuuuffffdfffttffffw',
        'wffffffffdfffffffffw',
        'wffffffffwfffffttffw',
        'wffffffffwfffffffffw',
        'wffffffffwfffffffffw',
        'wffffffffffffffffffw',
        'wffffffffffffffffffw',
        'wwwwwwwwwddwwwwwwwww',
        'wwwwwwwwwddwwwwwwwww'
      ],
      rugs: [
        { type: 'blue_bed', x: 3.5, y: 5.5, w: 3.2, h: 3.2 },
        { type: 'red_gold', x: 11.2, y: 4.8, w: 4.2, h: 3.0 }
      ],
      furniture: [
        // Phòng cậu bạn Hùng mê máy tính & truyện tranh
        { kind: 'bed_lavender', x: 1.1, y: 2.4, w: 2.0, h: 2.8 },
        { kind: 'nightstand_lamp', x: 3.2, y: 2.55, w: 0.95, h: 1.4 },
        { kind: 'pc_gaming_desk', x: 4.8, y: 2.2, w: 2.2, h: 1.85 },
        { kind: 'lib_shelf2', x: 1.1, y: 4.8, w: 1.95, h: 2.2 },
        { kind: 'lib_shelf3', x: 3.1, y: 4.8, w: 1.95, h: 2.2 },
        // Phòng khách & bếp ấm cúng của Cô Mai (Mẹ Hùng) với Sofa nệm đỏ đô khác biệt hoàn toàn!
        { kind: 'tv_credenza', x: 12.0, y: 2.45, w: 2.0, h: 1.45 },
        { kind: 'home_fridge', x: 15.0, y: 1.85, w: 1.2, h: 2.1 },
        { kind: 'kitchen_counter', x: 16.3, y: 2.15, w: 2.6, h: 1.8 },
        { kind: 'sofa_red', x: 11.8, y: 4.4, w: 2.6, h: 1.65 },
        { kind: 'coffee_table_real', x: 12.1, y: 6.2, w: 2.0, h: 1.15 },
        { kind: 'dining_set_food', x: 14.8, y: 7.5, w: 2.2, h: 1.8 }
      ],
      decor: [
        { type: 'window_curtain', x: 2.5, y: 1.05 },
        { type: 'world_map', x: 6.9, y: 1.15 },
        { type: 'tv_wall_screen', x: 12.15, y: 1.12 },
        { type: 'calendar', x: 10.6, y: 1.2 }
      ],
      portals: [
        { x: 9, y: 13, targetMap: 'ntmk_alley', targetX: 45, targetY: 3, dir: 'down', label: 'Ra kiệt NTMK' },
        { x: 10, y: 13, targetMap: 'ntmk_alley', targetX: 46, targetY: 3, dir: 'down', label: 'Ra kiệt NTMK' }
      ],
      npcs: [
        {
          id: 'co_mai_hung', name: 'Cô Mai (Mẹ của Hùng)', charIdx: 1, x: 15, y: 5, dir: 'down', role: 'citizen', dialogueId: 'npc_comai_hung',
          barks: ['Con cứ coi nhà cô như nhà mình nghen!', 'Chiều nhớ qua học nhóm với thằng Hùng nha con!']
        }
      ],
      interactables: [
        { id: 'hung_pc', name: 'Bàn Máy Tính & Kệ Truyện Tranh Của Hùng', x: 5, y: 4, sprite: 'sparkle', dialogueId: 'hung_pc_desk' }
      ]
    },

    // ===== 4. NHÀ BÁC BẢY TỔ TRƯỞNG (82 NTMK — NHÀ GỖ TRUYỀN THỐNG ĐÀ NẴNG, BỘ TRƯỜNG KỶ ĐỎ, TỦ KỶ VẬT CỔ!) =====
    house_bacbay: {
      id: 'house_bacbay',
      name: 'Nhà Bác Bảy Tổ Trưởng — 82 Nguyễn Thị Minh Khai',
      subtitle: 'Nếp nhà gỗ ấm cúng lâu đời giữa lòng Hải Châu',
      ambient: 'rgba(255, 210, 145, 0.07)',
      petals: false,
      isIndoor: true,
      floorStyle: 'herringbone',
      layout: [
        'wwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwww',
        'wccccffuuuuuuffgbbbw',
        'wfffffffffffffffbbbw',
        'wffffffguuuugffffffw',
        'wffffffufttfuffffffw',
        'wffffffffffffffffffw',
        'wffttfffffffffffuuuw',
        'wfffffffffffffffuuuw',
        'wffffffffffffffffffw',
        'wffffffffffffffffffw',
        'wffffffffffffffffffw',
        'wwwwwwwwwddwwwwwwwww',
        'wwwwwwwwwddwwwwwwwww'
      ],
      rugs: [
        { type: 'red_gold', x: 6.4, y: 4.8, w: 7.2, h: 3.4 },
        { type: 'green_school', x: 2.2, y: 7.5, w: 3.4, h: 2.4 }
      ],
      furniture: [
        // Gian bếp trà bên trái
        { kind: 'kitchen_counter', x: 1.1, y: 2.15, w: 3.1, h: 1.8 },
        { kind: 'home_fridge', x: 4.3, y: 1.85, w: 1.2, h: 2.1 },
        { kind: 'dining_set_food', x: 2.8, y: 7.7, w: 2.2, h: 1.8 },
        // Gian chính giữa: 3 Tủ kỷ vật gỗ cổ + Bộ Trường Kỷ Đỏ tiếp khách đối xứng trang nghiêm!
        { kind: 'lib_shelf1', x: 7.0, y: 1.65, w: 2.0, h: 2.25 },
        { kind: 'lib_shelf3', x: 9.0, y: 1.65, w: 2.0, h: 2.25 },
        { kind: 'lib_shelf2', x: 11.0, y: 1.65, w: 2.0, h: 2.25 },
        { kind: 'plant_pot', x: 6.8, y: 4.1, w: 0.95, h: 1.65 },
        { kind: 'plant_pot', x: 12.25, y: 4.1, w: 0.95, h: 1.65 },
        { kind: 'sofa_red', x: 8.5, y: 4.35, w: 3.0, h: 1.65 },
        { kind: 'red_armchair', x: 7.0, y: 5.7, w: 1.15, h: 1.7 },
        { kind: 'red_armchair', x: 11.85, y: 5.7, w: 1.15, h: 1.7 },
        { kind: 'coffee_table_real', x: 8.9, y: 6.1, w: 2.2, h: 1.15 },
        // Buồng ngủ ông bà bên phải (giường nệm trắng tinh khôi + tủ gỗ xưa)
        { kind: 'plant_pot', x: 15.0, y: 2.15, w: 0.95, h: 1.7 },
        { kind: 'bed_classic_white', x: 16.3, y: 2.4, w: 2.3, h: 2.9 },
        { kind: 'wardrobe_wood', x: 16.4, y: 7.3, w: 2.0, h: 2.5 }
      ],
      decor: [
        { type: 'framed_painting', x: 5.6, y: 1.2 },
        { type: 'calendar', x: 13.5, y: 1.2 },
        { type: 'window_curtain', x: 16.2, y: 1.05 }
      ],
      portals: [
        { x: 9, y: 13, targetMap: 'ntmk_alley', targetX: 37, targetY: 11, dir: 'down', label: 'Ra đường NTMK' },
        { x: 10, y: 13, targetMap: 'ntmk_alley', targetX: 38, targetY: 11, dir: 'down', label: 'Ra đường NTMK' }
      ],
      npcs: [
        {
          id: 'ba_bay', name: 'Bà Bảy (Vợ Bác Bảy Tổ Trưởng)', charIdx: 1, x: 10, y: 8, dir: 'down', role: 'citizen', dialogueId: 'npc_babay',
          barks: ['Uống chén nước chè xanh Quảng Nam cho mát ruột đi con!', 'Tụi nhỏ xóm mình đứa nào cũng lễ phép dễ thương!']
        }
      ],
      interactables: [
        { id: 'bacbay_history', name: 'Tủ Ảnh Xưa & Bằng Khen Gia Đình Văn Hóa', x: 10, y: 4, sprite: 'sparkle', dialogueId: 'bacbay_altar_shelf' }
      ]
    },

    // ===== 5. NHÀ LỚP TRƯỞNG KHÁNH (NAM QUANG TRUNG — KHÔNG GIAN HỌC THUẬT NGĂN NẮP, PHÒNG HỌC ĐÔI & ĐỊA CẦU!) =====
    house_khanh: {
      id: 'house_khanh',
      name: 'Nhà Lớp Trưởng Khánh — Khu Phố Nam Quang Trung',
      subtitle: 'Gia đình kỹ sư cầu đường hiếu học & ngăn nắp',
      ambient: 'rgba(255, 245, 215, 0.04)',
      petals: false,
      isIndoor: true,
      floorStyle: 'wood_classroom',
      layout: [
        'wwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwww',
        'wuuuffffffwvvffccccw',
        'wfffffffffwffffffffw',
        'wffkkffkkfwffuuuuffw',
        'wfffffffffdfffttfffw',
        'wbbfffffffdffffffffw',
        'wbbfffffffwfffttfffw',
        'wfffffffffwffffffffw',
        'wffffffffffffffffffw',
        'wffffffffffffffffffw',
        'wffffffffffffffffffw',
        'wwwwwwwwwddwwwwwwwww',
        'wwwwwwwwwddwwwwwwwww'
      ],
      rugs: [
        { type: 'green_school', x: 2.0, y: 4.8, w: 6.8, h: 2.4 },
        { type: 'blue_bed', x: 11.4, y: 4.6, w: 4.2, h: 3.2 }
      ],
      furniture: [
        // Góc học tập kiểu mẫu bên trái của Lớp trưởng Khánh (có bảng xanh, quả địa cầu, 2 bàn học đôi)
        { kind: 'lib_shelf1', x: 1.1, y: 1.65, w: 1.95, h: 2.25 },
        { kind: 'chalkboard_wall', x: 3.5, y: 1.1, w: 4.8, h: 1.65 },
        { kind: 'globe', x: 8.6, y: 2.15, w: 0.9, h: 1.4 },
        { kind: 'desk_student_home', x: 2.0, y: 4.5, w: 2.0, h: 1.5 },
        { kind: 'desk_student_home', x: 6.0, y: 4.5, w: 2.0, h: 1.5 },
        { kind: 'bed_cozy', x: 1.1, y: 6.6, w: 2.0, h: 2.8 },
        // Phòng khách & Bếp hiện đại bên phải (Chú Hoàng bố Khánh)
        { kind: 'tv_credenza', x: 11.0, y: 2.45, w: 2.0, h: 1.45 },
        { kind: 'home_fridge', x: 14.8, y: 1.85, w: 1.2, h: 2.1 },
        { kind: 'kitchen_counter', x: 16.1, y: 2.15, w: 2.8, h: 1.8 },
        { kind: 'sofa_real', x: 11.9, y: 4.4, w: 3.2, h: 1.55 },
        { kind: 'coffee_table_real', x: 12.4, y: 6.1, w: 2.2, h: 1.15 },
        { kind: 'dining_set_food', x: 12.4, y: 7.7, w: 2.2, h: 1.8 }
      ],
      decor: [
        { type: 'world_map', x: 8.3, y: 1.1 },
        { type: 'tv_wall_screen', x: 11.15, y: 1.12 },
        { type: 'window_curtain', x: 13.3, y: 1.05 }
      ],
      portals: [
        { x: 9, y: 13, targetMap: 'ntmk_alley', targetX: 19, targetY: 42, dir: 'down', label: 'Ra phố Quang Trung' },
        { x: 10, y: 13, targetMap: 'ntmk_alley', targetX: 20, targetY: 42, dir: 'down', label: 'Ra phố Quang Trung' }
      ],
      npcs: [
        {
          id: 'chu_hoang_khanh', name: 'Chú Hoàng (Bố của Khánh — Kỹ sư cầu đường)', charIdx: 3, x: 15, y: 7, dir: 'left', role: 'citizen', dialogueId: 'npc_chuhoang_khanh',
          barks: ['Lớp 9/1 năm nay nhiều bạn học giỏi quá!', 'Cầu Rồng với Cầu Sông Hàn là niềm tự hào của Đà Nẵng mình đó cháu!']
        }
      ],
      interactables: [
        { id: 'khanh_board', name: 'Bảng Kế Hoạch Ôn Thi Phan Châu Trinh Của Khánh', x: 5, y: 3, sprite: 'sparkle', dialogueId: 'khanh_study_board' }
      ]
    },

    // ===== 6. ĐẠI KHUÔN VIÊN TRƯỜNG THCS NGUYỄN HUỆ (56x42 — DỰNG CHUẨN BỐ CỤC VỆ TINH THỰC TẾ 134 QUANG TRUNG!) =====
    school_campus: {
      id: 'school_campus',
      name: 'Khuôn Viên Trường THCS Nguyễn Huệ (134 Quang Trung)',
      subtitle: 'Dãy học Mái Đỏ • Dãy Thư viện Mái Xanh • Sân Bóng Rổ • Nhà Vòm & Lễ Đài Bác Hồ',
      ambient: 'rgba(255, 224, 165, 0.04)',
      petals: true,
      isIndoor: false,
      layout: buildNguyenHueCampusGrid(),
      buildings: [
        // 1. Dãy Phòng Học Chính Mái Ngói Đỏ phía Tây-Bắc + Cánh trái nối dài (đúng ảnh vệ tinh!)
        { type: 'school_main_campus', x: 5, y: 2, w: 30, h: 5, label: 'DÃY PHÒNG HỌC CHÍNH • KHỐI 8 & KHỐI 9' },
        { type: 'school_west_wing', x: 4, y: 7, w: 5, h: 13, label: 'KHỐI 6 & 7' },

        // 2. Cầu Nối Hành Lang Trên Cao + Dãy Nhà Mái Xanh Dài Phía Đông (Thư Viện & Căng Tin!)
        { type: 'school_skybridge', x: 35, y: 3, w: 8, h: 2, label: 'CẦU NỐI HÀNH LANG' },
        { type: 'school_east_library', x: 43, y: 5, w: 9, h: 8, doorCol: 45, label: 'THƯ VIỆN NGUYỄN HUỆ' },
        { type: 'school_east_wing', x: 43, y: 16, w: 9, h: 18, label: 'DÃY BỘ MÔN & CĂNG TIN' },

        // 3. Mái Vòm Sân Khấu Lớn Phía Bắc (ngay phía sau Lễ đài Tượng Bác Hồ y hệt ảnh vệ tinh!)
        { type: 'school_stage_dome', x: 24, y: 8, w: 9, h: 3, label: 'SÂN KHẤU LỄ HỘI & CHÀO CỜ' },

        // 4. Nhà Đa Năng Thể Chất có 2 dải lấy sáng trên mái (bên trái Sân Bóng Rổ đúng y ảnh vệ tinh!)
        { type: 'school_gym_hall', x: 4, y: 23, w: 5, h: 9, label: 'NHÀ ĐA NĂNG' },

        // 5. Hai cụm Nhà Xe Học Sinh Mái Xanh giữa sân trường
        { type: 'student_bike_shed', x: 22, y: 21, w: 5, h: 2, label: 'NHÀ XE KHỐI 9' },
        { type: 'student_bike_shed', x: 22, y: 26, w: 5, h: 2, label: 'NHÀ XE KHỐI 8' },
        { type: 'student_bike_shed', x: 31, y: 21, w: 5, h: 2, label: 'NHÀ XE KHỐI 7' },
        { type: 'student_bike_shed', x: 31, y: 26, w: 5, h: 2, label: 'NHÀ XE KHỐI 6' },

        // 6. Dãy Nhà Hành Chính - Hiệu Bộ Mái Tôn Xanh phía Nam + Phòng Bảo Vệ Bác Tư
        { type: 'school_admin_south', x: 6, y: 35, w: 16, h: 3, doorCol: 13, label: 'DÃY HIỆU BỘ • PHÒNG HỘI ĐỒNG' },
        { type: 'shophouse_cream', x: 31, y: 35, w: 5, h: 3, label: 'PHÒNG BẢO VỆ' }
      ],
      decor: [
        { type: 'school_inlay', x: 25.5, y: 35.7 },
        { type: 'school_gate_arch', x: 23.5, y: 40, w: 7 },
        { type: 'river_mural', x: 48, y: 11, w: 3.75, h: 1.6875 },
        { type: 'book_marker', x: 33.5, y: 13.5 },
        { type: 'book_marker', x: 40, y: 13.5 },
        { type: 'kenney_bench', x: 47.5, y: 13.8 },
        { type: 'kenney_recycle', x: 22.0, y: 38.0 },
        { type: 'kenney_recycle', x: 38.5, y: 21.5 },
        { type: 'kenney_vending', x: 41.2, y: 16.5 },
        { type: 'street_cart', x: 41.2, y: 24.5, variant: 'orange' },
        // Xe máy thầy cô giáo dựng ngay ngắn bên sân phải phòng bảo vệ (giống ảnh vệ tinh!)
        { type: 'motorbike_parked', x: 37.5, y: 38.1, color: '#d62828' },
        { type: 'motorbike_parked', x: 40.5, y: 38.1, color: '#264653' },
        { type: 'motorbike_parked', x: 43.5, y: 38.1, color: '#2a9d8f' },
        { type: 'motorbike_parked', x: 46.5, y: 38.1, color: '#e9c46a' }
      ],
      portals: [
        // Cổng chính ra lại đường Quang Trung (ntmk_alley)
        { x: 25, y: 40, targetMap: 'ntmk_alley', targetX: 19, targetY: 24, dir: 'down', label: 'Ra đường Quang Trung' },
        { x: 26, y: 40, targetMap: 'ntmk_alley', targetX: 19, targetY: 24, dir: 'down', label: 'Ra đường Quang Trung' },
        { x: 27, y: 40, targetMap: 'ntmk_alley', targetX: 20, targetY: 24, dir: 'down', label: 'Ra đường Quang Trung' },
        { x: 28, y: 40, targetMap: 'ntmk_alley', targetX: 20, targetY: 24, dir: 'down', label: 'Ra đường Quang Trung' },
        // Vào Lớp 9/1 (Dãy Mái Đỏ phía Bắc)
        { x: 12, y: 6, targetMap: 'classroom_9_1', targetX: 9, targetY: 12, dir: 'up', label: 'Vào Lớp 9/1' },
        { x: 13, y: 6, targetMap: 'classroom_9_1', targetX: 10, targetY: 12, dir: 'up', label: 'Vào Lớp 9/1' },
        // Vào Lớp 9/2 (Dãy Mái Đỏ phía Bắc)
        { x: 23, y: 6, targetMap: 'classroom_9_2', targetX: 9, targetY: 12, dir: 'up', label: 'Vào Lớp 9/2' },
        { x: 24, y: 6, targetMap: 'classroom_9_2', targetX: 10, targetY: 12, dir: 'up', label: 'Vào Lớp 9/2' },
        // Vào Thư Viện Trường (Dãy Mái Xanh phía Đông)
        { x: 45, y: 12, targetMap: 'school_library', targetX: 9, targetY: 14, dir: 'up', label: 'Vào Thư Viện' },
        { x: 46, y: 12, targetMap: 'school_library', targetX: 10, targetY: 14, dir: 'up', label: 'Vào Thư Viện' },
        { x: 42, y: 22, targetMap: 'school_canteen', targetX: 9, targetY: 11, dir: 'up', label: 'Vào căng tin cô Tư' },
        { x: 42, y: 23, targetMap: 'school_canteen', targetX: 10, targetY: 11, dir: 'up', label: 'Vào căng tin cô Tư' },
        // Vào Phòng Hội Đồng Giáo Viên (Dãy Hiệu Bộ phía Nam)
        { x: 13, y: 37, targetMap: 'teachers_office', targetX: 9, targetY: 12, dir: 'up', label: 'Vào Phòng Hội Đồng' },
        { x: 14, y: 37, targetMap: 'teachers_office', targetX: 10, targetY: 12, dir: 'up', label: 'Vào Phòng Hội Đồng' }
      ],
      npcs: [
        {
          id: 'bac_tu_guard', name: 'Bác Tư Bảo Vệ (THCS Nguyễn Huệ)', charIdx: 3, x: 30, y: 38, dir: 'left', role: 'guard', dialogueId: 'npc_bactu',
          barks: ['Đi học nhớ đeo khăn quàng đỏ đầy đủ nha các cháu!', 'Lớp 9/1 ở dãy nhà Mái Đỏ phía Bắc, còn Thư Viện ở dãy Mái Xanh bên phải sân nhé!']
        },
        {
          id: 'vy_saodo', name: 'Vy (Đội Sao Đỏ THCS Nguyễn Huệ)', charIdx: 1, x: 25, y: 17, dir: 'down', role: 'student', dialogueId: 'npc_vy_saodo',
          patrol: [{ x: 24, y: 18 }, { x: 24, y: 32 }, { x: 30, y: 32 }, { x: 30, y: 18 }], speed: 46,
          barks: ['Đội Sao Đỏ kiểm tra đồng phục và khăn quàng đỏ đây!', 'Đứng trước Lễ đài Bác Hồ và Cờ Đỏ Sao Vàng thấy tự hào ghê!']
        },
        {
          id: 'duc_rumor', name: 'Đức (Lớp 9/1 — Mê chuyện bí ẩn)', charIdx: 2, x: 43, y: 14, dir: 'up', role: 'student', dialogueId: 'npc_duc_rumor',
          barks: ['Ê... cửa Phòng Thư Viện ngay sau lưng tớ kìa!', 'Nghe đồn tối cắm trại ở dãy Đông này hay có tiếng lật sách của Cô Thủ Thư lắm đó!']
        },
        {
          id: 'mai_study', name: 'Mai (Học sinh giỏi Văn 9/1)', charIdx: 1, x: 19, y: 14, dir: 'right', role: 'student', dialogueId: 'npc_mai_study',
          barks: ['Ngồi dưới bóng phượng sân trường ôn bài Văn thích thật!', 'Mình nhất định phải thi đỗ THPT Phan Châu Trinh!']
        },
        {
          id: 'thay_son_pe', name: 'Thầy Sơn (Giáo viên Thể dục)', charIdx: 3, x: 20, y: 27, dir: 'left', role: 'teacher', dialogueId: 'npc_thay_theduc',
          barks: ['Ném rổ chuẩn lắm các em!', 'Khối 9 khởi động kỹ khớp cổ chân trước khi chạy bền nhé!']
        },
        // Nhiều học sinh đi lại nhộn nhịp khắp khuôn viên trường Nguyễn Huệ!
        {
          id: 'campus_walker_1', name: 'Tuấn Anh (Học sinh lớp 9/4)', charIdx: 0, x: 28, y: 36, dir: 'up', role: 'student', dialogueId: 'npc_student_street',
          patrol: [{ x: 28, y: 36 }, { x: 28, y: 18 }, { x: 12, y: 18 }, { x: 28, y: 18 }], speed: 50,
          barks: ['Sân trường mình rộng ghê, chạy từ cổng lên dãy mái đỏ muốn hụt hơi luôn!', 'Tiết đầu sáng nay là Toán hình học đó!']
        },
        {
          id: 'campus_walker_2', name: 'Minh Châu (Học sinh lớp 8/3)', charIdx: 1, x: 14, y: 8, dir: 'right', role: 'student', dialogueId: 'npc_student_street',
          patrol: [{ x: 11, y: 8 }, { x: 38, y: 8 }, { x: 38, y: 15 }, { x: 38, y: 8 }], speed: 46,
          barks: ['Đi dưới cầu nối hành lang qua dãy Thư viện mát rượi luôn!', 'Mượn cuốn Tuyển tập Văn học ở Thư viện về đọc mới được.']
        },
        {
          id: 'campus_walker_3', name: 'Hoàng Long (Học sinh lớp 7/2)', charIdx: 2, x: 37, y: 28, dir: 'up', role: 'student', dialogueId: 'npc_student_street',
          patrol: [{ x: 37, y: 28 }, { x: 37, y: 16 }, { x: 21, y: 16 }, { x: 37, y: 16 }], speed: 52,
          barks: ['Bánh mì que Cô Tư căng tin chỉ 10 ngàn mà ngon tuyệt!', 'Ra xem mấy anh lớp 9 đấu bóng rổ kìa!']
        },
        {
          id: 'campus_walker_4', name: 'Phương Thảo (Học sinh lớp 9/2)', charIdx: 1, x: 21, y: 34, dir: 'right', role: 'student', dialogueId: 'npc_student_street',
          patrol: [{ x: 10, y: 34 }, { x: 39, y: 34 }], speed: 44,
          barks: ['Sắp tới kỳ thi học sinh giỏi cấp thành phố Đà Nẵng rồi!', 'Các thầy cô trong Phòng Hội Đồng đang họp chuẩn bị đề ôn tập đó.']
        },
        {
          id: 'campus_group_1', name: 'Quốc Huy (Đội tuyển Lý 9/1)', charIdx: 0, x: 36, y: 6, dir: 'down', role: 'student', dialogueId: 'npc_student_street',
          barks: ['Đứng dưới cầu nối hai dãy phòng học gió lồng lộng mát ghê!']
        },
        {
          id: 'campus_group_2', name: ' Khánh Vy (Lớp 8/5)', charIdx: 1, x: 39, y: 26, dir: 'up', role: 'student', dialogueId: 'npc_student_street',
          barks: ['Giờ ra chơi ngồi bàn đá căng tin tám chuyện là vui nhất!']
        }
      ],
      interactables: [
        { id: 'uncle_ho_statue', name: 'Lễ Đài Tượng Bác Hồ Chí Minh & Cột Cờ Tổ Quốc', x: 27, y: 15, sprite: 'sparkle', dialogueId: 'statue_uncle_ho' },
        { id: 'school_board', name: 'Bảng Tin Liên Đội THCS Nguyễn Huệ', x: 21, y: 10, sprite: 'sparkle', dialogueId: 'school_noticeboard' }
      ]
    },

    // ===== 7. PHÒNG HỌC LỚP 9/1 =====
    classroom_9_1: {
      id: 'classroom_9_1',
      name: 'Phòng Học Lớp 9/1 — THCS Nguyễn Huệ',
      subtitle: 'Tầng trệt Dãy Phòng Học Mái Đỏ • 134 Quang Trung',
      ambient: 'rgba(255, 228, 175, 0.04)',
      petals: false,
      isIndoor: true,
      floorStyle: 'school_ceramic',
      layout: [
        'wwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwww',
        'wgffffffffffffffffuw',
        'wffttttffffffffffffw',
        'wffffffffffffffffffw',
        'wfkkffkkffffkkffkkfw',
        'wffffffffffffffffffw',
        'wfkkffkkffffkkffkkfw',
        'wffffffffffffffffffw',
        'wfkkffkkffffkkffkkfw',
        'wffffffffffffffffffw',
        'wffffffffffffffffffw',
        'wwwwwwwwwddwwwwwwwww',
        'wwwwwwwwwddwwwwwwwww'
      ],
      rugs: [
        { type: 'green_school', x: 2.8, y: 3.3, w: 4.2, h: 1.7 }
      ],
      furniture: [
        { kind: 'chalkboard_wall', x: 6.8, y: 1.05, w: 6.4, h: 1.75 },
        { kind: 'study_desk_wide', x: 3.0, y: 3.45, w: 3.8, h: 1.4 },
        { kind: 'globe', x: 15.6, y: 2.2, w: 0.9, h: 1.4 },
        { kind: 'lib_shelf1', x: 16.9, y: 1.65, w: 1.95, h: 2.25 },
        { kind: 'plant_pot', x: 1.15, y: 2.15, w: 1.0, h: 1.7 },
        { kind: 'classroom_desk', x: 2.0, y: 5.5, w: 2.0, h: 1.6 },
        { kind: 'classroom_desk', x: 6.0, y: 5.5, w: 2.0, h: 1.6 },
        { kind: 'classroom_desk', x: 12.0, y: 5.5, w: 2.0, h: 1.6 },
        { kind: 'classroom_desk', x: 16.0, y: 5.5, w: 2.0, h: 1.6 },
        { kind: 'classroom_desk', x: 2.0, y: 7.5, w: 2.0, h: 1.6 },
        { kind: 'classroom_desk', x: 6.0, y: 7.5, w: 2.0, h: 1.6 },
        { kind: 'classroom_desk', x: 12.0, y: 7.5, w: 2.0, h: 1.6 },
        { kind: 'classroom_desk', x: 16.0, y: 7.5, w: 2.0, h: 1.6 },
        { kind: 'classroom_desk', x: 2.0, y: 9.5, w: 2.0, h: 1.6 },
        { kind: 'classroom_desk', x: 6.0, y: 9.5, w: 2.0, h: 1.6 },
        { kind: 'classroom_desk', x: 12.0, y: 9.5, w: 2.0, h: 1.6 },
        { kind: 'classroom_desk', x: 16.0, y: 9.5, w: 2.0, h: 1.6 }
      ],
      decor: [
        { type: 'classroom_wall', x: 0, y: 0 },
        { type: 'class_noticeboard', x: 13.7, y: 1.18 }
      ],
      portals: [
        { x: 9, y: 13, targetMap: 'school_campus', targetX: 12, targetY: 7, dir: 'down', label: 'Ra sân trường' },
        { x: 10, y: 13, targetMap: 'school_campus', targetX: 13, targetY: 7, dir: 'down', label: 'Ra sân trường' }
      ],
      npcs: [
        {
          id: 'teacher_ha', name: 'Cô Hà (Giáo viên Chủ nhiệm 9/1)', charIdx: 1, x: 10, y: 4, dir: 'down', role: 'teacher', dialogueId: 'npc_coha',
          barks: ['Năm nay cuối cấp rồi, cả lớp cố gắng ôn thi vào lớp 10 nhé!']
        },
        {
          id: 'linh_91', name: 'Linh', charIdx: 1, x: 3, y: 9, dir: 'right', role: 'student', dialogueId: 'class_recess',
          barks: ['Ra sân nhảy dây không? Tụi mình còn một lượt nữa!']
        },
        {
          id: 'phuc_91', name: 'Phúc', charIdx: 2, x: 16, y: 7, dir: 'left', role: 'student', dialogueId: 'class_recess',
          barks: ['Từ cửa lớp nhìn xuống thấy phượng nở đỏ cả sân.']
        },
        {
          id: 'classmate_khanh', name: 'Khánh (Lớp trưởng 9/1)', charIdx: 0, x: 6, y: 7, dir: 'up', role: 'student', dialogueId: 'npc_khanh',
          barks: ['Mình đang giải thử đề Toán tuyển sinh lớp 10 Đà Nẵng năm ngoái.']
        }
      ],
      interactables: [
        { id: 'class_board', name: 'Bảng Phấn Lớp 9/1 & Ảnh Bác Hồ', x: 10, y: 3, sprite: 'sparkle', dialogueId: 'class_blackboard' },
        { id: 'player_seat', name: 'Bàn Học Của Bạn (Lớp 9/1)', x: 12, y: 8, sprite: 'sparkle', dialogueId: 'class_seat' }
      ]
    },

    // ===== 8. PHÒNG HỌC LỚP 9/2 (LỚP KẾ BÊN SÔI NỔI GIỜ RA CHƠI!) =====
    classroom_9_2: {
      id: 'classroom_9_2',
      name: 'Phòng Học Lớp 9/2 — THCS Nguyễn Huệ',
      subtitle: 'Dãy Phòng Học Mái Đỏ • Lớp bên cạnh 9/1',
      ambient: 'rgba(255, 232, 185, 0.04)',
      petals: false,
      isIndoor: true,
      floorStyle: 'wood_classroom',
      layout: [
        'wwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwww',
        'wuffffffffffffffffgw',
        'wffffffffffffttttffw',
        'wffffffffffffffffffw',
        'wffkkffkkffffkkffkkw',
        'wffffffffffffffffffw',
        'wffkkffkkffffkkffkkw',
        'wffffffffffffffffffw',
        'wffkkffkkffffkkffkkw',
        'wffffffffffffffffffw',
        'wffffffffffffffffffw',
        'wwwwwwwwwddwwwwwwwww',
        'wwwwwwwwwddwwwwwwwww'
      ],
      rugs: [
        { type: 'blue_bed', x: 13.0, y: 3.3, w: 4.2, h: 1.7 }
      ],
      furniture: [
        { kind: 'chalkboard_wall', x: 6.8, y: 1.05, w: 6.4, h: 1.75 },
        { kind: 'study_desk_wide', x: 13.2, y: 3.45, w: 3.8, h: 1.4 },
        { kind: 'lib_shelf2', x: 1.1, y: 1.65, w: 1.95, h: 2.25 },
        { kind: 'plant_pot', x: 17.8, y: 2.15, w: 1.0, h: 1.7 },
        { kind: 'student_desk', x: 2.0, y: 5.5, w: 2.0, h: 1.6 },
        { kind: 'student_desk', x: 6.0, y: 5.5, w: 2.0, h: 1.6 },
        { kind: 'student_desk', x: 12.0, y: 5.5, w: 2.0, h: 1.6 },
        { kind: 'student_desk', x: 16.0, y: 5.5, w: 2.0, h: 1.6 },
        { kind: 'student_desk', x: 2.0, y: 7.5, w: 2.0, h: 1.6 },
        { kind: 'student_desk', x: 6.0, y: 7.5, w: 2.0, h: 1.6 },
        { kind: 'student_desk', x: 12.0, y: 7.5, w: 2.0, h: 1.6 },
        { kind: 'student_desk', x: 16.0, y: 7.5, w: 2.0, h: 1.6 },
        { kind: 'student_desk', x: 2.0, y: 9.5, w: 2.0, h: 1.6 },
        { kind: 'student_desk', x: 6.0, y: 9.5, w: 2.0, h: 1.6 },
        { kind: 'student_desk', x: 12.0, y: 9.5, w: 2.0, h: 1.6 },
        { kind: 'student_desk', x: 16.0, y: 9.5, w: 2.0, h: 1.6 }
      ],
      decor: [
        { type: 'window_curtain', x: 14.5, y: 1.05 },
        { type: 'calendar', x: 4.5, y: 1.2 }
      ],
      portals: [
        { x: 9, y: 13, targetMap: 'school_campus', targetX: 23, targetY: 7, dir: 'down', label: 'Ra sân trường' },
        { x: 10, y: 13, targetMap: 'school_campus', targetX: 24, targetY: 7, dir: 'down', label: 'Ra sân trường' }
      ],
      npcs: [
        {
          id: 'bao_92', name: 'Bảo (Lớp phó học tập 9/2)', charIdx: 2, x: 9, y: 6, dir: 'down', role: 'student', dialogueId: 'npc_bao_92',
          barks: ['Đề Văn năm nay chắc chắn rơi vào thơ hiện đại Việt Nam!', 'Lớp 9/2 quyết tâm thi đỗ Phan Châu Trinh không kém 9/1 đâu nha!']
        },
        {
          id: 'ngoc_92', name: 'Ngọc (Đội văn nghệ 9/2)', charIdx: 1, x: 10, y: 8, dir: 'up', role: 'student', dialogueId: 'npc_ngoc_92',
          barks: ['Tuần tới biểu diễn dưới nhà vòm sân khấu lớn hồi hộp quá!']
        }
      ],
      interactables: [
        { id: 'board_92', name: 'Bảng Phấn Lớp 9/2', x: 10, y: 3, sprite: 'sparkle', dialogueId: 'class92_board' }
      ]
    },

    // ===== 9. PHÒNG HỘI ĐỒNG GIÁO VIÊN (DÃY HIỆU BỘ PHÍA NAM SÂN TRƯỜNG) =====
    teachers_office: {
      id: 'teachers_office',
      name: 'Phòng Hội Đồng Giáo Viên — THCS Nguyễn Huệ',
      subtitle: 'Dãy Hiệu Bộ & Hành Chính • 134 Quang Trung',
      ambient: 'rgba(220, 238, 255, 0.04)',
      petals: false,
      isIndoor: true,
      floorStyle: 'aqua_tile',
      layout: [
        'wwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwww',
        'wuuuuuuffffffuuuuuuw',
        'wffffffffffffffffffw',
        'wffuuuuffffffttttffw',
        'wfffttfffffffuuuuufw'.replace(/uuuuu/g, 'fffff'),
        'wffffffffffffttttffw',
        'wffffffffffffffffffw',
        'wgffffffffffffffffgw',
        'wffffffffffffffffffw',
        'wffffffffffffffffffw',
        'wffffffffffffffffffw',
        'wwwwwwwwwddwwwwwwwww',
        'wwwwwwwwwddwwwwwwwww'
      ],
      rugs: [
        { type: 'red_gold', x: 1.8, y: 4.5, w: 5.2, h: 3.2 },
        { type: 'green_school', x: 11.8, y: 4.5, w: 6.2, h: 4.4 }
      ],
      furniture: [
        // Tủ hồ sơ học bạ & tuyển sinh lớp 10 sát tường trên
        { kind: 'lib_shelf1', x: 1.1, y: 1.65, w: 1.95, h: 2.25 },
        { kind: 'lib_shelf2', x: 3.1, y: 1.65, w: 1.95, h: 2.25 },
        { kind: 'lib_shelf3', x: 5.1, y: 1.65, w: 1.95, h: 2.25 },
        { kind: 'lib_shelf1', x: 13.0, y: 1.65, w: 1.95, h: 2.25 },
        { kind: 'lib_shelf2', x: 15.0, y: 1.65, w: 1.95, h: 2.25 },
        { kind: 'lib_shelf3', x: 17.0, y: 1.65, w: 1.95, h: 2.25 },
        { kind: 'globe', x: 11.5, y: 2.15, w: 0.9, h: 1.4 },
        // Bộ Sofa tiếp phụ huynh bên trái & Bàn họp chuyên môn giáo viên bên phải
        { kind: 'sofa_real', x: 2.6, y: 4.4, w: 3.2, h: 1.55 },
        { kind: 'coffee_table_real', x: 3.1, y: 6.1, w: 2.2, h: 1.15 },
        { kind: 'study_desk_wide', x: 13.0, y: 4.45, w: 4.0, h: 1.4 },
        { kind: 'study_desk_wide', x: 13.0, y: 6.55, w: 4.0, h: 1.4 },
        { kind: 'plant_pot', x: 1.15, y: 8.2, w: 1.0, h: 1.7 },
        { kind: 'plant_pot', x: 17.8, y: 8.2, w: 1.0, h: 1.7 }
      ],
      decor: [
        { type: 'window_curtain', x: 8.8, y: 1.05 },
        { type: 'world_map', x: 7.1, y: 1.15 },
        { type: 'calendar', x: 11.2, y: 1.15 }
      ],
      portals: [
        { x: 9, y: 13, targetMap: 'school_campus', targetX: 13, targetY: 38, dir: 'down', label: 'Ra sân trường' },
        { x: 10, y: 13, targetMap: 'school_campus', targetX: 14, targetY: 38, dir: 'down', label: 'Ra sân trường' }
      ],
      npcs: [
        {
          id: 'thay_phuc_vp', name: 'Thầy Phúc (Phó Hiệu trưởng chuyên môn)', charIdx: 3, x: 10, y: 6, dir: 'down', role: 'teacher', dialogueId: 'npc_thay_phuc',
          barks: ['Nhà trường luôn đồng hành cùng khối 9 trong kỳ thi tuyển sinh lớp 10!']
        }
      ],
      interactables: [
        { id: 'office_files', name: 'Tủ Hồ Sơ Đăng Ký Dự Thi Lớp 10', x: 4, y: 4, sprite: 'sparkle', dialogueId: 'office_cabinet' }
      ]
    },

    school_canteen: {
      id: 'school_canteen',
      name: 'Căng tin cô Tư',
      subtitle: 'Dãy Đông • Giờ ra chơi',
      isIndoor: true,
      backdrop: 'canteen_room',
      layout: [
        'wwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwww',
        'wfffffffffftttttttfw',
        'wffffffffffffffffffw',
        'wffffffffffffffffffw',
        'wfkkkfkkkffffffffffw',
        'wffffffffffffffffffw',
        'wffffffffffffffffffw',
        'wfkkkfkkkffffffffffw',
        'wffffffffffffffffffw',
        'wffffffffffffffffffw',
        'wwwwwwwwwddwwwwwwwww'
      ],
      furniture: [
        { kind: 'canteen_counter', x: 11, y: 2.55, w: 7, h: 1.85 },
        { kind: 'canteen_table', x: 1.75, y: 5.40, w: 3.25, h: 1.85 },
        { kind: 'canteen_table', x: 6.0, y: 5.40, w: 3.25, h: 1.85 },
        { kind: 'canteen_table', x: 1.75, y: 8.40, w: 3.25, h: 1.85 },
        { kind: 'canteen_table', x: 6.0, y: 8.40, w: 3.25, h: 1.85 }
      ],
      portals: [
        { x: 9, y: 12, targetMap: 'school_campus', targetX: 41, targetY: 22, dir: 'left', label: 'Ra sân trường' },
        { x: 10, y: 12, targetMap: 'school_campus', targetX: 41, targetY: 23, dir: 'left', label: 'Ra sân trường' }
      ],
      npcs: [
        { id: 'co_tu_canteen', name: 'Cô Tư', charIdx: 1, x: 15, y: 3, dir: 'down', role: 'vendor', dialogueId: 'npc_cotu_canteen' }
      ],
      interactables: []
    },

    // ===== 10. THƯ VIỆN TRƯỜNG THCS NGUYỄN HUỆ (DÃY ĐÔNG MÁI XANH) =====
    school_library: {
      id: 'school_library',
      name: 'Thư viện Trường THCS Nguyễn Huệ',
      subtitle: 'Phòng đọc và kho lưu niệm',
      ambient: 'rgba(255, 217, 154, 0.035)',
      isIndoor: true,
      backdrop: 'library_room',
      layout: [
        'wwwwwwwwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwwwwwwwwwwwww',
        'wfffffffffffuuuuuufffffffw',
        'wfuuuuuuffffffffffffuuuufw',
        'wffffffffffffffffffffffffw',
        'wffffffffffffffffffffffffw',
        'wfuuuuuuffffkkkkfffffffffw',
        'wffffffffffffffffffffffffw',
        'wffffffffffffffffffuuuuuuw',
        'wfuuuuuufffffffffffffffffw',
        'wfffffffffffkkkkfffffffffw',
        'wffffffffffffffffffffffffw',
        'wfttttfffffffffffffffffffw',
        'wffffffffffffffffffffffffw',
        'wwwwwwwwwddwwwwwwwwwwwwwww',
        'wwwwwwwwwddwwwwwwwwwwwwwww'
      ],
      furniture: [
        { kind: 'library_stacks', x: 2, y: 2.75, w: 3, h: 2.25 },
        { kind: 'library_stacks', x: 5, y: 2.75, w: 3, h: 2.25 },
        { kind: 'library_stacks', x: 2, y: 5.75, w: 3, h: 2.25 },
        { kind: 'library_stacks', x: 5, y: 5.75, w: 3, h: 2.25 },
        { kind: 'library_stacks', x: 2, y: 8.75, w: 3, h: 2.25 },
        { kind: 'library_stacks', x: 5, y: 8.75, w: 3, h: 2.25 },
        { kind: 'library_stacks', x: 12, y: 2, w: 3, h: 2 },
        { kind: 'library_stacks', x: 15, y: 2, w: 3, h: 2 },
        { kind: 'reading_table', x: 12, y: 5.65, w: 4, h: 2.35 },
        { kind: 'reading_table', x: 12, y: 9.65, w: 4, h: 2.35 },
        { kind: 'library_stacks', x: 19, y: 7.65, w: 3, h: 2.35 },
        { kind: 'library_stacks', x: 22, y: 7.65, w: 3, h: 2.35 },
        { kind: 'archive_cabinet', x: 20, y: 2.65, w: 4, h: 2.35 },
        { kind: 'study_desk_wide', x: 2, y: 12, w: 4, h: 1.6 }
      ],
      decor: [
        { type: 'library_sign', x: 2.25, y: 11.95, label: 'MƯỢN • TRẢ' },
        { type: 'library_sign', x: 19.4, y: 10.1, label: 'LƯU TRỮ ↑' }
      ],
      portals: [
        { x: 9, y: 15, targetMap: 'school_campus', targetX: 45, targetY: 13, dir: 'down', label: 'Ra sân trường' },
        { x: 10, y: 15, targetMap: 'school_campus', targetX: 46, targetY: 13, dir: 'down', label: 'Ra sân trường' }
      ],
      npcs: [
        {
          id: 'librarian_thao', name: 'Cô Thảo (Phụ trách Thư Viện)', charIdx: 1, x: 3, y: 11, dir: 'down', role: 'teacher', dialogueId: 'npc_librarian',
          barks: ['Trong thư viện nhớ đi nhẹ nói khẽ nha các em.']
        }
      ],
      interactables: [
        { id: 'old_record_shelf', name: 'Kệ Sổ Lưu Niệm Cũ Trong Góc Tối', x: 22, y: 4, sprite: 'archive_glint', dialogueId: 'library_mystery_note' },
        { id: 'exam_prep_shelf', name: 'Tủ Sách Ôn Thi Tuyển Sinh Lớp 10', x: 3, y: 4, sprite: 'sparkle', dialogueId: 'library_exam_books' }
      ]
    }
  };

  return { SOLID_TILES, MAPS };
})();
