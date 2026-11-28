// Thư viện Pixel Art chuyên biệt cho Đà Nẵng (tỉ mỉ từng pixel, không còn ô vuông thô):
// 1. Mặt đường nhựa Đà Nẵng liền mạch 100% (không bị caro sáng-tối), vạch sang đường đúng chiều dọc/ngang + vạch dừng đèn đỏ
// 2. Xe máy tay ga / xe số Việt Nam (Honda Vision, Wave, SH) 48x40 pixel có yếm cong, đèn pha, biển số, người đội mũ bảo hiểm có kính
// 3. Ô tô Sedan & Taxi Mai Linh / Taxi Tiên Sa Đà Nẵng 68x40 pixel góc nhìn 2.5D có kính chắn gió, gương chiếu hậu, đèn pha/hậu, bóng đổ mềm
// 4. Tượng đài Bác Hồ Chí Minh uy nghiêm hiền từ trên bệ đá hoa cương đỏ + Chậu hoa sen/cúc vàng
window.GameSprites = (() => {
  const S = 32;

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    return { c, g };
  }

  function hash(x, y, seed = 1) {
    let n = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
    n = (n ^ (n >> 13)) * 1274126177;
    return ((n ^ (n >> 16)) >>> 0) / 4294967295;
  }

  function px(g, x, y, w, h, color) {
    g.fillStyle = color;
    g.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
  }

  // ===== 1. MẶT ĐƯỜNG NHỰA ĐÀ NẴNG LIỀN MẠCH (KHÔNG CÒN LỖI Ô CARO SÁNG-TỐI!) =====
  function buildNhuaDuong(seedVariant) {
    const { c, g } = makeCanvas(S, S);
    // Cùng 1 tông màu nhựa đường chuẩn để ghép hàng trăm ô vẫn phẳng mịn liền mạch!
    px(g, 0, 0, S, S, '#3a3f4b');
    for (let i = 0; i < 18; i++) {
      const rx = Math.floor(hash(i, seedVariant, 31) * 31);
      const ry = Math.floor(hash(seedVariant, i, 37) * 31);
      px(g, rx, ry, 1, 1, i % 2 === 0 ? '#343944' : '#414754');
    }
    return c;
  }

  function buildRoadMark(type) {
    const { c, g } = makeCanvas(S, S);
    g.drawImage(tiles.road[0], 0, 0);
    if (type === 'L') {
      // Vạch đứt trắng phân làn đường Quang Trung (Đông - Tây)
      px(g, 4, 15, 24, 3, '#e2e8f0');
      px(g, 4, 17, 24, 1, '#94a3b8');
    } else if (type === 'V') {
      // Vạch vàng liền phân làn tim đường Nguyễn Thị Minh Khai (Bắc - Nam)
      px(g, 14, 0, 4, 32, '#f59e0b');
      px(g, 15, 0, 2, 32, '#fbbf24');
    } else if (type === 'Z') {
      // Vạch sang đường qua trục Đông - Tây (các thanh trắng nằm NGANG song song chiều xe chạy Quang Trung)
      for (let y = 3; y <= 25; y += 7) {
        px(g, 3, y, 26, 4, '#f1f5f9');
        px(g, 3, y + 3, 26, 1, '#cbd5e1');
      }
    } else if (type === 'W') {
      // Vạch sang đường qua trục Bắc - Nam (các thanh trắng nằm DỌC song song chiều xe chạy Nguyễn Thị Minh Khai!)
      for (let x = 3; x <= 25; x += 7) {
        px(g, x, 3, 4, 26, '#f1f5f9');
        px(g, x + 3, 3, 1, 26, '#cbd5e1');
      }
    }
    return c;
  }

  function buildSimpleFloor(col1, col2) {
    const { c, g } = makeCanvas(S, S);
    px(g, 0, 0, S, S, col1);
    px(g, 0, 0, S, 1, col2);
    px(g, 0, 0, 1, S, col2);
    return c;
  }

  // ===== 2. XE MÁY TAY GA / XE SỐ ĐỖ VỈA HÈ (CHI TIẾT 40x32 PIXEL) =====
  function buildParkedMotorbike(bodyCol, darkCol, orient = 'right') {
    const { c, g } = makeCanvas(40, 32);
    const out = '#181c28';

    g.fillStyle = 'rgba(15, 23, 42, 0.30)';
    g.beginPath();
    g.ellipse(20, 27, 14, 3.5, 0, 0, Math.PI * 2);
    g.fill();

    if (orient === 'left') {
      g.translate(40, 0);
      g.scale(-1, 1);
    }

    // Bánh sau & bánh trước tròn trịa có mâm đúc bạc
    for (const wx of [6, 25]) {
      px(g, wx + 2, 18, 5, 9, out);
      px(g, wx + 1, 19, 7, 7, out);
      px(g, wx, 20, 9, 5, out);
      px(g, wx + 2, 20, 5, 5, '#475569');
      px(g, wx + 3, 21, 3, 3, '#e2e8f0');
    }
    // Ống xả & chân chống
    px(g, 4, 22, 10, 2, '#64748b');
    px(g, 16, 24, 2, 4, out);

    // Đuôi xe & thân xe tay ga bo mượt (kiểu Honda Vision / AirBlade)
    px(g, 5, 14, 15, 6, out);
    px(g, 6, 15, 13, 3, bodyCol);
    px(g, 6, 18, 13, 2, darkCol);
    px(g, 4, 15, 2, 2, '#ef4444'); // Đèn hậu đỏ
    px(g, 3, 17, 2, 3, '#f8fafc'); // Biển số trắng 43-Đà Nẵng

    // Sàn để chân & yếm trước uốn cong
    px(g, 18, 19, 8, 3, out);
    px(g, 19, 20, 6, 1, '#334155');
    px(g, 23, 10, 7, 11, out);
    px(g, 24, 11, 5, 6, bodyCol);
    px(g, 24, 17, 5, 3, '#f1f5f9'); // Mặt nạ mạ bạc
    px(g, 26, 18, 5, 3, bodyCol);   // Dè chắn bùn bánh trước

    // Yên xe 2 tầng êm ái + tay dắt sau
    px(g, 7, 12, 13, 3, out);
    px(g, 8, 12, 11, 2, '#1e293b');
    px(g, 5, 12, 3, 2, '#94a3b8');

    // Đầu đèn pha, ghi-đông & gương chiếu hậu
    px(g, 23, 7, 6, 4, out);
    px(g, 24, 8, 4, 2, bodyCol);
    px(g, 28, 8, 2, 2, '#fef08a'); // Chóa đèn pha
    px(g, 24, 4, 1, 3, out);
    px(g, 23, 3, 3, 2, '#cbd5e1'); // Gương

    return c;
  }

  // ===== 3. XE MÁY ĐANG CHẠY TRÊN PHỐ CÓ NGƯỜI LÁI CHI TIẾT (48x42 PIXEL) =====
  function buildMotorbikeWithRider(bikeCol, bikeDark, jacketCol, jacketDark, helmetCol, orient = 'right') {
    const { c, g } = makeCanvas(48, 42);
    const out = '#181c28';

    if (orient === 'right' || orient === 'left') {
      if (orient === 'left') {
        g.translate(48, 0);
        g.scale(-1, 1);
      }
      // Bóng đổ mềm dưới mặt đường
      g.fillStyle = 'rgba(15, 23, 42, 0.32)';
      g.beginPath();
      g.ellipse(24, 35, 16, 4, 0, 0, Math.PI * 2);
      g.fill();

      // 2 bánh xe tròn trịa có mâm bạc
      for (const wx of [8, 29]) {
        px(g, wx + 2, 26, 6, 10, out);
        px(g, wx + 1, 27, 8, 8, out);
        px(g, wx, 28, 10, 6, out);
        px(g, wx + 2, 28, 6, 6, '#475569');
        px(g, wx + 3, 29, 4, 4, '#e2e8f0');
      }
      px(g, 6, 30, 11, 2, '#64748b'); // Pô xe

      // Thân sau xe tay ga + yếm trước bo cong
      px(g, 7, 21, 17, 7, out);
      px(g, 8, 22, 15, 3, bikeCol);
      px(g, 8, 25, 15, 2, bikeDark);
      px(g, 6, 22, 2, 2, '#ef4444'); // Đèn hậu
      px(g, 22, 26, 8, 3, out);      // Sàn để chân

      px(g, 27, 16, 8, 12, out);
      px(g, 28, 17, 6, 7, bikeCol);
      px(g, 28, 24, 6, 3, '#f8fafc');
      px(g, 30, 25, 6, 3, bikeCol); // Chắn bùn trước

      // Đầu đèn pha & kính chắn gió nhỏ
      px(g, 27, 13, 7, 4, out);
      px(g, 28, 14, 5, 2, bikeCol);
      px(g, 34, 14, 2, 2, '#fef08a');

      // Yên xe
      px(g, 10, 19, 13, 3, out);
      px(g, 11, 20, 11, 2, '#1e293b');

      // NGƯỜI CẦM LÁI TỈ LỆ TỰ NHIÊN (đầu tròn mũ bảo hiểm, lưng áo khoác có bóng, quần jean, giày thể thao)
      // Chân & giày đặt trên sàn xe
      px(g, 18, 20, 6, 8, out);
      px(g, 19, 21, 4, 6, '#1e3a5f');
      px(g, 21, 26, 5, 3, out);
      px(g, 22, 27, 4, 2, '#f8fafc');

      // Thân áo khoác chống nắng / sơ mi + ba lô nhỏ
      px(g, 14, 11, 9, 10, out);
      px(g, 15, 12, 7, 6, jacketCol);
      px(g, 15, 18, 7, 2, jacketDark);
      // Cánh tay vươn tự nhiên ra tay lái
      px(g, 21, 13, 7, 4, out);
      px(g, 21, 14, 6, 2, jacketCol);
      px(g, 27, 14, 2, 2, '#ffdcc2');

      // Đầu tròn & Mũ bảo hiểm 3/4 có kính chắn gió (không còn đầu vuông Lego!)
      px(g, 16, 3, 9, 9, out);
      px(g, 15, 4, 11, 7, out);
      px(g, 18, 7, 7, 4, '#ffdcc2'); // Khuôn mặt
      px(g, 23, 8, 1, 2, out);       // Mắt nhìn đường
      // Vòm mũ bảo hiểm bo tròn có ánh sáng bóng
      px(g, 16, 4, 9, 4, helmetCol);
      px(g, 16, 7, 4, 3, helmetCol);
      px(g, 18, 4, 4, 1, 'rgba(255,255,255,0.45)');
      px(g, 24, 6, 3, 2, '#7dd3fc'); // Kính mũ bảo hiểm

      return c;
    }

    // Hướng dọc (Bắc - Nam trên đường Nguyễn Thị Minh Khai)
    const down = orient === 'down';
    g.fillStyle = 'rgba(15, 23, 42, 0.32)';
    g.beginPath();
    g.ellipse(24, 33, 9, 6, 0, 0, Math.PI * 2);
    g.fill();

    // Bánh xe & thân xe nhìn dọc 2.5D
    px(g, 20, 8, 8, 28, out);
    px(g, 17, 14, 14, 18, out);
    px(g, 18, 15, 12, 16, bikeCol);
    px(g, 14, down ? 22 : 13, 20, 3, out); // Ghi-đông + gương 2 bên
    px(g, 13, down ? 20 : 11, 3, 2, '#cbd5e1');
    px(g, 32, down ? 20 : 11, 3, 2, '#cbd5e1');

    if (down) {
      // Nhìn chính diện xe đang chạy tới: thấy yếm xe chữ V, đèn pha sáng, hai chân người lái & mũ bảo hiểm tròn
      px(g, 17, 13, 14, 9, out);
      px(g, 18, 14, 12, 7, jacketCol);
      px(g, 16, 22, 3, 7, '#1e3a5f'); // Chân phải
      px(g, 29, 22, 3, 7, '#1e3a5f'); // Chân trái
      // Mặt nạ trước xe tay ga + chóa đèn pha
      px(g, 19, 21, 10, 10, out);
      px(g, 20, 22, 8, 8, bikeCol);
      px(g, 21, 23, 6, 3, '#f8fafc');
      px(g, 22, 27, 4, 3, '#fef08a');
      px(g, 22, 31, 4, 6, '#1e293b'); // Lốp trước
      // Đầu & mũ bảo hiểm bo tròn
      px(g, 19, 4, 10, 10, out);
      px(g, 18, 5, 12, 8, out);
      px(g, 20, 9, 8, 4, '#ffdcc2');
      px(g, 21, 10, 2, 2, out);
      px(g, 25, 10, 2, 2, out);
      px(g, 19, 5, 10, 4, helmetCol);
      px(g, 21, 5, 4, 1, 'rgba(255,255,255,0.45)');
    } else {
      // Nhìn từ phía sau xe chạy lên Bắc: thấy lưng áo, mũ bảo hiểm tròn, biển số trắng & đèn hậu đỏ
      px(g, 17, 12, 14, 11, out);
      px(g, 18, 13, 12, 9, jacketCol);
      px(g, 18, 20, 12, 2, jacketDark);
      px(g, 16, 21, 3, 6, '#1e3a5f');
      px(g, 29, 21, 3, 6, '#1e3a5f');
      px(g, 19, 4, 10, 10, out);
      px(g, 18, 5, 12, 8, out);
      px(g, 19, 5, 10, 7, helmetCol);
      px(g, 21, 6, 4, 1, 'rgba(255,255,255,0.4)');
      // Đèn hậu đỏ & biển số trắng phía sau
      px(g, 21, 28, 6, 2, '#ef4444');
      px(g, 21, 30, 6, 4, '#f8fafc');
      px(g, 22, 34, 4, 4, '#1e293b');
    }
    return c;
  }

  // ===== 4. HỌC SINH ĐẠP XE ĐẠP MỀM MẠI (44x40 PIXEL) =====
  function buildBicycleWithStudent(orient = 'left') {
    const { c, g } = makeCanvas(44, 40);
    const out = '#181c28';
    if (orient === 'left') {
      g.translate(44, 0);
      g.scale(-1, 1);
    }
    g.fillStyle = 'rgba(15, 23, 42, 0.25)';
    g.beginPath();
    g.ellipse(22, 34, 14, 3, 0, 0, Math.PI * 2);
    g.fill();

    for (const wx of [7, 26]) {
      px(g, wx + 2, 24, 6, 10, out);
      px(g, wx, 26, 10, 6, out);
      px(g, wx + 2, 26, 6, 6, '#e2e8f0');
      px(g, wx + 4, 28, 2, 2, '#64748b');
    }
    // Khung sườn xe xanh ngọc & giỏ mây trước
    px(g, 12, 23, 17, 3, out);
    px(g, 13, 24, 15, 1, '#14b8a6');
    px(g, 26, 15, 3, 11, out);
    px(g, 29, 16, 6, 6, out);
    px(g, 30, 17, 4, 4, '#d97706');

    // Học sinh áo trắng + khăn quàng đỏ + ba lô xanh + mái tóc tròn
    px(g, 16, 20, 5, 8, out);
    px(g, 17, 21, 3, 6, '#1e3a5f');
    px(g, 14, 11, 9, 10, out);
    px(g, 15, 12, 7, 8, '#ffffff');
    px(g, 11, 13, 4, 7, out);
    px(g, 12, 14, 3, 5, '#2563eb'); // Ba lô
    px(g, 21, 13, 3, 4, '#e63946'); // Khăn quàng đỏ
    px(g, 20, 14, 7, 3, '#ffffff'); // Tay cầm lái
    // Đầu tròn tóc đen
    px(g, 16, 3, 9, 9, out);
    px(g, 15, 4, 11, 7, out);
    px(g, 18, 7, 6, 4, '#ffdcc2');
    px(g, 22, 8, 1, 2, out);
    px(g, 16, 4, 9, 4, '#1e2433');
    px(g, 16, 7, 3, 3, '#1e2433');
    return c;
  }

  function buildParkedBicycle() {
    const { c, g } = makeCanvas(36, 32);
    const out = '#181c28';
    g.fillStyle = 'rgba(15, 23, 42, 0.25)';
    g.beginPath();
    g.ellipse(18, 27, 13, 3, 0, 0, Math.PI * 2);
    g.fill();
    for (const wx of [4, 21]) {
      px(g, wx + 2, 17, 5, 9, out);
      px(g, wx, 19, 9, 5, out);
      px(g, wx + 2, 19, 5, 5, '#e2e8f0');
      px(g, wx + 4, 21, 1, 1, out);
    }
    px(g, 9, 15, 15, 3, out);
    px(g, 10, 16, 13, 1, '#14b8a6');
    px(g, 21, 9, 3, 10, out);
    px(g, 9, 12, 6, 3, out);
    px(g, 24, 10, 7, 6, out);
    px(g, 25, 11, 5, 4, '#d97706');
    return c;
  }

  // ===== 5. Ô TÔ SEDAN / TAXI ĐÀ NẴNG GÓC NHÌN 2.5D CHỈNH CHU (68x42 / 42x64 PIXEL) =====
  function buildCar(bodyMain, bodyTop, bodyDark, isTaxi, orient = 'right') {
    const isHoriz = orient === 'right' || orient === 'left';
    const { c, g } = makeCanvas(isHoriz ? 68 : 42, isHoriz ? 42 : 64);
    const out = '#181c28';

    if (isHoriz) {
      if (orient === 'left') {
        g.translate(68, 0);
        g.scale(-1, 1);
      }
      // Bóng đổ gầm xe mềm mại
      g.fillStyle = 'rgba(15, 23, 42, 0.35)';
      g.beginPath();
      g.ellipse(34, 34, 29, 5.5, 0, 0, Math.PI * 2);
      g.fill();

      // Khối thân dưới Sedan bo mũi khí động học (không vuông góc cạnh!)
      px(g, 6, 18, 56, 13, out);
      px(g, 4, 20, 60, 10, out);
      // Cản trước/sau & gầm tối
      px(g, 5, 26, 58, 3, bodyDark);
      px(g, 6, 19, 56, 7, bodyMain);
      // Viền sáng dọc thân xe (beltline highlight)
      px(g, 8, 19, 50, 2, bodyTop);

      // Mui xe & khoang kính vát chéo 2.5D
      px(g, 16, 9, 34, 10, out);
      px(g, 14, 12, 38, 8, out);
      px(g, 17, 10, 31, 4, bodyTop); // Nóc xe nhìn từ trên xuống!
      // Kính cửa sổ bên hông & kính chắn gió vát nghiêng có vệt phản quang trắng
      px(g, 16, 13, 13, 6, '#334155');
      px(g, 17, 14, 11, 5, '#7dd3fc');
      px(g, 31, 13, 15, 6, '#334155');
      px(g, 32, 14, 13, 5, '#bae6fd');
      px(g, 34, 14, 3, 5, '#e0f2fe'); // Ánh nắng phản chiếu kính
      px(g, 47, 12, 4, 7, '#bae6fd');  // Kính chắn gió trước

      // Tay nắm cửa & gương chiếu hậu
      px(g, 28, 22, 3, 1, bodyDark);
      px(g, 42, 22, 3, 1, bodyDark);
      px(g, 44, 18, 4, 3, out);
      px(g, 45, 19, 2, 1, bodyTop);

      // Mào TAXI trên nóc (nếu là Taxi Mai Linh xanh / Tiên Sa vàng)
      if (isTaxi) {
        px(g, 28, 6, 11, 4, out);
        px(g, 29, 7, 9, 2, '#fde047');
        // Tem sọc caro nhỏ dọc sườn taxi
        for (let tx = 14; tx < 48; tx += 4) {
          px(g, tx, 24, 2, 1, '#fef08a');
        }
      }

      // Đèn pha LED trắng vàng phía trước & cụm đèn hậu đỏ phía sau
      px(g, 60, 21, 4, 3, '#fef08a');
      px(g, 61, 22, 3, 1, '#ffffff');
      px(g, 4, 20, 3, 4, '#ef4444');
      px(g, 5, 21, 2, 2, '#fca5a5');

      // Hốc bánh xe vòm đen & mâm hợp kim 5 chấu
      for (const wx of [12, 45]) {
        px(g, wx, 25, 12, 10, out);
        px(g, wx + 1, 26, 10, 8, '#1e293b');
        px(g, wx + 3, 28, 6, 5, '#cbd5e1');
        px(g, wx + 5, 30, 2, 2, '#475569');
      }
      return c;
    }

    // Hướng chạy dọc (Bắc - Nam trên đường Nguyễn Thị Minh Khai) — chuẩn góc nhìn 2.5D từ trên xuống!
    const down = orient === 'down';
    g.fillStyle = 'rgba(15, 23, 42, 0.35)';
    g.beginPath();
    g.ellipse(21, 34, 15, 26, 0, 0, Math.PI * 2);
    g.fill();

    // Gương chiếu hậu 2 bên
    px(g, 5, down ? 28 : 22, 4, 4, out);
    px(g, 33, down ? 28 : 22, 4, 4, out);

    // Thân xe bo tròn 4 góc
    px(g, 9, 6, 24, 50, out);
    px(g, 8, 9, 26, 44, out);
    px(g, 10, 8, 22, 46, bodyMain);
    px(g, 10, 50, 22, 4, bodyDark);

    // Nóc xe ở giữa + Kính chắn gió trước & Kính sau
    px(g, 11, 16, 20, 28, out);
    if (down) {
      // Đang chạy xuống Nam: Nắp capo phía dưới, kính chắn gió rộng có phản quang, lưới tản nhiệt & 2 đèn pha
      px(g, 12, 17, 18, 5, '#7dd3fc');  // Kính hậu
      px(g, 12, 22, 18, 12, bodyTop);   // Nóc xe
      px(g, 12, 34, 18, 8, '#bae6fd');  // Kính chắn gió lớn
      px(g, 14, 35, 4, 6, '#e0f2fe');   // Vệt bóng kính
      px(g, 12, 43, 18, 8, bodyMain);   // Nắp capo trước
      px(g, 15, 50, 12, 3, '#1e293b');  // Lưới tản nhiệt + biển số trắng
      px(g, 18, 52, 6, 2, '#f8fafc');
      px(g, 10, 49, 4, 3, '#fef08a');   // Đèn pha trái
      px(g, 28, 49, 4, 3, '#fef08a');   // Đèn pha phải
    } else {
      // Đang chạy lên Bắc: Nhìn thấy cốp sau, cụm đèn hậu đỏ ngang & biển số sau
      px(g, 12, 14, 18, 7, '#bae6fd');  // Kính trước
      px(g, 12, 21, 18, 14, bodyTop);   // Nóc xe
      px(g, 12, 35, 18, 7, '#7dd3fc');  // Kính sau
      px(g, 12, 42, 18, 8, bodyMain);   // Cốp sau
      px(g, 10, 49, 6, 3, '#ef4444');   // Đèn hậu trái
      px(g, 26, 49, 6, 3, '#ef4444');   // Đèn hậu phải
      px(g, 18, 50, 6, 3, '#f8fafc');   // Biển số
    }

    if (isTaxi) {
      px(g, 16, 26, 10, 5, out);
      px(g, 17, 27, 8, 3, '#fde047');
    }
    return c;
  }

  // ===== 6. TƯỢNG ĐÀI BÁC HỒ CHÍ MINH UY NGHIÊM HIỀN TỪ TRÊN BỆ ĐÁ HOA CƯƠNG ĐỎ (64x80 PIXEL) =====
  function buildUncleHoMonument() {
    const { c, g } = makeCanvas(64, 80);
    const out = '#181c28';

    // Bóng đổ mềm dưới chân bệ tượng
    g.fillStyle = 'rgba(15, 23, 42, 0.28)';
    g.beginPath();
    g.ellipse(32, 72, 26, 6, 0, 0, Math.PI * 2);
    g.fill();

    // Bậc tam cấp đá xám trắng phía dưới
    px(g, 8, 63, 48, 9, out);
    px(g, 9, 64, 46, 4, '#e2e8f0');
    px(g, 9, 68, 46, 3, '#cbd5e1');

    // Thân bệ đá hoa cương đỏ sẫm (Granite đỏ truyền thống Việt Nam)
    px(g, 14, 40, 36, 25, out);
    px(g, 15, 41, 34, 23, '#881337');
    px(g, 16, 42, 32, 4, '#be123c'); // Gờ sáng đỉnh bệ đá
    px(g, 13, 39, 38, 4, out);
    px(g, 14, 40, 36, 2, '#fda4af');
    // Bảng đồng vàng khắc tên Bác trên thân bệ đá
    px(g, 20, 48, 24, 9, '#451a03');
    px(g, 21, 49, 22, 7, '#fbbf24');
    px(g, 23, 51, 18, 1, '#92400e');
    px(g, 25, 53, 14, 1, '#92400e');

    // 2 Chậu hoa sen / cúc vàng rực rỡ đặt hai bên bậc tam cấp
    for (const fx of [7, 45]) {
      px(g, fx + 1, 57, 10, 8, out);
      px(g, fx + 2, 58, 8, 6, '#b45309'); // Chậu gốm đỏ
      px(g, fx, 51, 12, 7, '#15803d');     // Lá xanh
      px(g, fx + 1, 49, 4, 4, '#facc15');  // Hoa cúc vàng
      px(g, fx + 6, 48, 4, 4, '#ef4444');  // Hoa đỏ
      px(g, fx + 4, 52, 4, 3, '#fde047');
    }

    // TƯỢNG BÁC HỒ CHÍ MINH (chất liệu thạch cao trắng ngà / đồng sáng trang trọng, mặc áo đại cán Kaki, giơ tay phải vẫy chào các cháu học sinh!)
    const bronzeLight = '#fef3c7';
    const bronzeMain = '#fde68a';
    const bronzeShade = '#d97706';

    // Thân áo kaki đứng trang nghiêm
    px(g, 21, 19, 21, 21, out);
    px(g, 22, 20, 19, 19, bronzeMain);
    px(g, 22, 20, 9, 18, bronzeLight); // Ánh nắng chiếu vai phải
    px(g, 36, 24, 5, 15, bronzeShade); // Đổ bóng tà áo
    // Cổ áo đại cán & hàng cúc giữa ngực
    px(g, 28, 20, 7, 3, bronzeShade);
    px(g, 31, 23, 2, 14, bronzeShade);
    // Túi áo ngực
    px(g, 24, 25, 5, 4, bronzeShade);
    px(g, 25, 26, 3, 3, bronzeLight);

    // Cánh tay phải Bác Hồ giơ cao vẫy chào thân thương!
    px(g, 16, 11, 7, 13, out);
    px(g, 17, 12, 5, 11, bronzeLight);
    px(g, 17, 8, 5, 5, out);
    px(g, 18, 9, 3, 4, '#fffbeb'); // Bàn tay vẫy chào

    // Cánh tay trái buông tự nhiên bên hông
    px(g, 40, 21, 5, 14, out);
    px(g, 41, 22, 3, 11, bronzeMain);

    // Đầu Bác Hồ: Vầng trán cao rộng, mái tóc bạc trắng hai bên thái dương, đôi mắt hiền từ & chòm râu bạc dài trước ngực!
    px(g, 24, 4, 15, 16, out);
    px(g, 23, 6, 17, 11, out);
    // Tóc bạc trắng phía trên & hai bên mai
    px(g, 24, 5, 15, 4, '#ffffff');
    px(g, 24, 8, 3, 6, '#f8fafc');
    px(g, 36, 8, 3, 6, '#f1f5f9');
    // Vầng trán cao & khuôn mặt hiền hậu
    px(g, 26, 7, 11, 10, bronzeLight);
    px(g, 28, 11, 2, 2, '#78350f'); // Đôi mắt hiền từ
    px(g, 33, 11, 2, 2, '#78350f');
    // Chòm râu bạc dài đặc trưng của Bác Hồ rủ xuống cổ áo!
    px(g, 27, 15, 9, 3, '#ffffff');
    px(g, 28, 18, 7, 4, '#f8fafc');
    px(g, 29, 22, 5, 3, '#e2e8f0');

    return c;
  }

  function buildPlayerFrame() {
    const { c, g } = makeCanvas(32, 36);
    px(g, 10, 6, 12, 24, '#f8fafc');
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

  const motorbikes = {
    parked: {
      '#d62828': buildParkedMotorbike('#e11d48', '#9f1239', 'right'),
      '#2a9d8f': buildParkedMotorbike('#0d9488', '#115e59', 'left'),
      '#264653': buildParkedMotorbike('#2563eb', '#1e40af', 'left'),
      '#e9c46a': buildParkedMotorbike('#f59e0b', '#b45309', 'right')
    },
    moving: [
      {
        right: buildMotorbikeWithRider('#e11d48', '#9f1239', '#3b82f6', '#1d4ed8', '#f8fafc', 'right'),
        left: buildMotorbikeWithRider('#e11d48', '#9f1239', '#3b82f6', '#1d4ed8', '#f8fafc', 'left'),
        down: buildMotorbikeWithRider('#e11d48', '#9f1239', '#3b82f6', '#1d4ed8', '#f8fafc', 'down'),
        up: buildMotorbikeWithRider('#e11d48', '#9f1239', '#3b82f6', '#1d4ed8', '#f8fafc', 'up')
      },
      {
        right: buildMotorbikeWithRider('#0d9488', '#115e59', '#f59e0b', '#b45309', '#1e293b', 'right'),
        left: buildMotorbikeWithRider('#0d9488', '#115e59', '#f59e0b', '#b45309', '#1e293b', 'left'),
        down: buildMotorbikeWithRider('#0d9488', '#115e59', '#f59e0b', '#b45309', '#1e293b', 'down'),
        up: buildMotorbikeWithRider('#0d9488', '#115e59', '#f59e0b', '#b45309', '#1e293b', 'up')
      },
      {
        right: buildMotorbikeWithRider('#1d4ed8', '#1e3a8a', '#f8fafc', '#cbd5e1', '#ef4444', 'right'),
        left: buildMotorbikeWithRider('#1d4ed8', '#1e3a8a', '#f8fafc', '#cbd5e1', '#ef4444', 'left'),
        down: buildMotorbikeWithRider('#1d4ed8', '#1e3a8a', '#f8fafc', '#cbd5e1', '#ef4444', 'down'),
        up: buildMotorbikeWithRider('#1d4ed8', '#1e3a8a', '#f8fafc', '#cbd5e1', '#ef4444', 'up')
      },
      {
        right: buildMotorbikeWithRider('#475569', '#334155', '#10b981', '#047857', '#fde047', 'right'),
        left: buildMotorbikeWithRider('#475569', '#334155', '#10b981', '#047857', '#fde047', 'left'),
        down: buildMotorbikeWithRider('#475569', '#334155', '#10b981', '#047857', '#fde047', 'down'),
        up: buildMotorbikeWithRider('#475569', '#334155', '#10b981', '#047857', '#fde047', 'up')
      }
    ],
    bicycles: {
      right: buildBicycleWithStudent('right'),
      left: buildBicycleWithStudent('left')
    },
    cars: [
      // Taxi Mai Linh xanh lá đặc trưng Đà Nẵng
      {
        right: buildCar('#16a34a', '#4ade80', '#14532d', true, 'right'),
        left: buildCar('#16a34a', '#4ade80', '#14532d', true, 'left'),
        down: buildCar('#16a34a', '#4ade80', '#14532d', true, 'down'),
        up: buildCar('#16a34a', '#4ade80', '#14532d', true, 'up')
      },
      // Taxi Tiên Sa màu vàng đặc trưng Đà Nẵng!
      {
        right: buildCar('#eab308', '#fde047', '#854d0e', true, 'right'),
        left: buildCar('#eab308', '#fde047', '#854d0e', true, 'left'),
        down: buildCar('#eab308', '#fde047', '#854d0e', true, 'down'),
        up: buildCar('#eab308', '#fde047', '#854d0e', true, 'up')
      },
      // Ô tô gia đình Sedan trắng bạc hiện đại
      {
        right: buildCar('#cbd5e1', '#f8fafc', '#475569', false, 'right'),
        left: buildCar('#cbd5e1', '#f8fafc', '#475569', false, 'left'),
        down: buildCar('#cbd5e1', '#f8fafc', '#475569', false, 'down'),
        up: buildCar('#cbd5e1', '#f8fafc', '#475569', false, 'up')
      }
    ]
  };

  const playerFrames = { down: [buildPlayerFrame()], up: [buildPlayerFrame()], left: [buildPlayerFrame()], right: [buildPlayerFrame()] };

  return { tiles, parkedBicycle, uncleHoStatue, motorbikes, playerFrames };
})();
