// Bộ vẽ đồ họa Pixel Art chỉnh chu cao cấp:
// 1. Nội thất trong nhà 100% đúng vật thể (Ghế Sofa nệm xanh xám, bàn trà gỗ, Tivi treo tường, Giường đôi có gối chăn, Bàn học mở sách)
// 2. Đường phố Đà Nẵng phẳng mịn liền mạch, vạch sang đường ngang/dọc chuẩn thực tế + vạch dừng trắng trước đèn đỏ
// 3. Biển tên đường chuẩn quy chuẩn Đà Nẵng (cột sắt sọc trắng-đỏ + bảng xanh dương viền trắng bo góc, không đè cây/đèn đỏ)
// 4. Kiến trúc nhà phố Hải Châu - Đà Nẵng có ban công lan can sắt & giàn hoa giấy rủ xuống
// 5. Lễ đài sân trường liền mạch với Tượng Bác Hồ Chí Minh & Cột Cờ Đỏ Sao Vàng Việt Nam tung bay
window.GameRenderer = (() => {
  const { TILE_SIZE, VIEW_WIDTH, VIEW_HEIGHT } = window.GameConfig;
  const S = TILE_SIZE;

  const petals = Array.from({ length: 18 }, () => ({
    x: Math.random() * VIEW_WIDTH,
    y: Math.random() * VIEW_HEIGHT,
    vx: -9 - Math.random() * 14,
    vy: 9 + Math.random() * 12,
    size: 2.5 + Math.random() * 2,
    phase: Math.random() * Math.PI * 2,
    color: Math.random() > 0.35 ? '#ff5c93' : '#ff99bb'
  }));

  const trafficVehicles = [
    { type: 'bike', laneIdx: 0, pos: 6 * S, speed: 84, variant: 0 },
    { type: 'car', laneIdx: 0, pos: 28 * S, speed: 74, variant: 0 },
    { type: 'bike', laneIdx: 0, pos: 62 * S, speed: 82, variant: 2 },
    { type: 'bike', laneIdx: 1, pos: 68 * S, speed: 80, variant: 1 },
    { type: 'car', laneIdx: 1, pos: 42 * S, speed: 72, variant: 1 },
    { type: 'bike', laneIdx: 1, pos: 18 * S, speed: 78, variant: 3 },
    { type: 'bike', laneIdx: 2, pos: 5 * S, speed: 76, variant: 2 },
    { type: 'car', laneIdx: 2, pos: 19 * S, speed: 68, variant: 2 },
    { type: 'bike', laneIdx: 2, pos: 36 * S, speed: 80, variant: 0 },
    { type: 'bike', laneIdx: 3, pos: 40 * S, speed: 78, variant: 1 },
    { type: 'bike', laneIdx: 3, pos: 14 * S, speed: 75, variant: 3 },
    { type: 'bicycle', laneIdx: 4, pos: 46 * S, speed: 46, variant: 0 },
    { type: 'bicycle', laneIdx: 4, pos: 30 * S, speed: 44, variant: 0 }
  ];

  function getTrafficLight(time) {
    const cycle = time % 14;
    if (cycle < 5.5) return { x: 'green', y: 'red' };
    if (cycle < 7.0) return { x: 'yellow', y: 'red' };
    if (cycle < 12.5) return { x: 'red', y: 'green' };
    return { x: 'red', y: 'yellow' };
  }

  function updateTraffic(map, dt, time) {
    if (!map.trafficLanes) return;
    const lights = getTrafficLight(time);
    const maxW = map.layout[0].length * S;
    const maxH = map.layout.length * S;

    for (const v of trafficVehicles) {
      const lane = map.trafficLanes[v.laneIdx];
      if (!lane) continue;
      const light = lane.axis === 'x' ? lights.x : lights.y;
      const stopCoord = lane.stopTile * S;

      let shouldStop = false;
      if (light !== 'green') {
        const distToStop = (stopCoord - v.pos) * lane.dir;
        if (distToStop > 0 && distToStop < 48) shouldStop = true;
      }

      if (!shouldStop) {
        v.pos += lane.dir * v.speed * dt;
        const limit = lane.axis === 'x' ? maxW : maxH;
        if (lane.dir > 0 && v.pos > limit + S * 2) v.pos = -S * 2;
        if (lane.dir < 0 && v.pos < -S * 2) v.pos = limit + S * 2;
      }
    }
  }

  function updatePetals(dt) {
    for (const p of petals) {
      p.phase += dt * 2.4;
      p.x += (p.vx + Math.sin(p.phase) * 8) * dt;
      p.y += p.vy * dt;
      if (p.y > VIEW_HEIGHT + 8) {
        p.y = -8;
        p.x = Math.random() * VIEW_WIDTH;
      }
      if (p.x < -8) p.x = VIEW_WIDTH + 8;
    }
  }

  function isRoadChar(ch) {
    return ch === 'R' || ch === 'L' || ch === 'V' || ch === 'Z' || ch === 'W';
  }

  // ===== TƯỜNG TRONG NHÀ 2.5D LIỀN MẠCH =====
  function drawIndoorWall(ctx, map, gx, gy) {
    const A = window.GameAssets;
    const x = gx * S;
    const y = gy * S;
    const up = map.layout[gy - 1]?.[gx];
    const dn = map.layout[gy + 1]?.[gx];
    const lt = map.layout[gy]?.[gx - 1];
    const rt = map.layout[gy]?.[gx + 1];

    const isHorizontalWallRun = lt === 'w' || rt === 'w';
    if (isHorizontalWallRun && dn && dn !== 'w' && dn !== 'd') {
      if (!A.drawSlice(ctx, 'room_builder', 1 * 32, 7 * 32, 32, 32, x, y, S, S)) {
        ctx.fillStyle = '#efe0b9';
        ctx.fillRect(x, y, S, S);
      }
      ctx.fillStyle = 'rgba(15, 23, 42, 0.12)';
      ctx.fillRect(x, y + S, S, 4);
      return;
    }

    ctx.fillStyle = '#2d3348';
    ctx.fillRect(x, y, S, S);
    ctx.fillStyle = '#525c7a';
    if (up && up !== 'w') ctx.fillRect(x, y, S, 3);
    if (dn && dn !== 'w') ctx.fillRect(x, y + S - 4, S, 4);
    if (lt && lt !== 'w') {
      ctx.fillRect(x, y, 3, S);
      ctx.fillStyle = '#d6ccb8';
      ctx.fillRect(x, y, 1, S);
    }
    if (rt && rt !== 'w') {
      ctx.fillStyle = '#525c7a';
      ctx.fillRect(x + S - 3, y, 3, S);
      ctx.fillStyle = '#d6ccb8';
      ctx.fillRect(x + S - 1, y, 1, S);
    }
  }

  // ===== TƯỜNG ĐÁ CAINOS NỐI LIỀN MẠCH =====
  function drawSmartFence(ctx, map, gx, gy) {
    const A = window.GameAssets;
    const x = gx * S;
    const y = gy * S;
    const up = map.layout[gy - 1]?.[gx] === 'P';
    const dn = map.layout[gy + 1]?.[gx] === 'P';
    const lt = map.layout[gy]?.[gx - 1] === 'P';
    const rt = map.layout[gy]?.[gx + 1] === 'P';

    if ((lt || rt) && !up && !dn) {
      const wallCol = (gx % 4) * 32;
      if (A.drawSlice(ctx, 'cainos_wall', 32 + wallCol, 192, 32, 48, x, y - 4, S, S + 4)) return;
    }

    if ((up || dn) && !lt && !rt) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.18)';
      ctx.fillRect(x + 19, y, 5, S);
      if (A.drawSlice(ctx, 'cainos_wall', 288, 32 + (gy % 3) * 32, 16, 32, x + 8, y, 16, S)) return;
    }

    A.drawSlice(ctx, 'cainos_props', 32, 18, 39, 46, x + 1, y - 8, 30, 38);
  }

  // ===== LỚP 1: NỀN SÀN & ĐƯỜNG NHỰA LIỀN MẠCH (KHÔNG CÒN CARO HAY LỖI ĐÁ CẮT Ô!) =====
  function drawBaseTile(ctx, map, ch, gx, gy, time) {
    const { tiles } = window.GameSprites;
    const A = window.GameAssets;
    const x = gx * S;
    const y = gy * S;
    const v2 = (gx * 7 + gy * 13) & 1;
    const v4x = (gx * 3 + gy * 5) & 3;
    const v4y = (gx * 7 + gy * 2) & 3;

    if (ch === 'w') {
      drawIndoorWall(ctx, map, gx, gy);
      return;
    }

    if (ch === ',') {
      if (!A.drawSlice(ctx, 'cainos_grass', 128 + v4x * 32, v4y * 32, 32, 32, x, y, S, S)) {
        ctx.fillStyle = '#658c38';
        ctx.fillRect(x, y, S, S);
      }
      return;
    }

    // SỬA TRIỆT ĐỂ LỖI ẢNH 4: 'q', 'A', 'F' ngoài sân trường đều lót CÙNG 1 NỀN ĐÁ XÁM PHẲNG LIỀN MẠCH (sx=192, sy=32 trong cainos_stone — ô tâm không có viền nâu cắt ô!)
    if (ch === 'q' || (!map.isIndoor && (ch === 'A' || ch === 'F'))) {
      if (!A.drawSlice(ctx, 'cainos_stone', 192, 32, 32, 32, x, y, S, S)) {
        ctx.drawImage(tiles.viaHe[v2], x, y);
      }
      // Viền bo nhẹ phân cách giữa đại lộ đá 'q' và gạch sân trường 'f'
      const lt = map.layout[gy]?.[gx - 1];
      const rt = map.layout[gy]?.[gx + 1];
      if (lt === 'f' || lt === ',') {
        ctx.fillStyle = '#6b7068';
        ctx.fillRect(x, y, 2, S);
      }
      if (rt === 'f' || rt === ',') {
        ctx.fillStyle = '#6b7068';
        ctx.fillRect(x + S - 2, y, 2, S);
      }
      drawTileProps(ctx, map, ch, x, y, gx, gy, time);
      return;
    }

    if (ch === 'f' || ch === 'b' || ch === 'k' || ch === 'c' || ch === 'v' || ch === 'u' || ch === 'd' || ch === 'x' || ch === 'r' || ch === 't') {
      if (map.floorStyle === 'herringbone') {
        A.drawSlice(ctx, 'room_builder', (11 + v2) * 32, 13 * 32, 32, 32, x, y, S, S);
      } else if (map.floorStyle === 'wood_classroom') {
        A.drawSlice(ctx, 'room_builder', (14 + v2) * 32, 7 * 32, 32, 32, x, y, S, S);
      } else if (map.id === 'home' && gx >= 1 && gx <= 6 && gy >= 2 && gy <= 6) {
        A.drawSlice(ctx, 'room_builder', (11 + v2) * 32, 13 * 32, 32, 32, x, y, S, S);
      } else {
        A.drawSlice(ctx, 'room_builder', (11 + v2) * 32, 7 * 32, 32, 32, x, y, S, S);
      }
    } else if (ch === 'y' || ch === 'g') {
      A.drawSlice(ctx, 'room_builder', (11 + v2) * 32, 5 * 32, 32, 32, x, y, S, S);
    } else if (ch === 'a' || ch === 'E' || ch === 'G') {
      A.drawSlice(ctx, 'room_builder', (11 + v2) * 32, 11 * 32, 32, 32, x, y, S, S);
    } else if (ch === 'R') {
      ctx.drawImage(tiles.road[v2], x, y);
      // Vẽ vạch dừng trắng (Stop line) trước vạch ngựa vằn tại ngã tư cho giống đường phố thật!
      if (!map.isIndoor) {
        if (gx === 50 && (gy === 26 || gy === 27 || gy === 28 || gy === 29 || gy === 30)) {
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(x + S - 5, y, 4, S);
        } else if (gx === 58 && (gy >= 26 && gy <= 30)) {
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(x + 1, y, 4, S);
        } else if (gy === 24 && (gx >= 52 && gx <= 56)) {
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(x, y + S - 5, S, 4);
        } else if (gy === 32 && (gx >= 52 && gx <= 56)) {
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(x, y + 1, S, 4);
        }
      }
    } else if (ch === 'L') {
      ctx.drawImage(tiles.roadL, x, y);
    } else if (ch === 'V') {
      ctx.drawImage(tiles.roadV, x, y);
    } else if (ch === 'Z') {
      ctx.drawImage(tiles.roadZ, x, y);
    } else if (ch === 'W') {
      ctx.drawImage(tiles.roadW, x, y);
    } else if (ch === 's' || ch === 'T' || ch === 'O' || ch === 'C' || ch === 'K') {
      if (!map.isIndoor && ch === 'T' && gx >= 4 && gx <= 31 && gy >= 8 && gy <= 18) {
        A.drawSlice(ctx, 'cainos_grass', v4x * 32, v4y * 32, 32, 32, x, y, S, S);
      } else if (!map.isIndoor && ch === 'O' && gx === 17 && gy === 8) {
        A.drawSlice(ctx, 'cainos_stone', 192, 32, 32, 32, x, y, S, S);
      } else {
        A.drawSlice(ctx, 'room_builder', (14 + v2) * 32, 7 * 32, 32, 32, x, y, S, S);
      }

      // Bó vỉa hè sơn vạch trắng-đỏ tại góc ngã tư hoặc bê tông sáng dọc đường phố Đà Nẵng!
      const up = map.layout[gy - 1]?.[gx];
      const dn = map.layout[gy + 1]?.[gx];
      const lt = map.layout[gy]?.[gx - 1];
      const rt = map.layout[gy]?.[gx + 1];
      const nearCorner = gx >= 48 && gx <= 60 && gy >= 23 && gy <= 33;
      const curbLight = nearCorner && (gx + gy) % 2 === 0 ? '#ef4444' : '#f1f5f9';

      if (isRoadChar(dn)) {
        ctx.fillStyle = curbLight;
        ctx.fillRect(x, y + S - 5, S, 3);
        ctx.fillStyle = '#475569';
        ctx.fillRect(x, y + S - 2, S, 2);
      }
      if (isRoadChar(up)) {
        ctx.fillStyle = curbLight;
        ctx.fillRect(x, y, S, 3);
      }
      if (isRoadChar(rt)) {
        ctx.fillStyle = curbLight;
        ctx.fillRect(x + S - 4, y, 3, S);
        ctx.fillStyle = '#475569';
        ctx.fillRect(x + S - 1, y, 1, S);
      }
      if (isRoadChar(lt)) {
        ctx.fillStyle = curbLight;
        ctx.fillRect(x, y, 3, S);
      }
    } else if (ch === 'P') {
      if (map.isIndoor) {
        A.drawSlice(ctx, 'room_builder', (11 + v2) * 32, 5 * 32, 32, 32, x, y, S, S);
      } else {
        A.drawSlice(ctx, 'cainos_grass', v4x * 32, v4y * 32, 32, 32, x, y, S, S);
      }
      drawSmartFence(ctx, map, gx, gy);
      return;
    } else if (ch === 'H' || ch === 'Q' || ch === 'S' || ch === 'B' || ch === 'M' || ch === 'N') {
      A.drawSlice(ctx, 'room_builder', (14 + v2) * 32, 7 * 32, 32, 32, x, y, S, S);
      return;
    }

    drawTileProps(ctx, map, ch, x, y, gx, gy, time);
  }

  // ===== LỚP 2: VẼ BẢNG TIN HIỆN ĐẠI, TƯỢNG BÁC HỒ CHÍ MINH & LÁ CỜ ĐỎ SAO VÀNG VIỆT NAM =====
  function drawVietnameseStar(ctx, cx, cy, outerR, innerR) {
    ctx.fillStyle = '#ffff00';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = -Math.PI / 2 + (i * Math.PI) / 5;
      const px = cx + Math.cos(angle) * r;
      const py = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  function drawTileProps(ctx, map, ch, x, y, gx, gy, time) {
    const A = window.GameAssets;

    switch (ch) {
      case 'd': {
        if (map.isIndoor) {
          if (gy <= 6) {
            // Lối thông phòng phẳng mịn lát gỗ ấm áp
            ctx.fillStyle = '#b07d4f';
            ctx.fillRect(x + 6, y, 20, S);
            ctx.fillStyle = '#d4a373';
            ctx.fillRect(x + 9, y, 14, S);
          } else {
            const upTile = map.layout[gy - 1]?.[gx];
            if (upTile !== 'd') {
              A.drawSlice(ctx, 'interiors', 224, 276, 32, 44, x, y + 6, S, S * 1.6);
            }
          }
        }
        break;
      }

      case 'x':
        ctx.drawImage(window.GameSprites.parkedBicycle, x - 2, y);
        break;

      case 'g':
        A.drawSlice(ctx, 'interiors', 334, 1426, 36, 62, x + 2, y - 14, 28, 44);
        break;

      case 'T': {
        const treeIdx = (gx + gy) % 3;
        const treeSlices = [
          [24, 100, 113, 53],
          [161, 98, 95, 55],
          [295, 98, 83, 53]
        ];
        const [sx, sy, sw, sh] = treeSlices[treeIdx];
        A.drawSlice(ctx, 'cainos_plant', sx, sy, sw, sh, x - 20, y - 6, 72, 40);
        break;
      }

      case 'G':
        A.drawSlice(ctx, 'cainos_plant', 216, 185, 50, 44, x - 4, y - 4, 40, 36);
        A.drawSlice(ctx, 'serene_outside', 49, 82, 14, 13, x + 8, y + 4, 16, 15);
        break;

      case 'E':
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.fillRect(x + 12, y + 26, 12, 4);
        ctx.fillStyle = '#181c28';
        ctx.fillRect(x + 12, y + 2, 8, 27);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(x + 13, y + 3, 6, 25);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x + 11, y + 14, 10, 7);
        break;

      case 'C': {
        A.drawSlice(ctx, 'serene_inside', 64, 240, 16, 16, x - 5, y + 7, 16, 18);
        A.drawSlice(ctx, 'serene_inside', 96, 240, 16, 16, x + 21, y + 7, 16, 18);
        A.drawSlice(ctx, 'serene_inside', 32, 224, 32, 32, x + 4, y + 5, 24, 24);
        const foodChoices = ['food_coffee', 'food_boba', 'food_egg', 'food_coke', 'food_matcha'];
        const f1 = foodChoices[(gx + gy) % foodChoices.length];
        const f2 = foodChoices[(gx * 3 + gy) % foodChoices.length];
        A.drawIcon(ctx, f1, x + 6, y + 5, 11, 11);
        A.drawIcon(ctx, f2, x + 15, y + 7, 11, 11);
        break;
      }

      case 'K':
        A.drawSlice(ctx, 'interiors', 242, 1236, 56, 44, x - 4, y - 4, 40, 34);
        A.drawIcon(ctx, 'food_coffee', x + 8, y - 2, 14, 14);
        break;

      case 'O': {
        // SỬA TRIỆT ĐỂ LỖI ẢNH 3 & 4: Thay biển gỗ cổ trang EAST bằng Bảng tin kính khung nhôm / xanh hiện đại Việt Nam!
        ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
        ctx.fillRect(x + 3, y + 26, 26, 4);
        ctx.fillStyle = '#181c28';
        ctx.fillRect(x + 5, y + 16, 3, 13);
        ctx.fillRect(x + 24, y + 16, 3, 13);
        // Mái che đỏ & khung bảng tin xanh dương kính sáng
        ctx.fillStyle = '#181c28';
        ctx.fillRect(x + 1, y + 1, 30, 19);
        ctx.fillStyle = '#b91c1c';
        ctx.fillRect(x + 2, y + 2, 28, 4);
        ctx.fillStyle = '#1e40af';
        ctx.fillRect(x + 3, y + 6, 26, 13);
        // Các tờ giấy thông báo ghim bên trong
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + 5, y + 8, 9, 9);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(x + 16, y + 8, 11, 5);
        ctx.fillStyle = '#bae6fd';
        ctx.fillRect(x + 16, y + 14, 8, 3);
        break;
      }

      case 'A': {
        // LỄ ĐÀI SÂN TRƯỜNG & TƯỢNG ĐÀI BÁC HỒ CHÍ MINH UY NGHIÊM HIỀN TỪ!
        // Thảm lễ đài đá hoa cương xám sáng viền đỏ trải liền qua cả Tượng Bác Hồ (gx=17) & Cột Cờ (gx=18)
        ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
        ctx.fillRect(x - 20, y - 6, 108, 46);
        ctx.fillStyle = '#991b1b';
        ctx.fillRect(x - 22, y - 8, 108, 46);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(x - 19, y - 5, 102, 40);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x - 16, y - 2, 96, 34);
        // Vẽ Tượng Bác Hồ Chí Minh từ GameSprites (64x80)
        ctx.drawImage(window.GameSprites.uncleHoStatue, x - 16, y - 46);
        break;
      }

      case 'F': {
        // CỘT CỜ TỔ QUỐC CAO UY NGHIÊM & LÁ CỜ ĐỎ SAO VÀNG VIỆT NAM TUNG BAY TRONG GIÓ!
        // Bệ đá 2 tầng dưới chân cột cờ
        ctx.fillStyle = '#181c28';
        ctx.fillRect(x + 6, y + 15, 22, 13);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(x + 7, y + 16, 20, 6);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(x + 7, y + 22, 20, 5);
        ctx.fillStyle = '#991b1b';
        ctx.fillRect(x + 10, y + 12, 14, 4);

        // Thân cột cờ inox sáng bóng cao vút + quả châu vàng trên đỉnh
        ctx.fillStyle = '#181c28';
        ctx.fillRect(x + 15, y - 48, 5, 62);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x + 16, y - 47, 2, 60);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(x + 18, y - 47, 1, 60);
        // Quả cầu vàng trên đỉnh cột cờ
        ctx.fillStyle = '#181c28';
        ctx.fillRect(x + 14, y - 53, 7, 6);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(x + 15, y - 52, 5, 4);

        // Lá Cờ Đỏ Sao Vàng Việt Nam (34x22px) uốn lượn 7 nhịp sóng mềm mại + Ngôi sao vàng 5 cánh chuẩn ở chính giữa!
        const flagX = x + 20;
        const flagY = y - 47;
        const flagW = 34;
        const flagH = 22;
        const t = (time || 0) * 4.5;

        for (let i = 0; i < flagW; i++) {
          const waveY = Math.sin(t - i * 0.22) * (1.8 * (i / flagW));
          const shade = Math.cos(t - i * 0.22) > 0.35 ? '#ef233c' : Math.cos(t - i * 0.22) < -0.35 ? '#b91c1c' : '#da251d';
          ctx.fillStyle = '#181c28';
          ctx.fillRect(flagX + i, Math.round(flagY + waveY) - 1, 1, flagH + 2);
          ctx.fillStyle = shade;
          ctx.fillRect(flagX + i, Math.round(flagY + waveY), 1, flagH);
        }
        // Viền trái & phải lá cờ
        const rightWave = Math.round(Math.sin(t - (flagW - 1) * 0.22) * 1.8);
        ctx.fillStyle = '#181c28';
        ctx.fillRect(flagX + flagW, flagY + rightWave, 1, flagH);

        // Ngôi sao vàng 5 cánh rực rỡ ở tâm lá cờ (nhấp nhô theo sóng cờ!)
        const midWave = Math.sin(t - (flagW * 0.48) * 0.22) * 0.9;
        drawVietnameseStar(ctx, flagX + flagW * 0.48, flagY + flagH * 0.5 + midWave, 6.2, 2.5);
        break;
      }
    }
  }

  function drawRugs(ctx, map) {
    if (!map.rugs) return;
    const A = window.GameAssets;
    for (const r of map.rugs) {
      const dx = r.x * S;
      const dy = r.y * S;
      const dw = r.w * S;
      const dh = r.h * S;
      if (r.type === 'red_gold') {
        A.drawSlice(ctx, 'interiors', 228, 488, 120, 80, dx, dy, dw, dh);
      } else if (r.type === 'blue_bed') {
        A.drawSlice(ctx, 'interiors', 424, 356, 80, 120, dx, dy, dw, dh);
      } else if (r.type === 'green_school') {
        A.drawSlice(ctx, 'interiors', 96, 1348, 96, 56, dx, dy, dw, dh);
      }
    }
  }

  // ===== NỘI THẤT ĐA Ô ĐÃ KIỂM CHỨNG 100% BẰNG LƯỚI TỌA ĐỘ TRỰC QUAN =====
  function drawFurnitureItem(ctx, f) {
    const A = window.GameAssets;
    const dx = f.x * S;
    const dy = f.y * S;
    const dw = f.w * S;
    const dh = f.h * S;

    switch (f.kind) {
      case 'bed_cozy':
        // Giường đơn/đôi có thành đầu giường, gối trắng & chăn sọc xanh nguyên vẹn 100% (Serene Village Inside 0, 288, 32, 32)
        A.drawSlice(ctx, 'serene_inside', 0, 288, 32, 32, dx, dy, dw, dh);
        break;
      case 'nightstand_lamp':
        // Tủ đầu giường gỗ (sx=2, sy=1780, sw=30, sh=44) + Đèn ngủ chao kem ấm áp (sx=484, sy=1840, sw=24, sh=40)
        A.drawSlice(ctx, 'interiors', 2, 1780, 30, 44, dx, dy + 8, dw, dh - 6);
        A.drawSlice(ctx, 'interiors', 484, 1840, 24, 40, dx + 3, dy - 10, 22, 30);
        break;
      case 'desk_student_home':
        // Bàn học gỗ có sách vở mở sẵn & ống bút (sx=242, sy=1236, sw=56, sh=44) + ghế gỗ (sx=322, sy=1058, sw=26, sh=42)
        A.drawSlice(ctx, 'interiors', 242, 1236, 56, 44, dx, dy, dw, dh);
        A.drawSlice(ctx, 'interiors', 322, 1058, 26, 42, dx + 18, dy + 22, 24, 34);
        break;
      case 'wardrobe_wood':
        // Tủ quần áo 2 cánh gỗ cao (sx=228, sy=1544, sw=54, sh=78)
        A.drawSlice(ctx, 'interiors', 228, 1544, 54, 78, dx, dy, dw, dh);
        break;
      case 'tv_credenza':
        // Tủ kệ Tivi gỗ thấp gọn gàng (sx=160, sy=1768, sw=64, sh=44)
        A.drawSlice(ctx, 'interiors', 160, 1768, 64, 44, dx, dy, dw, dh);
        break;
      case 'bookshelf_compact':
        // Kệ sách gỗ 2 tầng đầy sách màu (sx=160, sy=448, sw=64, sh=64)
        A.drawSlice(ctx, 'interiors', 160, 448, 64, 64, dx, dy, dw, dh);
        break;
      case 'sofa_real':
        // GHẾ SOFA NỆM XANH-XÁM 3 CHỖ NGỒI THẬT 100% (sx=32, sy=2336, sw=96, sh=62 trong part3!)
        A.drawSlice(ctx, 'interiors', 32, 2336, 96, 62, dx, dy, dw, dh);
        break;
      case 'coffee_table_real':
        // BÀN TRÀ GỖ BO GÓC THẬT 100% (sx=234, sy=432, sw=76, sh=42 trong part0!) + tách trà & bánh dâu
        A.drawSlice(ctx, 'interiors', 234, 432, 76, 42, dx, dy, dw, dh);
        A.drawIcon(ctx, 'food_tea', dx + 10, dy + 4, 14, 14);
        A.drawIcon(ctx, 'food_cake', dx + dw - 24, dy + 4, 14, 14);
        break;
      case 'fridge_double':
        // Tủ lạnh đôi trắng hiện đại (sx=64, sy=592, sw=86, sh=64)
        A.drawSlice(ctx, 'interiors', 64, 592, 86, 64, dx, dy, dw, dh);
        break;
      case 'stove_modern':
        // Bếp nấu + lò nướng gia đình (sx=384, sy=2592, sw=64, sh=80)
        A.drawSlice(ctx, 'interiors', 384, 2592, 64, 80, dx, dy, dw, dh);
        break;
      case 'dining_set_food':
        // Bàn ăn gỗ ấm (sx=186, sy=322, sw=76, sh=74) + ghế gỗ + đĩa trứng ốp la & cà phê sáng!
        A.drawSlice(ctx, 'serene_inside', 64, 240, 16, 16, dx - 10, dy + 14, 20, 22);
        A.drawSlice(ctx, 'serene_inside', 96, 240, 16, 16, dx + dw - 10, dy + 14, 20, 22);
        A.drawSlice(ctx, 'interiors', 186, 322, 76, 74, dx, dy, dw, dh);
        A.drawIcon(ctx, 'food_egg', dx + 12, dy + 10, 18, 18);
        A.drawIcon(ctx, 'food_coffee', dx + 36, dy + 8, 16, 16);
        break;
      case 'study_desk_wide':
        A.drawSlice(ctx, 'interiors', 32, 1154, 128, 46, dx, dy, dw, dh);
        break;
      case 'student_desk':
        A.drawSlice(ctx, 'interiors', 242, 1236, 56, 44, dx, dy, dw, dh);
        break;
      case 'bookcase_glass':
        A.drawSlice(ctx, 'interiors', 288, 1640, 96, 78, dx, dy, dw, dh);
        break;
      case 'plant_pot':
        A.drawSlice(ctx, 'interiors', 334, 1426, 36, 62, dx, dy, dw, dh);
        break;
      case 'globe':
        A.drawSlice(ctx, 'interiors', 418, 1154, 26, 42, dx, dy, dw, dh);
        break;
      case 'chalkboard_wall':
        ctx.fillStyle = 'rgba(15, 23, 42, 0.18)';
        ctx.fillRect(dx + 2, dy + dh, dw, 4);
        ctx.fillStyle = '#78472a';
        ctx.fillRect(dx, dy, dw, dh);
        ctx.fillStyle = '#1b5e3a';
        ctx.fillRect(dx + 4, dy + 4, dw - 8, dh - 10);
        ctx.fillStyle = '#9c6239';
        ctx.fillRect(dx - 2, dy + dh - 6, dw + 4, 6);
        // Khung ảnh Bác Hồ nhỏ treo trang trọng phía trên bảng lớp học Việt Nam!
        ctx.fillStyle = '#b45309';
        ctx.fillRect(dx + dw / 2 - 8, dy - 8, 16, 12);
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(dx + dw / 2 - 6, dy - 6, 12, 8);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(dx + dw / 2 - 2, dy - 4, 4, 4);
        // Viên phấn & nét chữ trên bảng
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(dx + 22, dy + dh - 7, 8, 2);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(dx + 36, dy + dh - 7, 7, 2);
        ctx.fillStyle = 'rgba(255,255,255,0.82)';
        ctx.fillRect(dx + 16, dy + 14, 48, 2);
        ctx.fillRect(dx + 16, dy + 21, 96, 2);
        ctx.fillRect(dx + 16, dy + 28, 74, 2);
        break;
    }
  }

  function drawPitchedRoof(ctx, x, y, w, h, mainCol, darkCol, lightCol, ridgeCol) {
    ctx.fillStyle = '#181c28';
    ctx.fillRect(x - 2, y - 1, w + 4, h + 2);
    ctx.fillStyle = mainCol;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = darkCol;
    for (let rx = x + 4; rx < x + w - 2; rx += 8) {
      ctx.fillRect(rx, y + 4, 3, h - 7);
    }
    ctx.fillStyle = lightCol;
    for (let rx = x + 2; rx < x + w - 4; rx += 8) {
      ctx.fillRect(rx, y + 4, 2, h - 8);
    }
    ctx.fillStyle = ridgeCol;
    ctx.fillRect(x - 1, y, w + 2, 5);
    ctx.fillStyle = darkCol;
    ctx.fillRect(x - 1, y + h - 4, w + 2, 4);
  }

  // ===== KIẾN TRÚC NHÀ PHỐ ĐÀ NẴNG (CÓ BAN CÔNG LAN CAN SẮT, HOA GIẤY BAN CÔNG & CỤC NÓNG ĐIỀU HÒA) =====
  function drawBuilding(ctx, b) {
    const A = window.GameAssets;
    const x = b.x * S;
    const y = b.y * S;
    const w = b.w * S;
    const h = b.h * S;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
    ctx.fillRect(x + 2, y + h, w - 2, 8);
    ctx.fillStyle = '#181c28';
    ctx.fillRect(x - 1, y + 22, w + 2, h - 21);

    if (b.type === 'school_main') {
      drawPitchedRoof(ctx, x, y - 6, w, 52, '#c24938', '#993426', '#df6653', '#7f2318');
      ctx.fillStyle = '#f5dea3';
      ctx.fillRect(x + 1, y + 46, w - 2, h - 47);
      // Lan can hành lang con tiện trắng tầng 2 kiểu trường học Đà Nẵng
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 2, y + 78, w - 4, 3);
      for (let bx = x + 4; bx < x + w - 4; bx += 6) {
        ctx.fillRect(bx, y + 78, 2, 6);
      }
      ctx.fillStyle = '#d4b46a';
      ctx.fillRect(x + 1, y + 84, w - 2, 4);
      ctx.fillStyle = '#8b7355';
      ctx.fillRect(x + 1, y + h - 6, w - 2, 6);

      for (let colX = x + 16; colX < x + w - 36; colX += 48) {
        ctx.fillStyle = '#b45309';
        ctx.fillRect(colX - 6, y + 46, 5, h - 52);
        const tileCol = Math.floor(colX / S);
        if ((tileCol >= 9 && tileCol <= 11) || (tileCol >= 23 && tileCol <= 25)) continue;
        A.drawSlice(ctx, 'interiors', 230, 782, 50, 40, colX, y + 50, 32, 25);
        A.drawSlice(ctx, 'interiors', 230, 782, 50, 40, colX, y + 90, 32, 25);
      }

      const door1X = 10 * S;
      const door2X = 24 * S;
      A.drawSlice(ctx, 'interiors', 224, 276, 32, 44, door1X + 2, y + h - 40, 30, 40);
      A.drawSlice(ctx, 'interiors', 224, 276, 32, 44, door1X + 32, y + h - 40, 30, 40);
      A.drawSlice(ctx, 'interiors', 224, 276, 32, 44, door2X + 2, y + h - 40, 30, 40);
      A.drawSlice(ctx, 'interiors', 224, 276, 32, 44, door2X + 32, y + h - 40, 30, 40);

      drawShopSign(ctx, door1X - 4, y + h - 56, 72, 14, '#1e40af', '#ffffff', 'LỚP 9/1');
      drawShopSign(ctx, door2X - 8, y + h - 56, 80, 14, '#6d28d9', '#fde68a', 'THƯ VIỆN');
      drawShopSign(ctx, x + w / 2 - 155, y + 16, 310, 20, '#991b1b', '#fde047', b.label);
      return;
    }

    if (b.type === 'player_house') {
      drawPitchedRoof(ctx, x, y - 6, 3 * S, 32, '#c24938', '#993426', '#df6653', '#7f2318');
      drawPitchedRoof(ctx, x + 5 * S, y - 6, 3 * S, 32, '#c24938', '#993426', '#df6653', '#7f2318');
      ctx.fillStyle = '#f5e2b3';
      ctx.fillRect(x + 1, y + 26, 3 * S - 2, h - 27);
      ctx.fillRect(x + 5 * S + 1, y + 26, 3 * S - 2, h - 27);
      A.drawSlice(ctx, 'cainos_struct', 408, 27, 80, 64, x + 3 * S - 8, y + 4, 2 * S + 16, 60);
      A.drawSlice(ctx, 'interiors', 140, 782, 68, 54, x + 22, y + 28, 46, 30);
      A.drawSlice(ctx, 'interiors', 140, 782, 68, 54, x + 5 * S + 22, y + 28, 46, 30);
      if (b.label) {
        drawShopSign(ctx, x + 12, y - 10, w - 24, 15, '#1e40af', '#ffffff', b.label);
      }
      return;
    }

    const isBlueRoof = b.type === 'shophouse_blue' || b.type === 'shop_taphoa';
    if (isBlueRoof) {
      drawPitchedRoof(ctx, x, y - 6, w, 28, '#2b6cb0', '#1e4e8c', '#4299e1', '#1a365d');
    } else {
      drawPitchedRoof(ctx, x, y - 6, w, 28, '#c24938', '#993426', '#df6653', '#7f2318');
    }

    // Dãy nhà ống mặt phố Hải Châu - Đà Nẵng (mỗi căn 4 ô, có sê-nô ban công, lan can sắt, cục nóng điều hòa & giàn hoa giấy!)
    const wallPalette = isBlueRoof ? ['#e2eef5', '#f1f5f9', '#dbeafe'] : ['#f8e8c0', '#f3ddc0', '#f5efe2'];
    const unitW = 4 * S;
    let idx = 0;
    for (let ux = x; ux < x + w; ux += unitW) {
      const uw = Math.min(unitW, x + w - ux);
      ctx.fillStyle = wallPalette[idx % wallPalette.length];
      ctx.fillRect(ux + 1, y + 22, uw - 2, h - 23);
      // Gờ ban công bê tông trắng & lan can sắt đen đặc trưng nhà phố Đà Nẵng
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(ux + 3, y + 23, uw - 6, 3);
      ctx.fillStyle = '#334155';
      for (let rx = ux + 6; rx < ux + uw - 6; rx += 5) {
        ctx.fillRect(rx, y + 18, 1, 5);
      }
      ctx.fillRect(ux + 5, y + 18, uw - 10, 1);

      // Chân tường ốp đá granite xám sạch sẽ
      ctx.fillStyle = '#64748b';
      ctx.fillRect(ux + 1, y + h - 7, uw - 2, 6);
      ctx.fillStyle = '#181c28';
      ctx.fillRect(ux + uw - 2, y + 22, 2, h - 22);

      if (b.type === 'shophouse_blue' || b.type === 'shophouse_cream') {
        if (uw >= 96) {
          // Cửa cuốn / cửa kính nhà mặt tiền + cửa sổ rèm + cục nóng máy lạnh + hoa giấy ban công!
          A.drawSlice(ctx, 'interiors', 224, 276, 32, 44, ux + 12, y + h - 38, 26, 37);
          A.drawSlice(ctx, 'interiors', 230, 782, 50, 40, ux + 48, y + 29, 36, 25);
          A.drawSlice(ctx, 'interiors', 334, 1426, 36, 62, ux + 92, y + h - 28, 22, 34);
          // Cục nóng điều hòa nhỏ bên hông tường
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(ux + 92, y + 28, 14, 9);
          ctx.fillStyle = '#475569';
          ctx.fillRect(ux + 94, y + 30, 5, 5);
          // Bụi hoa giấy hồng rủ trên ban công ở các căn chẵn
          if (idx % 2 === 0) {
            ctx.fillStyle = '#15803d';
            ctx.fillRect(ux + 8, y + 16, 18, 7);
            ctx.fillStyle = '#ec4899';
            ctx.fillRect(ux + 10, y + 15, 6, 5);
            ctx.fillRect(ux + 18, y + 17, 6, 5);
          }
        } else if (uw >= 64) {
          A.drawSlice(ctx, 'interiors', 230, 782, 50, 40, ux + 16, y + 29, 32, 25);
        }
      }
      idx++;
    }

    if (b.type === 'shop_miquang') {
      for (let sx = 4; sx < w - 4; sx += 12) {
        ctx.fillStyle = Math.floor(sx / 12) % 2 === 0 ? '#e76f51' : '#fff8eb';
        ctx.fillRect(x + sx, y + 23, Math.min(12, w - 4 - sx), 10);
      }
      A.drawSlice(ctx, 'interiors', 32, 1154, 128, 46, x + 14, y + 34, Math.min(110, w - 28), 30);
      A.drawSlice(ctx, 'interiors', 64, 592, 86, 64, x + w - 76, y + 28, 64, 36);
    } else if (b.type === 'shop_taphoa') {
      for (let sx = 4; sx < w - 4; sx += 12) {
        ctx.fillStyle = Math.floor(sx / 12) % 2 === 0 ? '#2a9d8f' : '#fefae0';
        ctx.fillRect(x + sx, y + 23, Math.min(12, w - 4 - sx), 10);
      }
      A.drawSlice(ctx, 'interiors', 320, 2188, 192, 68, x + 10, y + 28, w - 20, 36);
    } else if (b.type === 'cafe_corner') {
      for (let sx = 4; sx < w - 4; sx += 10) {
        ctx.fillStyle = Math.floor(sx / 10) % 2 === 0 ? '#6f4e37' : '#f5ebe0';
        ctx.fillRect(x + sx, y + 23, Math.min(10, w - 4 - sx), 10);
      }
      A.drawSlice(ctx, 'interiors', 140, 782, 68, 54, x + 16, y + 31, 44, 28);
      A.drawSlice(ctx, 'interiors', 140, 782, 68, 54, x + 76, y + 31, 44, 28);
      A.drawSlice(ctx, 'interiors', 334, 1426, 36, 62, x + w - 38, y + 26, 26, 40);
    }

    if (b.label) {
      const signBg = b.type === 'shop_miquang' ? '#b91c1c' : b.type === 'cafe_corner' ? '#4a2c1d' : '#0f5e9c';
      const signFg = b.type === 'shop_miquang' || b.type === 'cafe_corner' ? '#fde68a' : '#ffffff';
      const signW = Math.min(w - 12, 228);
      drawShopSign(ctx, x + (w - signW) / 2, y + 2, signW, 15, signBg, signFg, b.label);
    }
  }

  function drawShopSign(ctx, x, y, w, h, bg, fg, text) {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
    ctx.fillStyle = fg;
    ctx.font = '800 8.5px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x + w / 2, y + h / 2 + 0.5);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
  }

  // ===== BIỂN TÊN ĐƯỜNG ĐÀ NẴNG CHUẨN THỰC TẾ (CỘT TRÒN SƠN TRẮNG-ĐỎ + BẢNG XANH DƯƠNG VIỀN TRẮNG BO GÓC!) =====
  function drawDaNangStreetSign(ctx, x, y, roadName, subText) {
    // Bóng chân cột
    ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
    ctx.beginPath();
    ctx.ellipse(x + 16, y + 28, 7, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cột sắt tròn sơn sọc Đỏ - Trắng chuẩn trụ biển báo giao thông Việt Nam
    ctx.fillStyle = '#181c28';
    ctx.fillRect(x + 14, y + 4, 4, 25);
    for (let py = y + 5; py < y + 28; py += 6) {
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(x + 15, py, 2, 3);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(x + 15, py + 3, 2, 3);
    }

    // Đo độ rộng chữ để bảng tên đường vừa vặn cân đối
    ctx.font = '800 8px "Be Vietnam Pro", sans-serif';
    const rw = ctx.measureText(roadName).width;
    const w = Math.max(76, Math.round(rw + 18));
    const h = 21;
    const bx = Math.round(x + 16 - w / 2);
    const by = Math.round(y - 16);

    // Khung thép tối + nền xanh dương phản quang Đà Nẵng (#0a4d96) + viền trắng trong
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(bx - 1, by - 1, w + 2, h + 2);
    ctx.fillStyle = '#0a4d96';
    ctx.fillRect(bx, by, w, h);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.strokeRect(bx + 1.5, by + 1.5, w - 3, h - 3);

    // Tên đường chính chữ trắng đậm + dòng phụ quận/phường vàng nhạt bên dưới
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(roadName, bx + w / 2, by + 7.5);

    if (subText) {
      ctx.font = '700 6px "Be Vietnam Pro", sans-serif';
      ctx.fillStyle = '#bae6fd';
      ctx.fillText(subText, bx + w / 2, by + 15.5);
    }
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
  }

  function drawDecorBase(ctx, d, time) {
    const A = window.GameAssets;
    const x = d.x * S;
    const y = d.y * S;

    if (d.type === 'window_curtain') {
      // Cửa sổ có rèm kem ấm cúng thật (sx=140, sy=782, sw=68, sh=54)
      A.drawSlice(ctx, 'interiors', 140, 782, 68, 54, x, y, 52, 42);
      ctx.fillStyle = 'rgba(255, 236, 170, 0.14)';
      ctx.beginPath();
      ctx.moveTo(x + 8, y + 40);
      ctx.lineTo(x + 44, y + 40);
      ctx.lineTo(x + 56, y + 84);
      ctx.lineTo(x + 14, y + 84);
      ctx.closePath();
      ctx.fill();
    } else if (d.type === 'world_map') {
      // Bản đồ thế giới treo tường góc học tập (sx=320, sy=2130, sw=64, sh=38)
      A.drawSlice(ctx, 'interiors', 320, 2130, 64, 38, x, y, 48, 30);
    } else if (d.type === 'tv_wall_screen') {
      // Màn hình Tivi phẳng treo ngay ngắn trên tường phòng khách (sx=4, sy=466, sw=54, sh=38)
      A.drawSlice(ctx, 'interiors', 4, 466, 54, 38, x, y, 52, 34);
    } else if (d.type === 'calendar') {
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(x + 10, y + 6, 12, 16);
      ctx.fillStyle = '#fffdf7';
      ctx.fillRect(x + 11, y + 12, 10, 9);
    } else if (d.type === 'cainos_bench') {
      A.drawSlice(ctx, 'cainos_props', 292, 19, 63, 41, x - 4, y - 4, 56, 36);
    } else if (d.type === 'cainos_bush') {
      A.drawSlice(ctx, 'cainos_plant', 216, 185, 50, 44, x - 4, y - 4, 42, 36);
    } else if (d.type === 'cainos_crate') {
      A.drawSlice(ctx, 'cainos_props', 160, 18, 39, 46, x, y - 6, 30, 36);
    } else if (d.type === 'cainos_jar') {
      A.drawSlice(ctx, 'cainos_props', 165, 217, 23, 34, x + 4, y - 2, 24, 32);
    } else if (d.type === 'motorbike_parked') {
      const sprite = window.GameSprites.motorbikes.parked[d.color] || window.GameSprites.motorbikes.parked['#d62828'];
      ctx.drawImage(sprite, x - 4, y);
    } else if (d.type === 'street_cart') {
      ctx.fillStyle = 'rgba(15,23,42,0.24)';
      ctx.fillRect(x + 3, y + 25, 26, 4);
      ctx.fillStyle = '#181c28';
      ctx.fillRect(x + 3, y + 5, 26, 21);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(x + 4, y + 13, 24, 12);
      ctx.fillStyle = '#bae6fd';
      ctx.fillRect(x + 5, y + 6, 22, 7);
      ctx.fillStyle = '#e76f51';
      ctx.fillRect(x + 2, y + 2, 28, 4);
      A.drawIcon(ctx, 'food_boba', x + 6, y + 4, 10, 10);
      A.drawIcon(ctx, 'food_coke', x + 16, y + 4, 10, 10);
    } else if (d.type === 'traffic_light') {
      // Cột đèn tín hiệu giao thông hiện đại sơn trắng-đỏ + hộp đèn 3 màu có mái che nắng
      const lights = getTrafficLight(time);
      const stateCol = d.x <= 50 ? lights.x : lights.y;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
      ctx.beginPath();
      ctx.ellipse(x + 16, y + 28, 7, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#181c28';
      ctx.fillRect(x + 14, y + 10, 4, 19);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(x + 15, y + 10, 2, 18);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(x + 9, y - 10, 14, 23);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 9.5, y - 9.5, 13, 22);
      ctx.fillStyle = stateCol === 'red' ? '#ff3b30' : '#3b1818';
      ctx.fillRect(x + 13, y - 7, 6, 5);
      ctx.fillStyle = stateCol === 'yellow' ? '#facc15' : '#3b3312';
      ctx.fillRect(x + 13, y, 6, 5);
      ctx.fillStyle = stateCol === 'green' ? '#22c55e' : '#123820';
      ctx.fillRect(x + 13, y + 7, 6, 5);
    } else if (d.type === 'street_sign_dn') {
      drawDaNangStreetSign(ctx, x, y, d.road, d.sub);
    } else if (d.type === 'school_gate_arch') {
      const gw = (d.w || 6) * S;
      A.drawSlice(ctx, 'cainos_props', 352, 174, 44, 77, x - 2, y - 24, 34, 58);
      A.drawSlice(ctx, 'cainos_props', 352, 174, 44, 77, x + gw - 30, y - 24, 34, 58);
    }
  }

  function drawCharacterSprite(ctx, charIdx, px, py, dir, walkPhase, wearRedScarf) {
    const A = window.GameAssets;
    const walkSin = Math.sin(walkPhase || 0);
    const frameCol = !walkPhase ? 1 : walkSin > 0.25 ? 0 : walkSin < -0.25 ? 2 : 1;
    const mvCol = (charIdx % 4) * 3 + frameCol;
    const dirRowMap = { down: 0, left: 1, right: 2, up: 3 };
    const mvRow = dirRowMap[dir] ?? 0;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.26)';
    ctx.beginPath();
    ctx.ellipse(px + 16, py + 29, 9, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();

    const drew = A.drawSlice(
      ctx,
      'characters_mv',
      mvCol * 48,
      mvRow * 96 + 24,
      48,
      72,
      px - 2,
      py - 18,
      36,
      50
    );

    if (drew && wearRedScarf) {
      ctx.fillStyle = '#e63946';
      if (dir === 'down') {
        ctx.fillRect(px + 13, py + 14, 6, 3);
        ctx.fillRect(px + 15, py + 17, 2, 3);
      } else if (dir === 'left') {
        ctx.fillRect(px + 11, py + 15, 4, 3);
      } else if (dir === 'right') {
        ctx.fillRect(px + 17, py + 15, 4, 3);
      }
    }
  }

  function drawNpcLabelsAndBarks(ctx, npc, px, py, player, time) {
    const dist = Math.hypot(player.x - px, player.y - py);

    if (dist < 80) {
      ctx.font = '700 9.5px "Be Vietnam Pro", sans-serif';
      const tw = ctx.measureText(npc.name).width;
      const bx = px + 16 - tw / 2 - 6;
      const by = py - 32;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.fillRect(bx, by, tw + 12, 15);
      ctx.strokeStyle = '#f3b562';
      ctx.lineWidth = 1;
      ctx.strokeRect(bx + 0.5, by + 0.5, tw + 11, 14);
      ctx.fillStyle = '#ffd89b';
      ctx.textAlign = 'center';
      ctx.fillText(npc.name, px + 16, by + 11);
      ctx.textAlign = 'left';
      return;
    }

    if (npc.barks && npc.barks.length > 0 && dist < 230) {
      const seed = (npc.id.charCodeAt(0) * 17 + npc.id.length * 31) % 11;
      const cycle = (time + seed * 1.7) % 11;
      if (cycle < 4.2) {
        const barkIdx = Math.floor((time + seed) / 11) % npc.barks.length;
        const text = npc.barks[barkIdx];
        ctx.font = '600 8.5px "Be Vietnam Pro", sans-serif';
        const tw = ctx.measureText(text).width;
        const bx = px + 16 - tw / 2 - 6;
        const by = py - 32;
        ctx.fillStyle = 'rgba(255, 252, 242, 0.94)';
        ctx.fillRect(bx, by, tw + 12, 14);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1;
        ctx.strokeRect(bx + 0.5, by + 0.5, tw + 11, 13);
        ctx.fillStyle = '#0f172a';
        ctx.textAlign = 'center';
        ctx.fillText(text, px + 16, by + 10);
        ctx.textAlign = 'left';
      }
    }
  }

  function drawOverhead(ctx, map, startCol, endCol, startRow, endRow) {
    const A = window.GameAssets;

    for (let gy = Math.max(0, startRow - 2); gy <= Math.min(map.layout.length - 1, endRow + 2); gy++) {
      const row = map.layout[gy];
      for (let gx = Math.max(0, startCol - 2); gx <= Math.min(row.length - 1, endCol + 2); gx++) {
        if (row[gx] === 'T') {
          const treeIdx = (gx + gy) % 3;
          const canopySlices = [
            [24, 14, 113, 96],
            [161, 17, 95, 92],
            [295, 31, 83, 78]
          ];
          const [sx, sy, sw, sh] = canopySlices[treeIdx];
          A.drawSlice(ctx, 'cainos_plant', sx, sy, sw, sh, gx * S - 22, gy * S - 64, 76, 66);
        }
      }
    }

    if (map.decor) {
      for (const d of map.decor) {
        if (d.type === 'school_gate_arch') {
          const gx = d.x * S;
          const gy = d.y * S;
          const gw = (d.w || 6) * S;
          drawShopSign(ctx, gx + 2, gy - 28, gw - 4, 18, '#1e3a8a', '#fde047', 'TRƯỜNG THCS NGUYỄN HUỆ • 134 QUANG TRUNG');
        } else if (d.type === 'bougainvillea_arch') {
          const ax = d.x * S;
          const ay = d.y * S;
          const ah = (d.h || 1) * S;
          for (let py = ay - 6; py < ay + ah; py += 20) {
            A.drawSlice(ctx, 'cainos_plant', 216, 185, 50, 44, ax - 4, py, 38, 32);
            A.drawSlice(ctx, 'serene_outside', 49, 82, 14, 13, ax + 6, py + 4, 16, 15);
          }
        } else if (d.type === 'wire_span') {
          const x1 = d.x1 * S + 16;
          const y1 = d.y1 * S - 14;
          const x2 = d.x2 * S + 16;
          const y2 = d.y2 * S - 14;
          ctx.strokeStyle = 'rgba(20, 26, 38, 0.72)';
          ctx.lineWidth = 1.2;
          for (let offset = 0; offset < 3; offset++) {
            ctx.beginPath();
            ctx.moveTo(x1, y1 + offset * 3);
            ctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + 16 + offset * 4, x2, y2 + offset * 3);
            ctx.stroke();
          }
        }
      }
    }
  }

  function drawTraffic(ctx, map) {
    if (!map.trafficLanes) return;
    const { moving, cars, bicycles } = window.GameSprites.motorbikes;

    for (const v of trafficVehicles) {
      const lane = map.trafficLanes[v.laneIdx];
      if (!lane) continue;
      let vx, vy, orient;
      if (lane.axis === 'x') {
        vx = v.pos;
        vy = lane.laneTile * S;
        orient = lane.dir > 0 ? 'right' : 'left';
      } else {
        vx = lane.laneTile * S;
        vy = v.pos;
        orient = lane.dir > 0 ? 'down' : 'up';
      }

      if (v.type === 'car') {
        const carSet = cars[v.variant % cars.length];
        ctx.drawImage(carSet[orient], Math.round(vx), Math.round(vy - 6));
      } else if (v.type === 'bicycle') {
        const bikeImg = bicycles[orient] || bicycles.left;
        ctx.drawImage(bikeImg, Math.round(vx), Math.round(vy - 6));
      } else {
        const motoSet = moving[v.variant % moving.length];
        ctx.drawImage(motoSet[orient], Math.round(vx), Math.round(vy - 8));
      }
    }
  }

  function drawInteractable(ctx, obj, time) {
    const x = obj.x * S;
    const y = obj.y * S;
    const pulse = 0.55 + Math.sin(time * 4.5) * 0.35;

    if (obj.sprite === 'note') {
      ctx.fillStyle = '#fff8dc';
      ctx.fillRect(x + 9, y + 8, 13, 10);
      ctx.fillStyle = '#e63946';
      ctx.fillRect(x + 11, y + 11, 9, 2);
      ctx.fillStyle = `rgba(255, 220, 110, ${pulse})`;
      ctx.fillRect(x + 14, y + 2, 4, 4);
    } else if (obj.sprite === 'sparkle') {
      ctx.fillStyle = `rgba(255, 232, 138, ${pulse})`;
      ctx.fillRect(x + 14, y + 5, 4, 4);
      ctx.fillStyle = `rgba(255, 255, 255, ${pulse * 0.9})`;
      ctx.fillRect(x + 15, y + 6, 2, 2);
    }
  }

  function computeCamera(map, player) {
    const mapPixelW = map.layout[0].length * S;
    const mapPixelH = map.layout.length * S;

    let camX = player.x + S / 2 - VIEW_WIDTH / 2;
    let camY = player.y + S / 2 - VIEW_HEIGHT / 2;

    camX = mapPixelW <= VIEW_WIDTH ? -(VIEW_WIDTH - mapPixelW) / 2 : Math.max(0, Math.min(camX, mapPixelW - VIEW_WIDTH));
    camY = mapPixelH <= VIEW_HEIGHT ? -(VIEW_HEIGHT - mapPixelH) / 2 : Math.max(0, Math.min(camY, mapPixelH - VIEW_HEIGHT));

    return { x: Math.round(camX), y: Math.round(camY) };
  }

  function renderWorld(ctx, state, time, dt) {
    const map = window.GameMaps.MAPS[state.mapId];
    if (!map) return;

    updateTraffic(map, dt, time);

    ctx.fillStyle = '#0e1420';
    ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);

    const cam = computeCamera(map, state.player);

    ctx.save();
    ctx.translate(-cam.x, -cam.y);

    const startCol = Math.max(0, Math.floor(cam.x / S));
    const endCol = Math.min(map.layout[0].length - 1, Math.ceil((cam.x + VIEW_WIDTH) / S));
    const startRow = Math.max(0, Math.floor(cam.y / S));
    const endRow = Math.min(map.layout.length - 1, Math.ceil((cam.y + VIEW_HEIGHT) / S));

    // 1. Nền sàn, thảm cỏ hoa, đá phiến phẳng mịn & mặt đường nhựa liền mạch
    for (let gy = startRow; gy <= endRow; gy++) {
      const row = map.layout[gy];
      for (let gx = startCol; gx <= endCol; gx++) {
        drawBaseTile(ctx, map, row[gx], gx, gy, time);
      }
    }

    // 2. Thảm trải sàn
    drawRugs(ctx, map);

    // 3. Công trình nhà phố Hải Châu & Trường THCS Nguyễn Huệ
    if (map.buildings) {
      for (const b of map.buildings) drawBuilding(ctx, b);
    }

    // 4. Chi tiết trang trí (Biển tên đường Đà Nẵng, ghế đá, xe máy tay ga, đèn giao thông)
    if (map.decor) {
      for (const d of map.decor) drawDecorBase(ctx, d, time);
    }

    // 5. Điểm chuyển khu phát sáng nhẹ
    ctx.fillStyle = `rgba(255, 228, 140, ${0.38 + Math.sin(time * 4) * 0.24})`;
    for (const p of map.portals) {
      ctx.fillRect(p.x * S + 10, p.y * S + 11, 12, 10);
    }

    // 6. Sắp xếp chiều sâu Y cho Nội thất đa ô + Vật tương tác + NPC + Nhân vật chính
    const entities = [];

    if (map.furniture) {
      for (const f of map.furniture) {
        entities.push({
          y: (f.y + f.h - 0.8) * S,
          draw: () => drawFurnitureItem(ctx, f)
        });
      }
    }

    for (const obj of map.interactables) {
      entities.push({
        y: obj.y * S + 4,
        draw: () => drawInteractable(ctx, obj, time)
      });
    }

    if (map.npcs) {
      for (const npc of map.npcs) {
        const nx = npc.px !== undefined ? npc.px : npc.x * S;
        const ny = npc.py !== undefined ? npc.py : npc.y * S;
        entities.push({
          y: ny,
          draw: () => {
            drawCharacterSprite(ctx, npc.charIdx || 0, Math.round(nx), Math.round(ny), npc.dir || 'down', npc.walkPhase || 0, npc.role === 'student');
            drawNpcLabelsAndBarks(ctx, npc, Math.round(nx), Math.round(ny), state.player, time);
          }
        });
      }
    }

    entities.push({
      y: state.player.y,
      draw: () => {
        drawCharacterSprite(ctx, 0, Math.round(state.player.x), Math.round(state.player.y), state.player.dir, state.player.walkPhase, true);
      }
    });

    entities.sort((a, b) => a.y - b.y);
    for (const e of entities) e.draw();

    // 7. Xe máy tay ga có người lái, học sinh đạp xe & ô tô Taxi Đà Nẵng
    drawTraffic(ctx, map);

    // 8. Tán cây cổ thụ Cainos, vòm cổng trường, giàn hoa giấy & dây điện
    drawOverhead(ctx, map, startCol, endCol, startRow, endRow);

    ctx.restore();

    if (map.ambient) {
      ctx.fillStyle = map.ambient;
      ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
    }
    if (map.petals) {
      updatePetals(dt);
      for (const p of petals) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.phase);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
    }
  }

  return { renderWorld };
})();
