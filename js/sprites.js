// Bộ dựng Sprite Pixel Art 2.5D có chiều sâu, đổ bóng đa lớp & chi tiết sống động:
// 1. Tượng Bác Hồ Chí Minh uy nghiêm, hiền từ (đổ khối 3 sắc độ, tà áo kaki có nếp gấp tự nhiên)
// 2. Dàn phương tiện giao thông Đà Nẵng nâng cấp 2.5D có hồn: Xe tay ga/xe số Việt Nam, xe đạp học sinh, Taxi Mai Linh, Taxi Tiên Sa, SUV trắng & Sedan xanh dương (có kính phản chiếu chéo, mâm xe, đèn pha, bóng đổ mềm 2 lớp)
// 3. Nội thất bếp gia đình Việt Nam (Tủ lạnh 2 ngăn & Hệ kệ bếp inox + nồi cơm điện + bếp đôi)
window.GameSprites = (() => {
  const S = window.GameConfig.TILE_SIZE;

  function makeCanvas(w = S, h = S) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    return { c, g };
  }

  function px(g, x, y, w, h, color) {
    g.fillStyle = color;
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function drawSoftShadow(g, cx, cy, rx, ry) {
    g.fillStyle = 'rgba(15, 23, 42, 0.16)';
    g.beginPath();
    g.ellipse(cx, cy, rx + 2, ry + 1, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(15, 23, 42, 0.30)';
    g.beginPath();
    g.ellipse(cx, cy, rx - 1, Math.max(1.5, ry - 0.5), 0, 0, Math.PI * 2);
    g.fill();
  }

  function buildSimpleFloor(base, line) {
    const { c, g } = makeCanvas();
    px(g, 0, 0, S, S, base);
    px(g, 0, S - 1, S, 1, line);
    px(g, S - 1, 0, 1, S, line);
    return c;
  }

  // ===== 1. MẶT ĐƯỜNG NHỰA ĐÀ NẴNG MỊN MÀNG LIỀN MẠCH =====
  function buildNhuaDuong(variant = 0) {
    const { c, g } = makeCanvas();
    px(g, 0, 0, S, S, '#363c48');
    const specks = variant === 0
      ? [[4, 6], [19, 11], [27, 23], [10, 26], [15, 4], [24, 15]]
      : [[7, 9], [22, 5], [14, 19], [28, 27], [3, 22], [18, 28]];
    for (const [sx, sy] of specks) {
      px(g, sx, sy, 1, 1, '#434b59');
      px(g, (sx + 5) % 31, (sy + 3) % 31, 1, 1, '#2d323d');
    }
    return c;
  }

  function buildRoadMark(type) {
    const { c, g } = makeCanvas();
    g.drawImage(buildNhuaDuong(0), 0, 0);
    if (type === 'L') {
      px(g, 4, 14, 22, 4, 'rgba(15, 23, 42, 0.25)');
      px(g, 4, 14, 22, 3, '#f8fafc');
    } else if (type === 'V') {
      px(g, 14, 4, 4, 22, 'rgba(15, 23, 42, 0.25)');
      px(g, 14, 4, 3, 22, '#facc15');
    } else if (type === 'Z') {
      for (let y = 3; y <= 25; y += 7) {
        px(g, 3, y + 1, 26, 4, 'rgba(15, 23, 42, 0.25)');
        px(g, 3, y, 26, 4, '#f1f5f9');
      }
    } else if (type === 'W') {
      for (let x = 3; x <= 25; x += 7) {
        px(g, x + 1, 3, 4, 26, 'rgba(15, 23, 42, 0.25)');
        px(g, x, 3, 4, 26, '#f1f5f9');
      }
    }
    return c;
  }

  // ===== 2. TƯỢNG ĐÀI BÁC HỒ CHÍ MINH ĐIÊU KHẮC CÓ HỒN (56x84 PIXEL) =====
  // Đặt trên lễ đài đá nguyên khối Y-sorted nên không bao giờ bị nền đá cắt đè!
  function buildUncleHoMonument() {
    const { c, g } = makeCanvas(56, 84);
    const out = '#181c28';

    // Bóng đổ mềm dưới chân bệ tượng
    drawSoftShadow(g, 28, 79, 22, 4);

    // Bậc đế đá granite trắng xám 2 tầng
    px(g, 6, 70, 44, 9, out);
    px(g, 7, 71, 42, 4, '#f1f5f9');
    px(g, 7, 75, 42, 3, '#cbd5e1');

    // Thân bệ đá hoa cương đỏ thẫm khắc bảng đồng mạ vàng
    px(g, 10, 44, 36, 27, out);
    px(g, 11, 45, 34, 25, '#881337');
    px(g, 12, 46, 10, 23, '#9f1239'); // Ánh sáng hắt bên trái bệ
    px(g, 39, 46, 6, 23, '#4c0519');  // Bóng đổ khối bên phải bệ
    // Gờ cổ bệ đá hoa cương sáng
    px(g, 8, 41, 40, 5, out);
    px(g, 9, 42, 38, 2, '#fda4af');
    px(g, 9, 44, 38, 1, '#e11d48');

    // Bảng đồng vàng trang trọng chính giữa bệ tượng
    px(g, 15, 51, 26, 12, out);
    px(g, 16, 52, 24, 10, '#facc15');
    px(g, 17, 53, 22, 8, '#eab308');
    px(g, 19, 55, 18, 2, '#713f12');
    px(g, 21, 58, 14, 1, '#713f12');

    // Tượng Bác Hồ (chất liệu đá cẩm thạch kem ngà / đồng sáng ấm áp, cao từ y=6..41)
    const stoneLight = '#fffbeb';
    const stoneMid = '#fde68a';
    const stoneShade = '#d97706';
    const stoneDeep = '#b45309';

    // Thân áo kaki 4 túi đứng trang nghiêm
    px(g, 17, 21, 22, 21, out);
    px(g, 18, 22, 20, 19, stoneMid);
    px(g, 18, 22, 8, 19, stoneLight); // Mảng sáng vai trái
    px(g, 33, 23, 5, 18, stoneShade); // Khối đổ bóng bên phải
    // Cổ áo kaki bẻ ngay ngắn & hàng cúc giữa
    px(g, 23, 21, 10, 4, stoneShade);
    px(g, 25, 21, 6, 3, stoneLight);
    px(g, 27, 25, 2, 15, stoneShade); // Nẹp áo giữa
    px(g, 27, 27, 1, 1, stoneDeep);
    px(g, 27, 31, 1, 1, stoneDeep);
    px(g, 27, 35, 1, 1, stoneDeep);
    // Túi ngực áo kaki
    px(g, 20, 27, 5, 4, stoneShade);
    px(g, 21, 28, 3, 3, stoneLight);
    px(g, 31, 27, 5, 4, stoneDeep);
    px(g, 32, 28, 3, 3, stoneMid);

    // Cánh tay phải của Bác giơ cao vẫy chào học sinh hiền từ
    px(g, 12, 12, 6, 15, out);
    px(g, 13, 13, 4, 13, stoneLight);
    px(g, 16, 15, 1, 11, stoneMid);
    // Bàn tay mở hiền từ
    px(g, 12, 8, 6, 5, out);
    px(g, 13, 9, 4, 4, '#ffedd5');

    // Cánh tay trái buông tự nhiên dọc thân áo
    px(g, 38, 22, 5, 15, out);
    px(g, 39, 23, 3, 13, stoneShade);
    px(g, 39, 36, 3, 3, '#fed7aa');

    // Khuôn mặt hiền từ, vầng trán cao, mái tóc bạc & chòm râu bạc của Bác
    px(g, 21, 5, 14, 15, out);
    px(g, 20, 7, 16, 11, out);
    // Mái tóc bạc trắng hai bên thái dương & đỉnh đầu
    px(g, 21, 6, 14, 4, '#f8fafc');
    px(g, 21, 9, 2, 6, '#f1f5f9');
    px(g, 33, 9, 2, 6, '#e2e8f0');
    // Vầng trán rộng & gương mặt ấm áp
    px(g, 23, 8, 10, 9, '#ffedd5');
    px(g, 30, 9, 3, 8, '#fed7aa');
    // Đôi mắt hiền từ & nụ cười nhẹ
    px(g, 24, 11, 2, 2, '#292524');
    px(g, 30, 11, 2, 2, '#292524');
    px(g, 26, 15, 4, 1, '#9a3412');
    // Chòm râu bạc dài phủ trước ngực áo
    px(g, 24, 15, 8, 5, '#f8fafc');
    px(g, 25, 20, 6, 4, '#f1f5f9');
    px(g, 26, 24, 4, 2, '#e2e8f0');

    return c;
  }

  // ===== 3. XE MÁY TAY GA / XE SỐ VIỆT NAM 2.5D ĐỔ BÓNG MỀM & NỔI KHỐI (48x44 PIXEL) =====
  function buildMotorbikeSide(bikeCol, bikeDark, bikeLight, jacketCol, jacketDark, helmetCol, facingRight) {
    const { c, g } = makeCanvas(48, 44);
    const out = '#181c28';
    if (!facingRight) {
      g.translate(48, 0);
      g.scale(-1, 1);
    }

    // Bóng đổ 2 lớp dưới mặt đường nhựa
    drawSoftShadow(g, 24, 38, 16, 4);

    // Bánh sau & bánh trước có mâm đúc bạc 3D
    for (const wx of [7, 30]) {
      px(g, wx + 2, 28, 7, 11, out);
      px(g, wx, 30, 11, 7, out);
      px(g, wx + 1, 30, 9, 7, '#1e293b');
      px(g, wx + 3, 31, 5, 5, '#cbd5e1');
      px(g, wx + 5, 33, 2, 2, '#475569');
    }

    // Ống pô inox có ốp chống bỏng & lốc máy
    px(g, 5, 32, 13, 4, out);
    px(g, 6, 33, 11, 2, '#e2e8f0');
    px(g, 16, 31, 9, 4, '#475569');

    // Thân sau xe tay ga vuốt cong 3 sắc độ + đèn hậu đỏ ruby
    px(g, 7, 23, 18, 8, out);
    px(g, 8, 24, 16, 4, bikeCol);
    px(g, 9, 24, 12, 2, bikeLight);
    px(g, 8, 28, 15, 2, bikeDark);
    px(g, 6, 24, 2, 3, '#ef4444'); // Đèn hậu đỏ
    px(g, 5, 27, 3, 2, '#f8fafc'); // Biển số sau

    // Yên da đôi êm ái & sàn để chân
    px(g, 10, 20, 14, 4, out);
    px(g, 11, 21, 12, 2, '#334155');
    px(g, 21, 29, 10, 3, out);
    px(g, 22, 30, 8, 1, '#64748b');

    // Yếm chắn gió cong + mặt nạ trước + pha đèn LED sáng rực
    px(g, 27, 17, 9, 14, out);
    px(g, 28, 18, 7, 12, bikeCol);
    px(g, 31, 18, 3, 10, bikeLight);
    px(g, 28, 26, 4, 4, bikeDark);
    // Dè chắn bùn bánh trước
    px(g, 31, 27, 9, 4, out);
    px(g, 32, 28, 7, 2, bikeCol);
    // Đầu đèn pha & xi-nhan vàng + kính chiếu hậu
    px(g, 29, 13, 8, 5, out);
    px(g, 30, 14, 5, 3, bikeCol);
    px(g, 35, 14, 3, 3, '#fef9c3'); // Chóa đèn pha sáng
    px(g, 34, 18, 2, 2, '#f59e0b'); // Đèn xi-nhan cam
    px(g, 30, 9, 2, 4, '#334155');  // Chân gương
    px(g, 29, 8, 4, 2, '#94a3b8');  // Gương chiếu hậu

    // Người lái xe Đà Nẵng (quần jean xanh đậm, giày thể thao, áo khoác có bóng đổ, mũ bảo hiểm 3/4 có kính chắn gió!)
    px(g, 20, 23, 7, 8, out);
    px(g, 21, 24, 5, 6, '#1e3a8a'); // Chân & quần jean
    px(g, 23, 29, 5, 2, '#f8fafc'); // Giày sneaker trắng
    // Thân áo khoác hơi nghiêng về trước tự nhiên
    px(g, 16, 13, 10, 11, out);
    px(g, 17, 14, 8, 9, jacketCol);
    px(g, 18, 14, 4, 4, 'rgba(255,255,255,0.2)');
    px(g, 17, 20, 8, 3, jacketDark);
    // Cánh tay vươn cầm ghi-đông
    px(g, 23, 15, 8, 4, out);
    px(g, 24, 16, 6, 2, jacketCol);
    px(g, 29, 16, 2, 2, '#ffdcc2');
    // Đầu & Mũ bảo hiểm bo tròn có kính chắn gió trong suốt
    px(g, 18, 4, 11, 10, out);
    px(g, 17, 6, 12, 7, out);
    px(g, 22, 8, 6, 5, '#ffdcc2');
    px(g, 26, 9, 1, 2, out);
    px(g, 18, 5, 10, 5, helmetCol);
    px(g, 18, 7, 5, 5, helmetCol);
    px(g, 20, 5, 5, 2, 'rgba(255,255,255,0.5)'); // Bóng sáng trên mũ bảo hiểm
    px(g, 25, 8, 4, 3, 'rgba(186, 230, 253, 0.78)'); // Kính chắn gió
    return c;
  }

  function buildParkedMotorbike(bikeCol, bikeDark, bikeLight, facingRight = true) {
    const { c, g } = makeCanvas(42, 34);
    const out = '#181c28';
    if (!facingRight) {
      g.translate(42, 0);
      g.scale(-1, 1);
    }
    drawSoftShadow(g, 21, 29, 15, 3.5);
    // Chân chống nghiêng
    px(g, 18, 25, 3, 6, '#334155');
    for (const wx of [5, 26]) {
      px(g, wx + 2, 19, 6, 10, out);
      px(g, wx, 21, 10, 6, out);
      px(g, wx + 2, 21, 6, 6, '#cbd5e1');
      px(g, wx + 4, 23, 2, 2, '#475569');
    }
    px(g, 6, 14, 16, 7, out);
    px(g, 7, 15, 14, 4, bikeCol);
    px(g, 8, 15, 10, 2, bikeLight);
    px(g, 7, 19, 13, 2, bikeDark);
    px(g, 9, 12, 13, 3, '#1e293b'); // Yên xe
    px(g, 24, 9, 8, 12, out);
    px(g, 25, 10, 6, 10, bikeCol);
    px(g, 28, 10, 3, 8, bikeLight);
    px(g, 26, 6, 7, 4, out);
    px(g, 27, 7, 4, 2, bikeCol);
    px(g, 31, 7, 2, 2, '#fef08a');
    px(g, 27, 3, 2, 3, '#475569');
    px(g, 5, 15, 2, 2, '#ef4444');
    return c;
  }

  function buildMotorbikeWithRider(bikeCol, bikeDark, bikeLight, jacketCol, jacketDark, helmetCol, orient) {
    if (orient === 'right') return buildMotorbikeSide(bikeCol, bikeDark, bikeLight, jacketCol, jacketDark, helmetCol, true);
    if (orient === 'left') return buildMotorbikeSide(bikeCol, bikeDark, bikeLight, jacketCol, jacketDark, helmetCol, false);

    const { c, g } = makeCanvas(48, 44);
    const out = '#181c28';
    drawSoftShadow(g, 24, 37, 10, 4.5);

    // Gương chiếu hậu 2 bên & ghi-đông
    px(g, 13, 17, 22, 3, out);
    px(g, 14, 18, 20, 1, '#94a3b8');
    px(g, 12, 14, 3, 3, '#cbd5e1');
    px(g, 33, 14, 3, 3, '#cbd5e1');

    if (orient === 'down') {
      px(g, 17, 12, 14, 11, out);
      px(g, 18, 13, 12, 9, jacketCol);
      px(g, 16, 22, 3, 8, '#1e3a8a');
      px(g, 29, 22, 3, 8, '#1e3a8a');
      // Mặt nạ xe tay ga chữ V hiện đại + đèn pha sáng
      px(g, 18, 20, 12, 12, out);
      px(g, 19, 21, 10, 10, bikeCol);
      px(g, 20, 21, 4, 8, bikeLight);
      px(g, 21, 22, 6, 3, '#fef9c3');
      px(g, 20, 26, 2, 3, '#f59e0b');
      px(g, 26, 26, 2, 3, '#f59e0b');
      px(g, 22, 31, 4, 7, out);
      px(g, 23, 32, 2, 5, '#334155');
      // Đầu & mũ bảo hiểm
      px(g, 19, 4, 10, 10, out);
      px(g, 18, 5, 12, 8, out);
      px(g, 20, 9, 8, 4, '#ffdcc2');
      px(g, 21, 10, 2, 2, out);
      px(g, 25, 10, 2, 2, out);
      px(g, 19, 5, 10, 4, helmetCol);
      px(g, 21, 5, 4, 1, 'rgba(255,255,255,0.55)');
    } else {
      px(g, 17, 12, 14, 11, out);
      px(g, 18, 13, 12, 9, jacketCol);
      px(g, 18, 20, 12, 2, jacketDark);
      px(g, 16, 21, 3, 7, '#1e3a8a');
      px(g, 29, 21, 3, 7, '#1e3a8a');
      px(g, 19, 4, 10, 10, out);
      px(g, 18, 5, 12, 8, out);
      px(g, 19, 5, 10, 7, helmetCol);
      px(g, 21, 6, 4, 1, 'rgba(255,255,255,0.45)');
      // Đuôi xe + đèn hậu đỏ + biển số trắng 43 Đà Nẵng!
      px(g, 19, 23, 10, 10, out);
      px(g, 20, 24, 8, 5, bikeCol);
      px(g, 21, 27, 6, 2, '#ef4444');
      px(g, 21, 29, 6, 4, '#f8fafc');
      px(g, 22, 30, 4, 1, '#334155');
      px(g, 22, 33, 4, 5, '#1e293b');
    }
    return c;
  }

  // ===== 4. HỌC SINH ĐẠP XE ĐẠP MỀM MẠI CÓ ĐỔ BÓNG (44x42 PIXEL) =====
  function buildBicycleWithStudent(orient = 'left') {
    const { c, g } = makeCanvas(44, 42);
    const out = '#181c28';
    if (orient === 'left') {
      g.translate(44, 0);
      g.scale(-1, 1);
    }
    drawSoftShadow(g, 22, 36, 15, 3.5);

    for (const wx of [7, 26]) {
      px(g, wx + 2, 25, 6, 10, out);
      px(g, wx, 27, 10, 6, out);
      px(g, wx + 2, 27, 6, 6, '#e2e8f0');
      px(g, wx + 4, 29, 2, 2, '#64748b');
    }
    px(g, 12, 24, 17, 3, out);
    px(g, 13, 25, 15, 1, '#14b8a6');
    px(g, 26, 16, 3, 11, out);
    px(g, 29, 17, 6, 6, out);
    px(g, 30, 18, 4, 4, '#d97706'); // Giỏ mây đựng cặp

    px(g, 16, 21, 5, 8, out);
    px(g, 17, 22, 3, 6, '#1e3a5f');
    px(g, 14, 12, 9, 10, out);
    px(g, 15, 13, 7, 8, '#ffffff');
    px(g, 11, 14, 4, 7, out);
    px(g, 12, 15, 3, 5, '#2563eb');
    px(g, 21, 14, 3, 4, '#e63946'); // Khăn quàng đỏ tung bay
    px(g, 20, 15, 7, 3, '#ffffff');
    px(g, 16, 4, 9, 9, out);
    px(g, 15, 5, 11, 7, out);
    px(g, 18, 8, 6, 4, '#ffdcc2');
    px(g, 22, 9, 1, 2, out);
    px(g, 16, 5, 9, 4, '#1e2433');
    px(g, 16, 8, 3, 3, '#1e2433');
    return c;
  }

  function buildParkedBicycle() {
    const { c, g } = makeCanvas(38, 34);
    const out = '#181c28';
    drawSoftShadow(g, 19, 29, 14, 3.5);
    for (const wx of [5, 22]) {
      px(g, wx + 2, 18, 5, 9, out);
      px(g, wx, 20, 9, 5, out);
      px(g, wx + 2, 20, 5, 5, '#e2e8f0');
    }
    px(g, 10, 17, 16, 3, out);
    px(g, 11, 18, 14, 1, '#0ea5e9');
    px(g, 11, 14, 6, 3, '#334155');
    px(g, 23, 11, 3, 9, out);
    px(g, 25, 12, 6, 5, out);
    px(g, 26, 13, 4, 3, '#f59e0b');
    return c;
  }

  // ===== 5. Ô TÔ & TAXI ĐÀ NẴNG 2.5D NỔI KHỐI SẮC NÉT & ĐỔ BÓNG MỀM (72x46 NGANG / 44x66 DỌC) =====
  function buildCarHorizontal(bodyCol, roofCol, darkCol, isTaxi, facingRight) {
    const { c, g } = makeCanvas(72, 46);
    const out = '#181c28';
    if (!facingRight) {
      g.translate(72, 0);
      g.scale(-1, 1);
    }

    // Bóng đổ mềm 2 lớp tạo cảm giác xe bám mặt đường thật như ảnh mẫu!
    drawSoftShadow(g, 36, 39, 31, 5.5);

    // Thân dưới xe & cản trước/sau
    px(g, 5, 20, 62, 15, out);
    px(g, 4, 23, 64, 11, out);
    px(g, 6, 21, 60, 8, bodyCol);
    px(g, 8, 21, 55, 2, roofCol); // Đường gân sáng dọc hông xe
    px(g, 5, 29, 62, 4, darkCol); // Gầm và bóng thân dưới
    px(g, 63, 30, 5, 3, '#475569'); // Cản trước

    // Vòm mui xe bo cong 2.5D + Kính chắn gió xanh đậm có vệt phản chiếu bầu trời chéo!
    px(g, 15, 9, 36, 13, out);
    px(g, 13, 12, 40, 10, out);
    px(g, 17, 10, 31, 4, roofCol); // Nóc xe bắt nắng sáng
    px(g, 19, 10, 24, 2, 'rgba(255,255,255,0.35)');
    // Cửa sổ sau & cửa sổ trước + vệt lóa kính trắng chéo
    px(g, 15, 14, 14, 7, '#1e3a5f');
    px(g, 16, 15, 12, 5, '#38bdf8');
    px(g, 18, 15, 4, 2, '#e0f2fe');
    px(g, 20, 17, 3, 2, '#e0f2fe');
    px(g, 30, 14, 3, 8, out); // Trụ B giữa xe
    px(g, 33, 14, 17, 7, '#1e3a5f');
    px(g, 34, 15, 15, 5, '#38bdf8');
    px(g, 37, 15, 5, 2, '#e0f2fe');
    px(g, 40, 17, 4, 2, '#e0f2fe');
    // Gương chiếu hậu & tay nắm cửa mạ bạc
    px(g, 47, 19, 4, 3, out);
    px(g, 48, 20, 2, 2, roofCol);
    px(g, 20, 24, 4, 1, '#f8fafc');
    px(g, 34, 24, 4, 1, '#f8fafc');

    // Mào đèn TAXI phát sáng trên nóc (Taxi Mai Linh / Tiên Sa)
    if (isTaxi) {
      px(g, 28, 5, 12, 5, out);
      px(g, 29, 6, 10, 3, '#fef08a');
      px(g, 31, 7, 6, 1, '#dc2626');
    }

    // Đèn pha Halogen/LED trước & cụm đèn hậu đỏ ruby sau
    px(g, 63, 23, 4, 4, '#fef9c3');
    px(g, 65, 24, 2, 2, '#ffffff');
    px(g, 62, 28, 4, 2, '#f59e0b');
    px(g, 4, 22, 3, 5, '#ef4444');
    px(g, 5, 23, 2, 2, '#fca5a5');

    // Hốc bánh xe tối & mâm hợp kim đúc 5 chấu
    for (const wx of [13, 47]) {
      px(g, wx - 1, 27, 14, 8, out);
      px(g, wx + 2, 28, 8, 12, out);
      px(g, wx, 30, 12, 8, out);
      px(g, wx + 2, 30, 8, 8, '#334155');
      px(g, wx + 3, 31, 6, 6, '#e2e8f0');
      px(g, wx + 5, 33, 2, 2, '#475569');
    }
    return c;
  }

  function buildCarVertical(bodyCol, roofCol, darkCol, isTaxi, goingDown) {
    const { c, g } = makeCanvas(44, 66);
    const out = '#181c28';

    drawSoftShadow(g, 22, 36, 17, 27);

    // 4 bánh xe nhô nhẹ 2 bên hông
    for (const wy of [12, 43]) {
      px(g, 5, wy, 4, 11, out);
      px(g, 35, wy, 4, 11, out);
    }

    // Thân xe bo tròn khí động học
    px(g, 9, 5, 26, 55, out);
    px(g, 7, 8, 30, 49, out);
    px(g, 9, 7, 26, 51, bodyCol);
    px(g, 9, 9, 5, 47, roofCol);  // Cạnh trái bắt sáng
    px(g, 30, 9, 5, 47, darkCol); // Cạnh phải đổ bóng khối
    // Gương chiếu hậu 2 bên
    px(g, 4, 22, 4, 4, out);
    px(g, 5, 23, 2, 2, roofCol);
    px(g, 36, 22, 4, 4, out);
    px(g, 37, 23, 2, 2, darkCol);

    if (goingDown) {
      // Kính chắn gió trước rộng có vệt lóa sáng + nóc xe + kính hậu
      px(g, 11, 28, 22, 12, out);
      px(g, 12, 29, 20, 10, '#38bdf8');
      px(g, 14, 30, 6, 3, '#e0f2fe');
      px(g, 17, 33, 4, 3, '#e0f2fe');
      px(g, 11, 15, 22, 14, roofCol);
      px(g, 13, 16, 14, 11, 'rgba(255,255,255,0.28)');
      px(g, 12, 9, 20, 6, '#1e3a5f');
      // Nắp capo có đường gân + lưới tản nhiệt + 2 đèn pha sáng
      px(g, 14, 41, 2, 12, darkCol);
      px(g, 28, 41, 2, 12, darkCol);
      px(g, 16, 54, 12, 3, '#334155');
      px(g, 10, 53, 5, 4, '#fef9c3');
      px(g, 29, 53, 5, 4, '#fef9c3');
      px(g, 11, 6, 5, 2, '#ef4444');
      px(g, 28, 6, 5, 2, '#ef4444');
    } else {
      px(g, 11, 16, 22, 11, out);
      px(g, 12, 17, 20, 9, '#38bdf8');
      px(g, 14, 18, 5, 3, '#e0f2fe');
      px(g, 11, 26, 22, 15, roofCol);
      px(g, 13, 27, 14, 12, 'rgba(255,255,255,0.28)');
      px(g, 11, 41, 22, 8, out);
      px(g, 12, 42, 20, 6, '#1e3a5f');
      px(g, 10, 53, 6, 3, '#ef4444');
      px(g, 28, 53, 6, 3, '#ef4444');
      px(g, 18, 54, 8, 3, '#f8fafc'); // Biển số trắng
      px(g, 10, 6, 5, 3, '#fef9c3');
      px(g, 29, 6, 5, 3, '#fef9c3');
    }

    if (isTaxi) {
      px(g, 16, 24, 12, 5, out);
      px(g, 17, 25, 10, 3, '#fef08a');
      px(g, 19, 26, 6, 1, '#dc2626');
    }
    return c;
  }

  function buildCar(bodyCol, roofCol, darkCol, isTaxi, orient) {
    if (orient === 'right') return buildCarHorizontal(bodyCol, roofCol, darkCol, isTaxi, true);
    if (orient === 'left') return buildCarHorizontal(bodyCol, roofCol, darkCol, isTaxi, false);
    if (orient === 'down') return buildCarVertical(bodyCol, roofCol, darkCol, isTaxi, true);
    return buildCarVertical(bodyCol, roofCol, darkCol, isTaxi, false);
  }

  function buildPlayerFrame() {
    const { c, g } = makeCanvas();
    px(g, 10, 8, 12, 20, '#ffffff');
    return c;
  }

  // ===== 6. NỘI THẤT BẾP GIA ĐÌNH VIỆT NAM SẮC NÉT =====
  function buildHomeFridge() {
    const { c, g } = makeCanvas(40, 68);
    const out = '#181c28';
    px(g, 3, 62, 35, 5, 'rgba(15, 23, 42, 0.22)');
    px(g, 3, 2, 34, 62, out);
    px(g, 4, 3, 32, 5, '#f8fafc');
    px(g, 4, 8, 32, 18, '#e2e8f0');
    px(g, 5, 9, 28, 16, '#f1f5f9');
    px(g, 32, 12, 2, 10, '#64748b');
    px(g, 4, 26, 32, 2, out);
    px(g, 4, 28, 32, 1, '#94a3b8');
    px(g, 4, 29, 32, 32, '#e2e8f0');
    px(g, 5, 30, 28, 30, '#f8fafc');
    px(g, 32, 33, 2, 15, '#64748b');
    px(g, 4, 61, 32, 2, '#475569');
    px(g, 5, 63, 5, 2, out);
    px(g, 30, 63, 5, 2, out);
    px(g, 10, 14, 7, 7, '#fef08a');
    px(g, 13, 13, 2, 2, '#ef4444');
    px(g, 19, 36, 8, 6, '#bae6fd');
    px(g, 22, 35, 2, 2, '#22c55e');
    return c;
  }

  function buildKitchenCounter() {
    const { c, g } = makeCanvas(104, 58);
    const out = '#181c28';
    px(g, 2, 53, 100, 4, 'rgba(15, 23, 42, 0.2)');
    px(g, 2, 10, 100, 6, out);
    px(g, 3, 11, 98, 4, '#cbd5e1');
    px(g, 2, 15, 100, 15, out);
    px(g, 3, 16, 98, 12, '#f1f5f9');
    px(g, 3, 28, 98, 2, '#94a3b8');
    px(g, 2, 30, 100, 24, out);
    px(g, 3, 31, 98, 20, '#c89b6e');
    px(g, 3, 50, 98, 3, '#7c5333');
    for (const cx of [5, 37, 69]) {
      px(g, cx, 32, 30, 17, '#8c5e3c');
      px(g, cx + 1, 33, 13, 15, '#d7ad82');
      px(g, cx + 16, 33, 13, 15, '#d7ad82');
      px(g, cx + 11, 39, 2, 4, '#475569');
      px(g, cx + 17, 39, 2, 4, '#475569');
    }
    px(g, 8, 17, 24, 10, '#475569');
    px(g, 9, 18, 22, 8, '#94a3b8');
    px(g, 10, 20, 20, 6, '#cbd5e1');
    px(g, 19, 22, 2, 2, '#334155');
    px(g, 19, 6, 3, 12, out);
    px(g, 20, 7, 1, 10, '#f8fafc');
    px(g, 16, 6, 5, 3, out);
    px(g, 17, 7, 3, 1, '#f8fafc');
    px(g, 34, 12, 4, 6, '#0284c7');
    px(g, 35, 10, 2, 2, '#f8fafc');

    px(g, 45, 11, 16, 14, out);
    px(g, 46, 15, 14, 9, '#f8fafc');
    px(g, 46, 12, 14, 4, '#e11d48');
    px(g, 51, 10, 4, 2, '#f8fafc');
    px(g, 51, 18, 4, 3, '#cbd5e1');
    px(g, 52, 19, 2, 1, '#f97316');

    px(g, 68, 17, 29, 10, out);
    px(g, 69, 18, 27, 8, '#1e293b');
    px(g, 72, 20, 8, 4, '#475569');
    px(g, 74, 21, 4, 2, '#ef4444');
    px(g, 83, 11, 12, 12, out);
    px(g, 84, 14, 10, 8, '#cbd5e1');
    px(g, 84, 12, 10, 3, '#f8fafc');
    px(g, 88, 10, 2, 2, out);
    px(g, 81, 15, 2, 3, out);
    px(g, 95, 15, 2, 3, out);
    return c;
  }

  const tiles = {
    gachBong: [buildSimpleFloor('#f3ead8', '#d9ccb4'), buildSimpleFloor('#efe5d1', '#d9ccb4')],
    sanGachDo: [buildSimpleFloor('#c26c52', '#8f4733'), buildSimpleFloor('#b86349', '#8f4733')],
    kiet: [buildSimpleFloor('#babcc4', '#9fa2ad'), buildSimpleFloor('#b4b7c0', '#9fa2ad'), buildSimpleFloor('#c0c2c9', '#9fa2ad')],
    viaHe: [buildSimpleFloor('#d9cdb9', '#bfb19b'), buildSimpleFloor('#d2c5b0', '#bfb19b')],
    road: [buildNhuaDuong(0), buildNhuaDuong(1)]
  };
  tiles.roadL = buildRoadMark('L');
  tiles.roadV = buildRoadMark('V');
  tiles.roadZ = buildRoadMark('Z');
  tiles.roadW = buildRoadMark('W');

  const parkedBicycle = buildParkedBicycle();
  const uncleHoStatue = buildUncleHoMonument();
  const homeFridge = buildHomeFridge();
  const kitchenCounter = buildKitchenCounter();

  const motorbikes = {
    parked: {
      '#d62828': buildParkedMotorbike('#e11d48', '#9f1239', '#fda4af', true),
      '#2a9d8f': buildParkedMotorbike('#0d9488', '#115e59', '#5eead4', false),
      '#264653': buildParkedMotorbike('#2563eb', '#1e3a8a', '#93c5fd', false),
      '#e9c46a': buildParkedMotorbike('#f59e0b', '#b45309', '#fde68a', true)
    },
    moving: [
      {
        right: buildMotorbikeWithRider('#e11d48', '#9f1239', '#fda4af', '#3b82f6', '#1d4ed8', '#f8fafc', 'right'),
        left: buildMotorbikeWithRider('#e11d48', '#9f1239', '#fda4af', '#3b82f6', '#1d4ed8', '#f8fafc', 'left'),
        down: buildMotorbikeWithRider('#e11d48', '#9f1239', '#fda4af', '#3b82f6', '#1d4ed8', '#f8fafc', 'down'),
        up: buildMotorbikeWithRider('#e11d48', '#9f1239', '#fda4af', '#3b82f6', '#1d4ed8', '#f8fafc', 'up')
      },
      {
        right: buildMotorbikeWithRider('#0d9488', '#115e59', '#5eead4', '#f59e0b', '#b45309', '#1e293b', 'right'),
        left: buildMotorbikeWithRider('#0d9488', '#115e59', '#5eead4', '#f59e0b', '#b45309', '#1e293b', 'left'),
        down: buildMotorbikeWithRider('#0d9488', '#115e59', '#5eead4', '#f59e0b', '#b45309', '#1e293b', 'down'),
        up: buildMotorbikeWithRider('#0d9488', '#115e59', '#5eead4', '#f59e0b', '#b45309', '#1e293b', 'up')
      },
      {
        right: buildMotorbikeWithRider('#2563eb', '#1e3a8a', '#93c5fd', '#f8fafc', '#cbd5e1', '#ef4444', 'right'),
        left: buildMotorbikeWithRider('#2563eb', '#1e3a8a', '#93c5fd', '#f8fafc', '#cbd5e1', '#ef4444', 'left'),
        down: buildMotorbikeWithRider('#2563eb', '#1e3a8a', '#93c5fd', '#f8fafc', '#cbd5e1', '#ef4444', 'down'),
        up: buildMotorbikeWithRider('#2563eb', '#1e3a8a', '#93c5fd', '#f8fafc', '#cbd5e1', '#ef4444', 'up')
      },
      {
        right: buildMotorbikeWithRider('#475569', '#334155', '#94a3b8', '#10b981', '#047857', '#fde047', 'right'),
        left: buildMotorbikeWithRider('#475569', '#334155', '#94a3b8', '#10b981', '#047857', '#fde047', 'left'),
        down: buildMotorbikeWithRider('#475569', '#334155', '#94a3b8', '#10b981', '#047857', '#fde047', 'down'),
        up: buildMotorbikeWithRider('#475569', '#334155', '#94a3b8', '#10b981', '#047857', '#fde047', 'up')
      }
    ],
    bicycles: {
      right: buildBicycleWithStudent('right'),
      left: buildBicycleWithStudent('left')
    },
    cars: [
      // 0: Taxi Mai Linh xanh lá đặc trưng Đà Nẵng
      {
        right: buildCar('#16a34a', '#4ade80', '#14532d', true, 'right'),
        left: buildCar('#16a34a', '#4ade80', '#14532d', true, 'left'),
        down: buildCar('#16a34a', '#4ade80', '#14532d', true, 'down'),
        up: buildCar('#16a34a', '#4ade80', '#14532d', true, 'up')
      },
      // 1: Taxi Tiên Sa vàng đặc trưng Đà Nẵng
      {
        right: buildCar('#eab308', '#fef08a', '#854d0e', true, 'right'),
        left: buildCar('#eab308', '#fef08a', '#854d0e', true, 'left'),
        down: buildCar('#eab308', '#fef08a', '#854d0e', true, 'down'),
        up: buildCar('#eab308', '#fef08a', '#854d0e', true, 'up')
      },
      // 2: Ô tô gia đình trắng ngọc trai hiện đại
      {
        right: buildCar('#cbd5e1', '#f8fafc', '#64748b', false, 'right'),
        left: buildCar('#cbd5e1', '#f8fafc', '#64748b', false, 'left'),
        down: buildCar('#cbd5e1', '#f8fafc', '#64748b', false, 'down'),
        up: buildCar('#cbd5e1', '#f8fafc', '#64748b', false, 'up')
      },
      // 3: Ô tô Sedan xanh biển sâu sang trọng
      {
        right: buildCar('#2563eb', '#60a5fa', '#1e3a8a', false, 'right'),
        left: buildCar('#2563eb', '#60a5fa', '#1e3a8a', false, 'left'),
        down: buildCar('#2563eb', '#60a5fa', '#1e3a8a', false, 'down'),
        up: buildCar('#2563eb', '#60a5fa', '#1e3a8a', false, 'up')
      }
    ],
    parkedCars: {
      white: buildCarHorizontal('#cbd5e1', '#f8fafc', '#64748b', false, false),
      blue: buildCarHorizontal('#2563eb', '#60a5fa', '#1e3a8a', false, true),
      red: buildCarHorizontal('#dc2626', '#f87171', '#7f1d1d', false, false)
    }
  };

  const playerFrames = { down: [buildPlayerFrame()], up: [buildPlayerFrame()], left: [buildPlayerFrame()], right: [buildPlayerFrame()] };

  return { tiles, parkedBicycle, uncleHoStatue, homeFridge, kitchenCounter, motorbikes, playerFrames };
})();
