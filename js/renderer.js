// Bộ vẽ Thế Giới Sống Động 2.5D & Mô Phỏng Giao Thông Thực Tế ("Hồi Ức Đà Nẵng"):
// 1. Hệ thống giao thông thông minh: Xe máy, xe đạp, ô tô tự động giữ khoảng cách an toàn (>= 26px), xếp hàng ngay ngắn trước đèn đỏ KHÔNG BAO GIỜ dính chồng lên nhau!
// 2. Va chạm giao thông chân thực: Xe đang đỗ chặn vật lý; xe đang chạy va phải người chơi sẽ bóp còi phanh gấp, hất người chơi té ngã quay sao + người dân xung quanh thốt lên các câu hỏi thăm ngẫu nhiên!
// 3. Đại khuôn viên Trường THCS Nguyễn Huệ (56x42) dựng chuẩn 1:1 theo ảnh vệ tinh 134 Quang Trung (Dãy Mái Đỏ, Cầu Nối, Dãy Mái Xanh Thư Viện & Căng Tin, Sân Bóng Rổ chuẩn vệ tinh, Nhà Đa Năng 2 dải lấy sáng, Nhà Vòm Sân Khấu, Lễ Đài Bác Hồ, 2 cụm Nhà Xe & 16+ học sinh hoạt động!)
// 4. Nội thất riêng biệt cho 3 Nhà Dân Hàng Xóm (Nhà Hùng PC & Sofa đỏ, Nhà Bác Bảy Trường Kỷ gỗ cổ, Nhà Khánh Phòng Tự Học Đôi) + Lớp 9/2 + Phòng Hội Đồng!
window.GameRenderer = (() => {
  const { TILE_SIZE, VIEW_WIDTH, VIEW_HEIGHT } = window.GameConfig;
  const S = TILE_SIZE;

  const petals = Array.from({ length: 22 }, () => ({
    x: Math.random() * VIEW_WIDTH,
    y: Math.random() * VIEW_HEIGHT,
    vx: -10 - Math.random() * 14,
    vy: 9 + Math.random() * 12,
    size: 2.5 + Math.random() * 2,
    phase: Math.random() * Math.PI * 2,
    color: Math.random() > 0.4 ? '#ff5c93' : Math.random() > 0.5 ? '#ef4444' : '#ff99bb'
  }));

  const exhaustPuffs = [];
  let exhaustTimer = 0;

  // Hộp thoại phản ứng tức thì của tài xế / người đi đường ngay tại hiện trường va chạm!
  const floatingShouts = [];

  const streetBirds = [
    { mapId: 'ntmk_alley', homeX: 38.2 * S, homeY: 35.5 * S, x: 38.2 * S, y: 35.5 * S, z: 0, state: 'ground', timer: 0.7, color: '#94a3b8' },
    { mapId: 'ntmk_alley', homeX: 39.1 * S, homeY: 36.1 * S, x: 39.1 * S, y: 36.1 * S, z: 0, state: 'ground', timer: 1.5, color: '#cbd5e1' },
    { mapId: 'ntmk_alley', homeX: 44.5 * S, homeY: 38.4 * S, x: 44.5 * S, y: 38.4 * S, z: 0, state: 'ground', timer: 2.2, color: '#d6d3d1' },
    { mapId: 'ntmk_alley', homeX: 15.2 * S, homeY: 37.2 * S, x: 15.2 * S, y: 37.2 * S, z: 0, state: 'ground', timer: 0.9, color: '#a8a29e' },
    { mapId: 'ntmk_alley', homeX: 64.0 * S, homeY: 17.2 * S, x: 64.0 * S, y: 17.2 * S, z: 0, state: 'ground', timer: 1.3, color: '#cbd5e1' },
    { mapId: 'school_campus', homeX: 25.5 * S, homeY: 18.2 * S, x: 25.5 * S, y: 18.2 * S, z: 0, state: 'ground', timer: 0.4, color: '#94a3b8' },
    { mapId: 'school_campus', homeX: 26.6 * S, homeY: 18.8 * S, x: 26.6 * S, y: 18.8 * S, z: 0, state: 'ground', timer: 1.1, color: '#cbd5e1' },
    { mapId: 'school_campus', homeX: 27.4 * S, homeY: 18.0 * S, x: 27.4 * S, y: 18.0 * S, z: 0, state: 'ground', timer: 1.9, color: '#a8a29e' },
    { mapId: 'school_campus', homeX: 43.0 * S, homeY: 14.4 * S, x: 43.0 * S, y: 14.4 * S, z: 0, state: 'ground', timer: 0.8, color: '#cbd5e1' }
  ];

  const alleyCats = [
    { mapId: 'ntmk_alley', x: 37.1 * S, y: 2.9 * S, coat: '#f59e0b', stripe: '#b45309', sleeping: false },
    { mapId: 'ntmk_alley', x: 61.2 * S, y: 3.9 * S, coat: '#f8fafc', stripe: '#ea580c', sleeping: true },
    { mapId: 'ntmk_alley', x: 60.4 * S, y: 15.8 * S, coat: '#fb923c', stripe: '#9a3412', sleeping: false },
    { mapId: 'ntmk_alley', x: 35.8 * S, y: 35.5 * S, coat: '#cbd5e1', stripe: '#475569', sleeping: true },
    { mapId: 'ntmk_alley', x: 6.2 * S, y: 35.9 * S, coat: '#f59e0b', stripe: '#b45309', sleeping: false },
    { mapId: 'school_campus', x: 40.5 * S, y: 27.5 * S, coat: '#fb923c', stripe: '#9a3412', sleeping: false }
  ];

  const butterflies = [
    { mapId: 'ntmk_alley', cx: 48.8 * S, cy: 5.2 * S, r: 18, speed: 2.3, phase: 3.1, color: '#fbbf24' },
    { mapId: 'ntmk_alley', cx: 33.5 * S, cy: 34.8 * S, r: 26, speed: 1.7, phase: 0.9, color: '#f472b6' },
    { mapId: 'ntmk_alley', cx: 44.5 * S, cy: 39.5 * S, r: 24, speed: 1.9, phase: 2.4, color: '#38bdf8' },
    { mapId: 'ntmk_alley', cx: 64.0 * S, cy: 40.0 * S, r: 18, speed: 2.0, phase: 4.0, color: '#fde047' },
    { mapId: 'school_campus', cx: 14.5 * S, cy: 13.5 * S, r: 24, speed: 1.8, phase: 0.3, color: '#fde047' },
    { mapId: 'school_campus', cx: 37.5 * S, cy: 10.5 * S, r: 20, speed: 2.1, phase: 1.8, color: '#f472b6' }
  ];

  // Dàn phương tiện giao thông phân bố thoáng đều trên 5 làn đường (giữ khoảng cách tự động, KHÔNG BAO GIỜ ĐÈ NHAU!)
  const trafficVehicles = [
    // Làn 0: Quang Trung chiều Tây -> Đông (laneTile = 29, stopTile = 50)
    { type: 'bike', laneIdx: 0, pos: 6 * S, baseSpeed: 84, currentSpeed: 84, variant: 0, brakeTimer: 0 },
    { type: 'car', laneIdx: 0, pos: 24 * S, baseSpeed: 74, currentSpeed: 74, variant: 0, brakeTimer: 0 },
    { type: 'bike', laneIdx: 0, pos: 43 * S, baseSpeed: 82, currentSpeed: 82, variant: 2, brakeTimer: 0 },
    { type: 'car', laneIdx: 0, pos: 64 * S, baseSpeed: 72, currentSpeed: 72, variant: 3, brakeTimer: 0 },
    // Làn 1: Quang Trung chiều Đông -> Tây (laneTile = 27, stopTile = 58)
    { type: 'bike', laneIdx: 1, pos: 70 * S, baseSpeed: 80, currentSpeed: 80, variant: 1, brakeTimer: 0 },
    { type: 'car', laneIdx: 1, pos: 44 * S, baseSpeed: 72, currentSpeed: 72, variant: 1, brakeTimer: 0 },
    { type: 'bike', laneIdx: 1, pos: 18 * S, baseSpeed: 78, currentSpeed: 78, variant: 3, brakeTimer: 0 },
    // Làn 2: Nguyễn Thị Minh Khai chiều Bắc -> Nam (laneTile = 53, stopTile = 24)
    { type: 'bike', laneIdx: 2, pos: 4 * S, baseSpeed: 78, currentSpeed: 78, variant: 2, brakeTimer: 0 },
    { type: 'car', laneIdx: 2, pos: 17 * S, baseSpeed: 68, currentSpeed: 68, variant: 2, brakeTimer: 0 },
    { type: 'bike', laneIdx: 2, pos: 35 * S, baseSpeed: 80, currentSpeed: 80, variant: 0, brakeTimer: 0 },
    // Làn 3: Nguyễn Thị Minh Khai chiều Nam -> Bắc (laneTile = 55, stopTile = 32)
    { type: 'bike', laneIdx: 3, pos: 41 * S, baseSpeed: 78, currentSpeed: 78, variant: 1, brakeTimer: 0 },
    { type: 'car', laneIdx: 3, pos: 26 * S, baseSpeed: 70, currentSpeed: 70, variant: 0, brakeTimer: 0 },
    { type: 'bike', laneIdx: 3, pos: 10 * S, baseSpeed: 76, currentSpeed: 76, variant: 3, brakeTimer: 0 },
    // Làn 4: Làn xe đạp học sinh sát vỉa hè Bắc Quang Trung (laneTile = 26, stopTile = 58)
    { type: 'bicycle', laneIdx: 4, pos: 48 * S, baseSpeed: 46, currentSpeed: 46, variant: 0, brakeTimer: 0 },
    { type: 'bicycle', laneIdx: 4, pos: 22 * S, baseSpeed: 44, currentSpeed: 44, variant: 0, brakeTimer: 0 }
  ];

  function getVehicleSpan(v, axis) {
    if (v.type === 'car') return axis === 'x' ? 72 : 66;
    if (v.type === 'bicycle') return 44;
    return 48;
  }

  function getVehicleBox(v, lane) {
    const span = getVehicleSpan(v, lane.axis);
    if (lane.axis === 'x') {
      const topPad = v.type === 'car' ? 6 : 8;
      const h = v.type === 'car' ? 24 : 20;
      return { x1: v.pos + 5, y1: lane.laneTile * S + topPad, x2: v.pos + span - 5, y2: lane.laneTile * S + topPad + h };
    }
    const leftPad = v.type === 'car' ? 5 : 9;
    const w = v.type === 'car' ? 24 : 16;
    return { x1: lane.laneTile * S + leftPad, y1: v.pos + 5, x2: lane.laneTile * S + leftPad + w, y2: v.pos + span - 5 };
  }

  function boxesOverlap(a, b) {
    return a.x1 < b.x2 && a.x2 > b.x1 && a.y1 < b.y2 && a.y2 > b.y1;
  }

  function getTrafficLight(time) {
    const cycle = time % 14;
    if (cycle < 5.5) return { x: 'green', y: 'red' };
    if (cycle < 7.0) return { x: 'yellow', y: 'red' };
    if (cycle < 12.5) return { x: 'red', y: 'green' };
    return { x: 'red', y: 'yellow' };
  }

  function addFloatingShout(x, y, text) {
    floatingShouts.push({ x, y, text, timer: 3.6 });
    if (floatingShouts.length > 5) floatingShouts.shift();
  }

  // Kiểm tra người chơi có đang bước đè vào chiếc xe đang dừng đèn đỏ hay không (chặn vật lý để không đi xuyên qua xe!)
  function isBlockedByVehicle(map, nextX, nextY) {
    if (!map || !map.trafficLanes) return false;
    const pBox = { x1: nextX + 7, y1: nextY + 14, x2: nextX + 25, y2: nextY + 29 };
    for (const v of trafficVehicles) {
      if ((v.currentSpeed || 0) >= 12) continue; // Xe đang chạy sẽ xử lý bằng sự kiện tông té ngã!
      const lane = map.trafficLanes[v.laneIdx];
      if (!lane) continue;
      if (boxesOverlap(pBox, getVehicleBox(v, lane))) return true;
    }
    return false;
  }

  // ===== MÔ PHỎNG GIAO THÔNG THÔNG MINH: GIỮ KHOẢNG CÁCH AN TOÀN ĐÈN ĐỎ & VA CHẠM TÉ NGÃ CHÂN THỰC =====
  function stepTraffic(map, state, dt, time, onHitPlayer) {
    for (let i = floatingShouts.length - 1; i >= 0; i--) {
      floatingShouts[i].timer -= dt;
      if (floatingShouts[i].timer <= 0) floatingShouts.splice(i, 1);
    }

    if (map.trafficLanes) {
      const lights = getTrafficLight(time);
      const maxW = map.layout[0].length * S;
      const maxH = map.layout.length * S;
      const MIN_GAP = 26; // Khoảng cách tối thiểu 26px giữa 2 đuôi/mũi xe — KHÔNG BAO GIỜ DÍNH NHAU!

      exhaustTimer += dt;
      const spawnExhaust = exhaustTimer > 0.16;
      if (spawnExhaust) exhaustTimer = 0;

      const player = state.player;
      const pCenterX = player.x + 16;
      const pCenterY = player.y + 20;

      for (let i = 0; i < trafficVehicles.length; i++) {
        const v = trafficVehicles[i];
        const lane = map.trafficLanes[v.laneIdx];
        if (!lane) continue;

        const span = getVehicleSpan(v, lane.axis);
        const limit = lane.axis === 'x' ? maxW : maxH;
        const loopSpan = limit + 6 * S;
        const light = lane.axis === 'x' ? lights.x : lights.y;

        if (v.brakeTimer > 0) v.brakeTimer = Math.max(0, v.brakeTimer - dt);

        let targetSpeed = v.baseSpeed;
        let mustStop = v.brakeTimer > 0;

        // 1. Dừng đúng trước vạch dừng đèn đỏ / đèn vàng
        const frontBumper = lane.dir > 0 ? v.pos + span : v.pos;
        const stopLineCoord = lane.dir > 0 ? (lane.stopTile + 1) * S - 6 : lane.stopTile * S + 6;
        const distToStop = (stopLineCoord - frontBumper) * lane.dir;
        if (light !== 'green' && distToStop >= -4 && distToStop <= 36) {
          mustStop = true;
        }

        // 2. Nối đuôi giữ khoảng cách với xe phía trước trên CÙNG LÀN (tuyệt đối không đè lên nhau!)
        for (let j = 0; j < trafficVehicles.length; j++) {
          if (i === j) continue;
          const u = trafficVehicles[j];
          if (u.laneIdx !== v.laneIdx) continue;
          const uSpan = getVehicleSpan(u, lane.axis);
          const vCenter = v.pos + span / 2;
          const uCenter = u.pos + uSpan / 2;
          const rawDelta = (uCenter - vCenter) * lane.dir;
          const cyclicDist = ((rawDelta % loopSpan) + loopSpan) % loopSpan;

          if (cyclicDist > 0 && cyclicDist < loopSpan * 0.48) {
            const bumperGap = cyclicDist - (span + uSpan) / 2;
            if (bumperGap < 0) {
              // Tách ngay lập tức nếu vừa khởi tạo hoặc vòng lặp chạm nhau
              v.pos -= lane.dir * (Math.abs(bumperGap) + MIN_GAP);
              mustStop = true;
            } else if (bumperGap < MIN_GAP) {
              mustStop = true;
            } else if (bumperGap < MIN_GAP + 38) {
              targetSpeed = Math.min(targetSpeed, Math.max(0, (u.currentSpeed || 0) * 0.92));
            }
          }
        }

        // 3. Nếu người chơi vừa bị ngã đang lồm cồm đứng dậy (invulnTimer > 0), các xe phía sau tự động phanh dừng cách 42px (không cán qua người chơi!)
        if ((player.invulnTimer || 0) > 0) {
          const vLaneCenter = lane.laneTile * S + 16;
          const lateralDist = lane.axis === 'x' ? Math.abs(pCenterY - vLaneCenter) : Math.abs(pCenterX - vLaneCenter);
          const pAlong = lane.axis === 'x' ? pCenterX : pCenterY;
          const distToPlayer = (pAlong - frontBumper) * lane.dir;
          if (lateralDist < 26 && distToPlayer > -16 && distToPlayer < 46) {
            mustStop = true;
          }
        }

        v.currentSpeed = mustStop ? 0 : targetSpeed;
        v.moving = v.currentSpeed > 5;

        if (v.moving) {
          v.pos += lane.dir * v.currentSpeed * dt;
          if (lane.dir > 0 && v.pos > limit + 3 * S) v.pos = -3 * S;
          if (lane.dir < 0 && v.pos < -3 * S) v.pos = limit + 3 * S;

          if (spawnExhaust && v.type !== 'bicycle' && exhaustPuffs.length < 30) {
            const ex = lane.axis === 'x' ? v.pos + (lane.dir > 0 ? 4 : span - 4) : lane.laneTile * S + 16;
            const ey = lane.axis === 'x' ? lane.laneTile * S + 24 : v.pos + (lane.dir > 0 ? 4 : span - 4);
            exhaustPuffs.push({ x: ex, y: ey, r: 2, life: 0.42 });
          }
        }

        // 4. Kiểm tra va chạm trực tiếp giữa Xe và Người chơi ngoài đường lớn!
        const pBox = { x1: player.x + 7, y1: player.y + 13, x2: player.x + 25, y2: player.y + 29 };
        const vBox = getVehicleBox(v, lane);
        if (boxesOverlap(pBox, vBox)) {
          if (v.currentSpeed >= 12 && (player.invulnTimer || 0) <= 0) {
            // Xe phanh gấp + lùi nhẹ 8px để tách khỏi người chơi, kích hoạt hiệu ứng té ngã & người dân la lên!
            v.brakeTimer = 2.2;
            v.currentSpeed = 0;
            v.moving = false;
            v.pos -= lane.dir * 8;
            if (onHitPlayer) onHitPlayer(v, lane);
          }
        }
      }
    }

    for (let i = exhaustPuffs.length - 1; i >= 0; i--) {
      const p = exhaustPuffs[i];
      p.life -= dt;
      p.y -= 8 * dt;
      p.r += 4 * dt;
      if (p.life <= 0) exhaustPuffs.splice(i, 1);
    }

    // Đàn chim sẻ / bồ câu phản ứng theo từng bản đồ ngoài trời
    if (!map.isIndoor && state.player) {
      for (const b of streetBirds) {
        if (b.mapId !== map.id) continue;
        b.timer += dt;
        const dist = Math.hypot(state.player.x + 16 - b.x, state.player.y + 20 - b.y);
        if (b.state === 'ground') {
          if (dist < 62) {
            b.state = 'fly_up';
            b.vx = (b.x - (state.player.x + 16)) * 1.6 + (Math.random() - 0.5) * 30;
            b.vy = -18 - Math.random() * 14;
          } else if (Math.sin(b.timer * 3.1) > 0.92) {
            b.x = b.homeX + Math.sin(b.timer * 1.7) * 8;
            b.y = b.homeY + Math.cos(b.timer * 1.3) * 5;
          }
        } else if (b.state === 'fly_up') {
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.z += 55 * dt;
          if (b.z > 54) b.state = 'glide_back';
        } else if (b.state === 'glide_back') {
          const distHome = Math.hypot(state.player.x + 16 - b.homeX, state.player.y + 20 - b.homeY);
          if (distHome > 82) {
            b.x += (b.homeX - b.x) * 2.2 * dt;
            b.y += (b.homeY - b.y) * 2.2 * dt;
            b.z = Math.max(0, b.z - 38 * dt);
            if (b.z <= 0.5 && Math.hypot(b.homeX - b.x, b.homeY - b.y) < 6) {
              b.z = 0;
              b.state = 'ground';
            }
          }
        }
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

  function isWalkableFloorOrProp(ch) {
    return !!ch && ch !== 'w' && ch !== 'd';
  }

  function drawIndoorWall(ctx, map, gx, gy) {
    const A = window.GameAssets;
    const x = gx * S;
    const y = gy * S;
    const up = map.layout[gy - 1]?.[gx];
    const dn = map.layout[gy + 1]?.[gx];
    const dn2 = map.layout[gy + 2]?.[gx];
    const lt = map.layout[gy]?.[gx - 1];
    const rt = map.layout[gy]?.[gx + 1];

    const isHorizontalRun = lt === 'w' || rt === 'w' || lt === 'd' || rt === 'd';
    const isOuterColumn = gx === 0 || gx === map.layout[0].length - 1;
    const isPartitionCol =
      (map.id === 'home' && (gx === 7 || gx === 16) && gy >= 1 && gy <= 8) ||
      ((map.id === 'house_hung' || map.id === 'house_khanh') && (gx === 9 || gx === 10) && gy >= 3 && gy <= 9);

    if (map.id === 'home' && (gy === 9 || gy === 10) && !isOuterColumn) {
      if (gy === 9) {
        drawPitchedRoof(ctx, x, y + 2, S, 30, '#c24938', '#993426', '#df6653', '#7f2318');
      } else {
        ctx.fillStyle = '#f5e2b3';
        ctx.fillRect(x, y, S, S);
        ctx.fillStyle = '#d4b483';
        ctx.fillRect(x, y, S, 4);
        ctx.fillStyle = '#64748b';
        ctx.fillRect(x, y + S - 6, S, 6);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.16)';
        ctx.fillRect(x, y + S, S, 4);
        if (gx === 4 || gx === 8 || gx === 15 || gx === 19) {
          A.drawSlice(ctx, 'interiors', 230, 782, 50, 40, x - 6, y + 1, 44, 26);
        }
      }
      return;
    }

    // Tường gỗ ấm riêng cho Nhà Bác Bảy cổ truyền (row 5..6 trong Room_Builder) hoặc tường kem sáng
    const wallUpperRow = map.id === 'house_bacbay' ? 9 * 32 : map.floorStyle === 'aqua_tile' ? 11 * 32 : 7 * 32;
    const wallLowerRow = map.id === 'house_bacbay' ? 10 * 32 : map.floorStyle === 'aqua_tile' ? 12 * 32 : 8 * 32;

    if (isHorizontalRun && !isOuterColumn && !isPartitionCol) {
      if (isWalkableFloorOrProp(dn)) {
        if (!A.drawSlice(ctx, 'room_builder', 1 * 32, wallLowerRow, 32, 32, x, y, S, S)) {
          ctx.fillStyle = '#efe0b9';
          ctx.fillRect(x, y, S, S);
        }
        ctx.fillStyle = 'rgba(15, 23, 42, 0.12)';
        ctx.fillRect(x, y + S, S, 4);
        return;
      }
      if (dn === 'w' && isWalkableFloorOrProp(dn2)) {
        if (!A.drawSlice(ctx, 'room_builder', 1 * 32, wallUpperRow, 32, 32, x, y, S, S)) {
          ctx.fillStyle = '#f5e8c7';
          ctx.fillRect(x, y, S, S);
        }
        return;
      }
    }

    ctx.fillStyle = '#252b3d';
    ctx.fillRect(x, y, S, S);
    ctx.fillStyle = '#4f5b78';
    if (up && up !== 'w') ctx.fillRect(x, y, S, 3);
    if (dn && dn !== 'w') ctx.fillRect(x, y + S - 4, S, 4);
    if (lt && lt !== 'w') {
      ctx.fillRect(x, y, 3, S);
      ctx.fillStyle = '#d6ccb8';
      ctx.fillRect(x, y, 1, S);
    }
    if (rt && rt !== 'w') {
      ctx.fillStyle = '#4f5b78';
      ctx.fillRect(x + S - 3, y, 3, S);
      ctx.fillStyle = '#d6ccb8';
      ctx.fillRect(x + S - 1, y, 1, S);
    }
  }

  function drawSmartFence(ctx, map, gx, gy) {
    const A = window.GameAssets;
    const x = gx * S;
    const y = gy * S;
    const up = map.layout[gy - 1]?.[gx] === 'P';
    const dn = map.layout[gy + 1]?.[gx] === 'P';
    const lt = map.layout[gy]?.[gx - 1] === 'P';
    const rt = map.layout[gy]?.[gx + 1] === 'P';

    ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
    ctx.fillRect(x + 3, y + S - 4, S, 6);

    if ((lt || rt) && !up && !dn) {
      const wallCol = (gx % 4) * 32;
      if (A.drawSlice(ctx, 'cainos_wall', 32 + wallCol, 192, 32, 48, x, y - 4, S, S + 4)) return;
    }

    if ((up || dn) && !lt && !rt) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
      ctx.fillRect(x + 19, y, 6, S);
      if (A.drawSlice(ctx, 'cainos_wall', 288, 32 + (gy % 3) * 32, 16, 32, x + 8, y, 16, S)) return;
    }

    A.drawSlice(ctx, 'cainos_props', 32, 18, 39, 46, x + 1, y - 8, 30, 38);
  }

  function drawPondTile(ctx, map, gx, gy, time) {
    const x = gx * S;
    const y = gy * S;
    const up = map.layout[gy - 1]?.[gx] !== '~';
    const dn = map.layout[gy + 1]?.[gx] !== '~';
    const lt = map.layout[gy]?.[gx - 1] !== '~';
    const rt = map.layout[gy]?.[gx + 1] !== '~';

    ctx.fillStyle = '#0284c7';
    ctx.fillRect(x, y, S, S);
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(x + 2, y + 2, S - 4, S - 4);

    const wave = Math.sin(time * 2.8 + gx * 1.3 + gy * 0.9);
    ctx.fillStyle = 'rgba(186, 230, 253, 0.65)';
    ctx.fillRect(x + 6 + Math.round(wave * 3), y + 9, 9, 2);
    ctx.fillRect(x + 15 - Math.round(wave * 2), y + 21, 8, 2);

    ctx.fillStyle = '#cbd5e1';
    if (up) {
      ctx.fillRect(x, y, S, 5);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(x, y + 5, S, 3);
      ctx.fillStyle = '#cbd5e1';
    }
    if (dn) ctx.fillRect(x, y + S - 4, S, 4);
    if (lt) ctx.fillRect(x, y, 4, S);
    if (rt) ctx.fillRect(x + S - 4, y, 4, S);

    if ((gx + gy) % 3 === 0 && !up && !lt) {
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.ellipse(x + 16, y + 16, 7, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(x + 12, y + 14, 7, 3);
      if ((gx * gy) % 2 === 0) {
        ctx.fillStyle = '#f472b6';
        ctx.fillRect(x + 14, y + 11, 5, 4);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(x + 16, y + 12, 2, 2);
      }
    }

    if (gx === 45 && gy === 35) {
      for (let k = 0; k < 2; k++) {
        const ang = time * 1.1 + k * Math.PI;
        const kx = x + 16 + Math.cos(ang) * 28;
        const ky = y + 24 + Math.sin(ang * 2) * 14;
        ctx.fillStyle = k === 0 ? '#f97316' : '#facc15';
        ctx.fillRect(Math.round(kx), Math.round(ky), 6, 3);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.round(kx + 2), Math.round(ky + 1), 2, 1);
      }
    }
  }

  // ===== MẶT SÂN BÓNG RỔ CHUẨN ẢNH VỆ TINH THCS NGUYỄN HUỆ (cột 10..19, hàng 21..32 trong school_campus!) =====
  function drawBasketballCourtTile(ctx, gx, gy) {
    const x = gx * S;
    const y = gy * S;
    // Nền sân xanh lục thể thao + khu vực hình thang dưới rổ sơn đỏ đất nung đúng y ảnh vệ tinh!
    const inPaintKey = gx >= 13 && gx <= 16 && (gy <= 23 || gy >= 30);
    ctx.fillStyle = inPaintKey ? '#b85342' : '#3d7c58';
    ctx.fillRect(x, y, S, S);
    ctx.fillStyle = inPaintKey ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.03)';
    ctx.fillRect(x + 1, y + 1, S - 2, S - 2);

    // Kẻ vạch sơn trắng sắc nét: biên dọc, biên ngang, vạch giữa sân, vòng tròn trung tâm & khu 3 giây!
    ctx.fillStyle = '#f1f5f9';
    if (gx === 10) ctx.fillRect(x + 2, y, 2, S);
    if (gx === 19) ctx.fillRect(x + S - 4, y, 2, S);
    if (gy === 21) ctx.fillRect(x, y + 2, S, 2);
    if (gy === 32) ctx.fillRect(x, y + S - 4, S, 2);
    if (gy === 26) ctx.fillRect(x, y + S - 1, S, 2); // Vạch giữa sân

    if (inPaintKey) {
      if (gx === 13) ctx.fillRect(x, y, 2, S);
      if (gx === 16) ctx.fillRect(x + S - 2, y, 2, S);
      if (gy === 23) ctx.fillRect(x, y + S - 2, S, 2);
      if (gy === 30) ctx.fillRect(x, y, S, 2);
    }

    // Vòng tròn đỏ ở tâm sân bóng rổ (cột 14..15, hàng 26..27) đúng y ảnh vệ tinh!
    if (gx === 14 && gy === 26) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(x + S, y + S, 20, 0, Math.PI * 2);
      ctx.fillStyle = '#b85342';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#f1f5f9';
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawTrimmedHedge(ctx, x, y, gx, gy) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.26)';
    ctx.fillRect(x + 2, y + 23, S - 2, 7);

    ctx.fillStyle = '#181c28';
    ctx.fillRect(x + 1, y + 5, S - 2, 22);
    ctx.fillStyle = '#14532d';
    ctx.fillRect(x + 2, y + 18, S - 4, 8);
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(x + 2, y + 7, S - 4, 13);
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(x + 4, y + 7, S - 8, 5);
    ctx.fillRect(x + 6, y + 12, 6, 3);
    ctx.fillRect(x + 18, y + 12, 6, 3);

    if ((gx + gy) % 2 === 0) {
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(x + 8, y + 10, 3, 3);
      ctx.fillStyle = '#fda4af';
      ctx.fillRect(x + 21, y + 14, 3, 3);
    }
  }

  function drawFlowerbed(ctx, x, y, gx, gy, time) {
    const sway = Math.round(Math.sin(time * 2.5 + gx + gy) * 1);
    const palette = (gx + gy) % 3 === 0
      ? ['#ef4444', '#fde047']
      : (gx + gy) % 3 === 1
      ? ['#ec4899', '#fbcfe8']
      : ['#f59e0b', '#fef08a'];

    for (const [fx, fy] of [[5, 7], [16, 6], [24, 10], [8, 19], [19, 18], [25, 23]]) {
      ctx.fillStyle = '#15803d';
      ctx.fillRect(x + fx, y + fy + 2, 4, 4);
      ctx.fillStyle = palette[0];
      ctx.fillRect(x + fx + sway, y + fy, 4, 4);
      ctx.fillStyle = palette[1];
      ctx.fillRect(x + fx + 1 + sway, y + fy + 1, 2, 2);
    }
  }

  function drawBaseTile(ctx, map, ch, gx, gy, time) {
    const { tiles } = window.GameSprites;
    const A = window.GameAssets;
    const x = gx * S;
    const y = gy * S;
    const v2 = (gx * 7 + gy * 13) & 1;
    const v4x = (gx * 3 + gy * 5) & 3;
    const v4y = (gx * 7 + gy * 2) & 3;

    if (map.floorStyle === 'school_ceramic' && ch !== 'w') {
      if (gx === 1 || gx === 18 || gy === 3 || gy === 12 || gx === 9 || gx === 10) {
        if (A.drawIcon(ctx, 'classroom_tile', x, y, S, S)) return;
      } else {
        ctx.fillStyle = '#bdc4b3';
        ctx.fillRect(x, y, S, S);
        ctx.fillStyle = '#e7e3cc';
        ctx.fillRect(x + 1, y + 1, S - 1, S - 1);
        return;
      }
    }
    if (map.id === 'school_campus' && (ch === 'f' || ch === 'z' || ch === 'q')) {
      const sportsCourt = gx >= 36 && gx <= 41 && gy >= 29 && gy <= 32;
      if (!sportsCourt && A.drawIcon(ctx, 'courtyard_brick', x, y, S, S)) {
        if (ch === 'q') {
          ctx.fillStyle = 'rgba(255,244,208,0.42)';
          ctx.fillRect(x, y, S, S);
          if (gx === 27 || gx === 30) {
            ctx.fillStyle = '#a4775e';
            ctx.fillRect(x + 2, y, 3, S);
          }
        }
        return;
      }
    }
    if (ch === 'w') {
      drawIndoorWall(ctx, map, gx, gy);
      return;
    }

    if (ch === '~') {
      drawPondTile(ctx, map, gx, gy, time);
      return;
    }

    if (ch === 'J') {
      drawBasketballCourtTile(ctx, gx, gy);
      return;
    }

    if (ch === ',' || ch === 'm' || ch === 'h') {
      if (!A.drawSlice(ctx, 'cainos_grass', 128 + v4x * 32, v4y * 32, 32, 32, x, y, S, S)) {
        ctx.fillStyle = '#4d9b36';
        ctx.fillRect(x, y, S, S);
      }
      ctx.fillStyle = 'rgba(74, 222, 128, 0.14)';
      ctx.fillRect(x, y, S, S);
      if (ch === 'm') drawFlowerbed(ctx, x, y, gx, gy, time);
      if (ch === 'h') drawTrimmedHedge(ctx, x, y, gx, gy);
      return;
    }

    if (ch === 'q' || (!map.isIndoor && (ch === 'A' || ch === 'F'))) {
      if (!A.drawSlice(ctx, 'cainos_stone', 192, 32, 32, 32, x, y, S, S)) {
        ctx.drawImage(tiles.viaHe[v2], x, y);
      }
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
      // Sân đá cầu giờ ra chơi trong school_campus (cột 37..40, hàng 29..32)
      if (map.id === 'school_campus' && gx >= 37 && gx <= 40 && gy >= 29 && gy <= 32) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        if (gx === 37) ctx.fillRect(x + 4, y, 2, S);
        if (gx === 40) ctx.fillRect(x + S - 6, y, 2, S);
        if (gy === 29) ctx.fillRect(x, y + 4, S, 2);
        if (gy === 32) ctx.fillRect(x, y + S - 6, S, 2);
        if (gy === 30) ctx.fillRect(x, y + S - 1, S, 2);
      }
      return;
    }

    const isHomeCourtyard = map.id === 'home' && gy >= 11;
    if (ch === 'y' || ch === 'x' || (ch === 'g' && isHomeCourtyard)) {
      A.drawSlice(ctx, 'room_builder', (11 + v2) * 32, 5 * 32, 32, 32, x, y, S, S);
    } else if (ch === 'a' || ch === 'E' || ch === 'G') {
      A.drawSlice(ctx, 'room_builder', (11 + v2) * 32, 11 * 32, 32, 32, x, y, S, S);
      if (map.id === 'home' && gy === 11 && gx === 11) {
        ctx.fillStyle = '#7c2d12';
        ctx.fillRect(x + 6, y + 3, S * 2 - 12, 16);
        ctx.fillStyle = '#d97706';
        ctx.fillRect(x + 8, y + 5, S * 2 - 16, 12);
      }
    } else if (ch === 'f' || ch === 'b' || ch === 'k' || ch === 'c' || ch === 'v' || ch === 'u' || ch === 'd' || ch === 'r' || ch === 't' || ch === 'g') {
      if (map.floorStyle === 'herringbone') {
        A.drawSlice(ctx, 'room_builder', (11 + v2) * 32, 13 * 32, 32, 32, x, y, S, S);
      } else if (map.floorStyle === 'aqua_tile') {
        A.drawSlice(ctx, 'room_builder', (11 + v2) * 32, 9 * 32, 32, 32, x, y, S, S);
      } else if (map.floorStyle === 'wood_classroom') {
        A.drawSlice(ctx, 'room_builder', (14 + v2) * 32, 7 * 32, 32, 32, x, y, S, S);
      } else if (map.id === 'home' && gx >= 1 && gx <= 6 && gy >= 3 && gy <= 8) {
        A.drawSlice(ctx, 'room_builder', (11 + v2) * 32, 13 * 32, 32, 32, x, y, S, S);
      } else if (map.id === 'home' && gx >= 17 && gx <= 22 && gy >= 3 && gy <= 8) {
        A.drawSlice(ctx, 'room_builder', (11 + v2) * 32, 9 * 32, 32, 32, x, y, S, S);
      } else {
        A.drawSlice(ctx, 'room_builder', (11 + v2) * 32, 7 * 32, 32, 32, x, y, S, S);
      }
    } else if (ch === 'R') {
      ctx.drawImage(tiles.road[v2], x, y);
      if (!map.isIndoor) {
        if (gx === 50 && gy >= 26 && gy <= 30) {
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(x + S - 5, y, 4, S);
        } else if (gx === 58 && gy >= 26 && gy <= 30) {
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(x + 1, y, 4, S);
        } else if (gy === 24 && gx >= 52 && gx <= 56) {
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(x, y + S - 5, S, 4);
        } else if (gy === 32 && gx >= 52 && gx <= 56) {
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
      const onGrassPatch =
        map.layout[gy]?.[gx - 1] === ',' ||
        map.layout[gy]?.[gx + 1] === ',' ||
        map.layout[gy - 1]?.[gx] === ',' ||
        map.layout[gy + 1]?.[gx] === ',';
      if (!map.isIndoor && ch === 'T' && onGrassPatch) {
        A.drawSlice(ctx, 'cainos_grass', 128 + v4x * 32, v4y * 32, 32, 32, x, y, S, S);
        ctx.fillStyle = 'rgba(74, 222, 128, 0.14)';
        ctx.fillRect(x, y, S, S);
      } else if (map.id === 'school_campus') {
        A.drawSlice(ctx, 'room_builder', (11 + v2) * 32, 7 * 32, 32, 32, x, y, S, S);
      } else {
        if (!A.drawSlice(ctx, 'kenney_city', 64, 320, 16, 16, x, y, S, S)) {
          A.drawSlice(ctx, 'room_builder', (14 + v2) * 32, 7 * 32, 32, 32, x, y, S, S);
        }
      }

      const up = map.layout[gy - 1]?.[gx];
      const dn = map.layout[gy + 1]?.[gx];
      const lt = map.layout[gy]?.[gx - 1];
      const rt = map.layout[gy]?.[gx + 1];
      const nearCorner = gx >= 48 && gx <= 60 && gy >= 23 && gy <= 33;
      const curbLight = nearCorner && (gx + gy) % 2 === 0 ? '#ef4444' : '#f1f5f9';

      if (isRoadChar(dn)) {
        ctx.fillStyle = curbLight;
        ctx.fillRect(x, y + S - 5, S, 3);
        ctx.fillStyle = '#334155';
        ctx.fillRect(x, y + S - 2, S, 2);
      }
      if (isRoadChar(up)) {
        ctx.fillStyle = curbLight;
        ctx.fillRect(x, y, S, 3);
      }
      if (isRoadChar(rt)) {
        ctx.fillStyle = curbLight;
        ctx.fillRect(x + S - 4, y, 3, S);
        ctx.fillStyle = '#334155';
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
        A.drawSlice(ctx, 'cainos_grass', 128 + v4x * 32, v4y * 32, 32, 32, x, y, S, S);
      }
      drawSmartFence(ctx, map, gx, gy);
      return;
    } else if (ch === 'H' || ch === 'Q' || ch === 'S' || ch === 'B' || ch === 'M' || ch === 'N') {
      if (map.id === 'school_campus') {
        A.drawSlice(ctx, 'cainos_stone', 192, 32, 32, 32, x, y, S, S);
      } else if (!A.drawSlice(ctx, 'kenney_city', 64, 320, 16, 16, x, y, S, S)) {
        A.drawSlice(ctx, 'room_builder', (14 + v2) * 32, 7 * 32, 32, 32, x, y, S, S);
      }
      return;
    }

    drawTileProps(ctx, map, ch, x, y, gx, gy, time);
  }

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

  function drawSchoolMonument(ctx, x, y, time) {
    const w = 4 * S;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
    ctx.beginPath();
    ctx.moveTo(x + 8, y + 36);
    ctx.lineTo(x + w + 8, y + 36);
    ctx.lineTo(x + w + 10, y + 6);
    ctx.lineTo(x + w, y + 2);
    ctx.lineTo(x + 4, y + 30);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#181c28';
    ctx.fillRect(x, y - 6, w, 40);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(x + 1, y - 5, w - 2, 38);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(x + 1, y + 29, w - 2, 4);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(x + 4, y - 3, w - 8, 32);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(x + 7, y - 1, w - 14, 26);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(x + 7, y + 21, w - 14, 4);

    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(x + w / 2 - 12, y + 21, 24, 13);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(x + w / 2 - 10, y + 21, 20, 12);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(x + w / 2 - 11, y + 21, 1, 12);
    ctx.fillRect(x + w / 2 + 10, y + 21, 1, 12);

    for (const pxOff of [10, w - 26]) {
      ctx.fillStyle = '#181c28';
      ctx.fillRect(x + pxOff, y + 7, 16, 14);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(x + pxOff + 1, y + 12, 14, 8);
      ctx.fillStyle = '#15803d';
      ctx.fillRect(x + pxOff, y + 5, 16, 8);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(x + pxOff + 2, y + 4, 4, 4);
      ctx.fillRect(x + pxOff + 10, y + 5, 4, 4);
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(x + pxOff + 6, y + 3, 4, 4);
    }

    ctx.drawImage(window.GameSprites.uncleHoStatue, x + 22, y - 62);

    const poleX = x + 88;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.18)';
    ctx.fillRect(poleX + 5, y + 14, 24, 4);
    ctx.fillStyle = '#181c28';
    ctx.fillRect(poleX - 8, y + 7, 22, 13);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(poleX - 7, y + 8, 20, 6);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(poleX - 7, y + 14, 20, 5);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(poleX - 4, y + 4, 14, 4);

    ctx.fillStyle = '#181c28';
    ctx.fillRect(poleX + 1, y - 68, 5, 73);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(poleX + 2, y - 67, 2, 71);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(poleX + 4, y - 67, 1, 71);
    ctx.fillStyle = '#181c28';
    ctx.fillRect(poleX, y - 73, 7, 6);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(poleX + 1, y - 72, 5, 4);

    const flagX = poleX + 6;
    const flagY = y - 67;
    const flagW = 36;
    const flagH = 24;
    const t = (time || 0) * 4.5;

    for (let i = 0; i < flagW; i++) {
      const waveY = Math.sin(t - i * 0.22) * (2.0 * (i / flagW));
      const shade = Math.cos(t - i * 0.22) > 0.35 ? '#ef233c' : Math.cos(t - i * 0.22) < -0.35 ? '#b91c1c' : '#da251d';
      ctx.fillStyle = '#181c28';
      ctx.fillRect(flagX + i, Math.round(flagY + waveY) - 1, 1, flagH + 2);
      ctx.fillStyle = shade;
      ctx.fillRect(flagX + i, Math.round(flagY + waveY), 1, flagH);
    }
    const rightWave = Math.round(Math.sin(t - (flagW - 1) * 0.22) * 2.0);
    ctx.fillStyle = '#181c28';
    ctx.fillRect(flagX + flagW, flagY + rightWave, 1, flagH);

    const midWave = Math.sin(t - (flagW * 0.48) * 0.22) * 1.0;
    drawVietnameseStar(ctx, flagX + flagW * 0.48, flagY + flagH * 0.5 + midWave, 6.6, 2.6);
  }

  function drawTileProps(ctx, map, ch, x, y, gx, gy, time) {
    const A = window.GameAssets;

    switch (ch) {
      case 'd': {
        if (map.isIndoor) {
          const isPartitionDoor =
            (map.id === 'home' && (gx === 7 || gx === 16)) ||
            ((map.id === 'house_hung' || map.id === 'house_khanh') && (gx === 9 || gx === 10) && gy <= 9);
          if (isPartitionDoor) {
            ctx.fillStyle = '#8c5e3c';
            ctx.fillRect(x + 10, y, 12, S);
            ctx.fillStyle = '#d4a373';
            ctx.fillRect(x + 12, y, 8, S);
          } else {
            const upTile = map.layout[gy - 1]?.[gx];
            const ltTile = map.layout[gy]?.[gx - 1];
            if (upTile !== 'd' && ltTile !== 'd') {
              ctx.fillStyle = '#5c3a21';
              ctx.fillRect(x - 4, y + 4, S * 2 + 8, 6);
              ctx.fillStyle = '#181c28';
              ctx.fillRect(x - 5, y + 8, 12, S * 2 - 10);
              ctx.fillStyle = '#b07d4f';
              ctx.fillRect(x - 4, y + 9, 10, S * 2 - 12);
              ctx.fillStyle = '#fbbf24';
              ctx.fillRect(x + 3, y + 28, 2, 4);
              ctx.fillStyle = '#181c28';
              ctx.fillRect(x + S * 2 - 7, y + 8, 12, S * 2 - 10);
              ctx.fillStyle = '#b07d4f';
              ctx.fillRect(x + S * 2 - 6, y + 9, 10, S * 2 - 12);
              ctx.fillStyle = '#fbbf24';
              ctx.fillRect(x + S * 2 - 5, y + 28, 2, 4);
            }
          }
        }
        break;
      }

      case 'x':
        ctx.drawImage(window.GameSprites.parkedBicycle, x - 3, y - 2);
        break;

      case 'g':
        if (map.id !== 'home' || gy >= 11) {
          ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
          ctx.beginPath();
          ctx.ellipse(x + 16, y + 27, 11, 4, 0, 0, Math.PI * 2);
          ctx.fill();
          A.drawSlice(ctx, 'interiors', 334, 1426, 36, 62, x + 2, y - 14, 28, 44);
        }
        break;

      case 'T': {
        const isSchoolTree = map.id === 'school_campus' || (!map.isIndoor && gx >= 14 && gx <= 31 && gy >= 19 && gy <= 22);
        const onGrassPatch =
          map.layout[gy]?.[gx - 1] === ',' ||
          map.layout[gy]?.[gx + 1] === ',' ||
          map.layout[gy - 1]?.[gx] === ',' ||
          map.layout[gy + 1]?.[gx] === ',';

        if (isSchoolTree && !onGrassPatch) {
          ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
          ctx.fillRect(x + 1, y + 12, 32, 21);
          ctx.fillStyle = '#7c2d12';
          ctx.fillRect(x, y + 10, 32, 20);
          ctx.fillStyle = '#ea580c';
          ctx.fillRect(x + 1, y + 11, 30, 5);
          ctx.fillStyle = '#57534e';
          ctx.fillRect(x + 4, y + 15, 24, 11);
        } else if (!map.isIndoor && !onGrassPatch) {
          ctx.fillStyle = 'rgba(15, 23, 42, 0.2)';
          ctx.fillRect(x + 2, y + 15, 30, 17);
          ctx.fillStyle = '#475569';
          ctx.fillRect(x + 1, y + 13, 30, 17);
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(x + 2, y + 14, 28, 15);
          ctx.fillStyle = '#57534e';
          ctx.fillRect(x + 5, y + 17, 22, 10);
        }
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

      case 'G': {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
        ctx.beginPath();
        ctx.ellipse(x + 16, y + 28, 12, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#181c28';
        ctx.fillRect(x + 7, y + 18, 18, 11);
        ctx.fillStyle = '#c2410c';
        ctx.fillRect(x + 8, y + 21, 16, 7);
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(x + 7, y + 19, 18, 3);
        ctx.fillStyle = '#181c28';
        ctx.fillRect(x + 4, y + 5, 24, 15);
        ctx.fillStyle = '#14532d';
        ctx.fillRect(x + 5, y + 13, 22, 6);
        ctx.fillStyle = '#16a34a';
        ctx.fillRect(x + 5, y + 6, 22, 9);
        ctx.fillStyle = '#4ade80';
        ctx.fillRect(x + 8, y + 6, 14, 4);
        for (const [bx, by, col] of [[7, 7, '#ec4899'], [17, 6, '#f43f5e'], [21, 11, '#ec4899'], [12, 10, '#fbcfe8'], [8, 13, '#f472b6']]) {
          ctx.fillStyle = col;
          ctx.fillRect(x + bx, y + by, 4, 3);
        }
        break;
      }

      case 'E':
        ctx.fillStyle = 'rgba(15, 23, 42, 0.26)';
        ctx.fillRect(x + 12, y + 26, 14, 5);
        ctx.fillStyle = '#181c28';
        ctx.fillRect(x + 12, y - 6, 8, 35);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(x + 13, y - 5, 6, 33);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(x + 14, y - 5, 2, 33);
        ctx.fillStyle = '#334155';
        ctx.fillRect(x + 8, y - 4, 16, 3);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x + 9, y - 6, 2, 2);
        ctx.fillRect(x + 21, y - 6, 2, 2);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x + 11, y + 12, 10, 7);
        ctx.fillStyle = '#0284c7';
        ctx.fillRect(x + 13, y + 14, 6, 2);
        break;

      case 'C': {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
        ctx.beginPath();
        ctx.ellipse(x + 16, y + 26, 17, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        A.drawSlice(ctx, 'serene_inside', 64, 240, 16, 16, x - 5, y + 7, 16, 18);
        A.drawSlice(ctx, 'serene_inside', 96, 240, 16, 16, x + 21, y + 7, 16, 18);

        if ((gx + gy) % 2 === 0) {
          const patronCol = (gx * 3 + gy) % 4;
          A.drawSlice(ctx, 'characters_mv', patronCol * 144 + 48, 2 * 96 + 24, 48, 56, x - 12, y - 14, 28, 34);
        }
        if ((gx * 5 + gy) % 3 === 0) {
          const patronCol2 = (gx + gy * 2 + 1) % 4;
          A.drawSlice(ctx, 'characters_mv', patronCol2 * 144 + 48, 1 * 96 + 24, 48, 56, x + 16, y - 14, 28, 34);
        }

        A.drawSlice(ctx, 'serene_inside', 32, 224, 32, 32, x + 4, y + 5, 24, 24);
        const foodChoices = ['food_coffee', 'food_boba', 'food_egg', 'food_coke', 'food_matcha'];
        const f1 = foodChoices[(gx + gy) % foodChoices.length];
        const f2 = foodChoices[(gx * 3 + gy) % foodChoices.length];
        A.drawIcon(ctx, f1, x + 6, y + 5, 11, 11);
        A.drawIcon(ctx, f2, x + 15, y + 7, 11, 11);

        const steamPhase = ((time || 0) * 1.8 + gx * 0.7) % 1;
        ctx.fillStyle = `rgba(255, 255, 255, ${(1 - steamPhase) * 0.55})`;
        ctx.fillRect(x + 10 + Math.sin(time * 3 + gx) * 1.5, y + 3 - steamPhase * 9, 2, 3);
        ctx.fillRect(x + 19 - Math.sin(time * 3 + gy) * 1.5, y + 5 - steamPhase * 8, 2, 3);
        break;
      }

      case 'K':
        A.drawSlice(ctx, 'interiors', 240, 1232, 60, 48, x - 4, y - 4, 40, 34);
        A.drawIcon(ctx, 'food_coffee', x + 8, y - 2, 14, 14);
        break;

      case 'O': {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
        ctx.fillRect(x + 3, y + 26, 26, 4);
        ctx.fillStyle = '#181c28';
        ctx.fillRect(x + 5, y + 16, 3, 13);
        ctx.fillRect(x + 24, y + 16, 3, 13);
        ctx.fillStyle = '#181c28';
        ctx.fillRect(x + 1, y + 1, 30, 19);
        ctx.fillStyle = '#b91c1c';
        ctx.fillRect(x + 2, y + 2, 28, 4);
        ctx.fillStyle = '#1e40af';
        ctx.fillRect(x + 3, y + 6, 26, 13);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + 5, y + 8, 9, 9);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(x + 16, y + 8, 11, 5);
        ctx.fillStyle = '#bae6fd';
        ctx.fillRect(x + 16, y + 14, 8, 3);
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

  function drawFurnitureItem(ctx, f, time) {
    const A = window.GameAssets;
    const dx = f.x * S;
    const dy = f.y * S;
    const dw = f.w * S;
    const dh = f.h * S;

    switch (f.kind) {
      case 'library_stacks':
      case 'canteen_table':
      case 'canteen_counter':
      case 'archive_cabinet':
        A.drawIcon(ctx, f.kind, dx, dy, dw, dh);
        break;
      case 'reading_table': {
        const turningPage = (time + f.y) % 3.8 < 0.5;
        A.drawSlice(ctx, f.kind, turningPage ? 66 : 0, 0, 66, 38, dx, dy, dw, dh);
        break;
      }
      case 'bed_cozy':
        A.drawSlice(ctx, 'serene_inside', 0, 288, 32, 32, dx, dy, dw, dh);
        break;
      case 'bed_lavender':
        // Giường ga sọc tím hồng nhẹ nhàng (nhà bạn Hùng)
        A.drawSlice(ctx, 'serene_inside', 32, 288, 32, 32, dx, dy, dw, dh);
        break;
      case 'bed_classic_white':
        // Giường nệm trắng tinh khôi cổ điển (nhà Bác Bảy)
        A.drawSlice(ctx, 'serene_inside', 64, 288, 32, 32, dx, dy, dw, dh);
        break;
      case 'pc_gaming_desk':
        // Góc bàn máy tính bàn PC màn hình phẳng + thùng máy CPU của Hùng (đã kiểm chứng ảnh cắt!)
        A.drawSlice(ctx, 'interiors', 240, 1232, 60, 48, dx, dy + 8, dw, dh - 8);
        A.drawSlice(ctx, 'interiors', 96, 108, 32, 52, dx + 6, dy - 6, 30, 42);
        A.drawSlice(ctx, 'interiors', 128, 108, 32, 52, dx + 38, dy - 4, 26, 40);
        A.drawSlice(ctx, 'interiors', 64, 1216, 32, 48, dx + 14, dy + dh - 10, 26, 34);
        break;
      case 'sofa_red':
        // Bộ ghế Trường Kỷ / Sofa nệm đỏ đô khung gỗ chạm ấm cúng (sx=256, sy=576, sw=64, sh=54)
        A.drawSlice(ctx, 'interiors', 256, 576, 64, 54, dx, dy, dw, dh);
        break;
      case 'red_armchair':
        // Ghế đơn gỗ nệm đỏ đô đồng bộ (sx=320, sy=576, sw=32, sh=54)
        A.drawSlice(ctx, 'interiors', 320, 576, 32, 54, dx, dy, dw, dh);
        break;
      case 'nightstand_lamp':
        A.drawSlice(ctx, 'interiors', 32, 1824, 32, 46, dx, dy + 6, dw, dh - 6);
        A.drawSlice(ctx, 'interiors', 480, 1828, 30, 44, dx + 3, dy - 10, 24, 30);
        break;
      case 'desk_student_home':
        A.drawSlice(ctx, 'interiors', 240, 1232, 60, 48, dx, dy, dw, dh);
        A.drawSlice(ctx, 'interiors', 64, 1216, 32, 48, dx + dw / 2 - 13, dy + dh - 14, 26, 34);
        break;
      case 'wardrobe_wood':
        A.drawSlice(ctx, 'interiors', 224, 1536, 64, 86, dx, dy, dw, dh);
        break;
      case 'tv_credenza':
        A.drawSlice(ctx, 'interiors', 160, 1768, 64, 44, dx, dy, dw, dh);
        break;
      case 'sofa_real':
        A.drawSlice(ctx, 'interiors', 32, 2304, 96, 60, dx, dy, dw, dh);
        break;
      case 'coffee_table_real':
        A.drawSlice(ctx, 'interiors', 234, 432, 76, 42, dx, dy, dw, dh);
        A.drawIcon(ctx, 'food_tea', dx + 10, dy + 4, 14, 14);
        A.drawIcon(ctx, 'food_cake', dx + dw - 24, dy + 4, 14, 14);
        break;
      case 'home_fridge':
        ctx.drawImage(window.GameSprites.homeFridge, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
        break;
      case 'kitchen_counter':
        ctx.drawImage(window.GameSprites.kitchenCounter, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
        break;
      case 'dining_set_food':
        A.drawSlice(ctx, 'serene_inside', 80, 240, 16, 16, dx + dw / 2 - 10, dy - 10, 20, 20);
        A.drawSlice(ctx, 'serene_inside', 64, 240, 16, 16, dx - 11, dy + 16, 20, 22);
        A.drawSlice(ctx, 'serene_inside', 96, 240, 16, 16, dx + dw - 9, dy + 16, 20, 22);
        A.drawSlice(ctx, 'interiors', 186, 322, 76, 74, dx, dy, dw, dh);
        A.drawIcon(ctx, 'food_egg', dx + 12, dy + 12, 18, 18);
        A.drawIcon(ctx, 'food_coffee', dx + 38, dy + 10, 16, 16);
        break;
      case 'lib_shelf1':
        A.drawSlice(ctx, 'interiors', 320, 2280, 64, 76, dx, dy, dw, dh);
        break;
      case 'lib_shelf2':
        A.drawSlice(ctx, 'interiors', 384, 2280, 64, 76, dx, dy, dw, dh);
        break;
      case 'lib_shelf3':
        A.drawSlice(ctx, 'interiors', 448, 2280, 64, 76, dx, dy, dw, dh);
        break;
      case 'study_desk_wide':
        A.drawSlice(ctx, 'interiors', 32, 1152, 128, 48, dx, dy, dw, dh);
        break;
      case 'classroom_desk':
        if (A.drawIcon(ctx, 'classroom_desk', dx, dy, dw, dh)) break;
        // Use the shared desk while the atlas loads.
      case 'student_desk':
        A.drawSlice(ctx, 'interiors', 240, 1232, 60, 48, dx, dy, dw, dh - 6);
        A.drawSlice(ctx, 'serene_inside', 80, 240, 16, 16, dx + 6, dy + dh - 16, 20, 20);
        A.drawSlice(ctx, 'serene_inside', 80, 240, 16, 16, dx + dw - 26, dy + dh - 16, 20, 20);
        break;
      case 'plant_pot':
        A.drawSlice(ctx, 'interiors', 334, 1426, 36, 62, dx, dy, dw, dh);
        break;
      case 'globe':
        A.drawSlice(ctx, 'interiors', 418, 1154, 26, 42, dx, dy, dw, dh);
        break;
      case 'chalkboard_wall':
        ctx.fillStyle = '#991b1b';
        ctx.fillRect(dx + 10, dy - 16, dw - 20, 11);
        ctx.fillStyle = '#fde047';
        ctx.font = '800 6.5px "Be Vietnam Pro", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TIÊN HỌC LỄ • HẬU HỌC VĂN', dx + dw / 2, dy - 8.5);
        ctx.textAlign = 'left';

        ctx.fillStyle = 'rgba(15, 23, 42, 0.18)';
        ctx.fillRect(dx + 2, dy + dh, dw, 4);
        ctx.fillStyle = '#78472a';
        ctx.fillRect(dx, dy, dw, dh);
        ctx.fillStyle = '#1b5e3a';
        ctx.fillRect(dx + 4, dy + 4, dw - 8, dh - 10);
        ctx.fillStyle = '#9c6239';
        ctx.fillRect(dx - 2, dy + dh - 6, dw + 4, 6);

        ctx.fillStyle = '#b45309';
        ctx.fillRect(dx + dw / 2 - 7, dy - 5, 14, 11);
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(dx + dw / 2 - 5, dy - 3, 10, 7);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(dx + dw / 2 - 2, dy - 2, 4, 4);

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(dx + 22, dy + dh - 7, 8, 2);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(dx + 36, dy + dh - 7, 7, 2);
        ctx.fillStyle = 'rgba(255,255,255,0.84)';
        ctx.fillRect(dx + 18, dy + 15, 56, 2);
        ctx.fillRect(dx + 18, dy + 23, 110, 2);
        ctx.fillRect(dx + 18, dy + 31, 84, 2);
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

  function drawBuildingShadow(ctx, x, y, w, h) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.26)';
    ctx.beginPath();
    ctx.moveTo(x + 6, y + h);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x + w, y + 10);
    ctx.lineTo(x + w + 11, y + 20);
    ctx.lineTo(x + w + 11, y + h + 10);
    ctx.lineTo(x + 14, y + h + 10);
    ctx.closePath();
    ctx.fill();
  }

  function drawRooftopWaterTank(ctx, x, y) {
    ctx.fillStyle = '#181c28';
    ctx.fillRect(x + 2, y + 10, 20, 5);
    ctx.fillRect(x, y, 24, 11);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(x + 1, y + 1, 22, 9);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 2, y + 2, 20, 3);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(x + 1, y + 8, 22, 2);
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(x + 8, y + 4, 8, 2);
  }

  function drawKenneyAwning(ctx, x, y, w, isOrange) {
    const A = window.GameAssets;
    const baseSx = isOrange ? 432 : 368;
    const segW = 32;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
    ctx.fillRect(x + 4, y + 18, w - 8, 5);
    for (let ax = x + 4; ax < x + w - 4; ax += segW) {
      const drawW = Math.min(segW, x + w - 4 - ax);
      const sw = Math.max(16, Math.round((drawW / segW) * 32));
      A.drawSlice(ctx, 'kenney_city', baseSx + 16, 144, sw, 32, ax, y, drawW, 20);
    }
  }

  // Vẽ cửa đôi gỗ mở hé chào đón người chơi vào thăm nhà dân!
  function drawWelcomingDoubleDoor(ctx, doorX, bottomY) {
    ctx.fillStyle = '#181c28';
    ctx.fillRect(doorX + 2, bottomY - 40, 60, 40);
    ctx.fillStyle = '#2b1d12';
    ctx.fillRect(doorX + 6, bottomY - 36, 52, 36);
    // Ánh đèn vàng ấm áp hắt ra từ trong nhà hàng xóm
    ctx.fillStyle = 'rgba(254, 240, 138, 0.32)';
    ctx.fillRect(doorX + 14, bottomY - 34, 36, 34);
    // Hai cánh cửa gỗ mở sang 2 bên
    ctx.fillStyle = '#9c6239';
    ctx.fillRect(doorX + 4, bottomY - 38, 13, 38);
    ctx.fillRect(doorX + 47, bottomY - 38, 13, 38);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(doorX + 14, bottomY - 18, 2, 4);
    ctx.fillRect(doorX + 48, bottomY - 18, 2, 4);
  }

  // ===== KIẾN TRÚC ĐẠI KHUÔN VIÊN THCS NGUYỄN HUỆ (CHUẨN ẢNH VỆ TINH!) & NHÀ PHỐ / NHÀ HÀNG XÓM ĐÀ NẴNG =====
  function drawBuilding(ctx, b) {
    const A = window.GameAssets;
    const x = b.x * S;
    const y = b.y * S;
    const w = b.w * S;
    const h = b.h * S;

    drawBuildingShadow(ctx, x, y, w, h);

    // 1. NHÀ ĐỂ XE HỌC SINH MÁI TÔN XANH (giữa sân trường)
    if (b.type === 'student_bike_shed') {
      drawPitchedRoof(ctx, x, y, w, 26, '#2b6cb0', '#1e4e8c', '#60a5fa', '#1e3a8a');
      ctx.fillStyle = 'rgba(15, 23, 42, 0.18)';
      ctx.fillRect(x + 2, y + 26, w - 4, h - 26);
      for (const pxCol of [x + 4, x + w / 2 - 2, x + w - 8]) {
        ctx.fillStyle = '#334155';
        ctx.fillRect(pxCol, y + 26, 4, h - 28);
      }
      for (let bx = x + 6; bx < x + w - 34; bx += 34) {
        ctx.drawImage(window.GameSprites.parkedBicycle, bx, y + 25);
      }
      if (b.label) drawShopSign(ctx, x + w / 2 - 48, y - 6, 96, 12, '#1e40af', '#ffffff', b.label);
      return;
    }

    // 2. KHỐI CỔNG TRƯỜNG TRÊN ĐƯỜNG QUANG TRUNG (ntmk_alley: đi xuyên qua vòm cổng để chuyển cảnh sang school_campus!)
    if (b.type === 'school_gate_building') {
      drawPitchedRoof(ctx, x, y - 6, w, 34, '#689f7c', '#4b7a5d', '#8ec3a1', '#355c44');
      ctx.fillStyle = '#f6df9e';
      ctx.fillRect(x + 1, y + 28, w - 2, h - 29);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(x + 1, y + h - 6, w - 2, 6);
      const archX = b.doorCol * S;
      // Lối vòm cổng lớn dẫn vào sân trường
      ctx.fillStyle = '#181c28';
      ctx.fillRect(archX - 2, y + 34, 68, h - 34);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(archX + 2, y + 38, 60, h - 38);
      ctx.fillStyle = 'rgba(253, 224, 71, 0.25)';
      ctx.fillRect(archX + 8, y + 42, 48, h - 42);
      A.drawSlice(ctx, 'interiors', 230, 782, 50, 40, x + 16, y + 42, 38, 26);
      A.drawSlice(ctx, 'interiors', 230, 782, 50, 40, x + w - 54, y + 42, 38, 26);
      drawShopSign(ctx, x + w / 2 - 120, y + 8, 240, 17, '#991b1b', '#fde047', b.label);
      return;
    }

    // 3. DÃY PHÒNG HỌC CHÍNH MÁI ĐỎ PHÍA BẮC TRONG ĐẠI KHUÔN VIÊN (school_main_campus — có 2 ô giếng trời mái đỏ như ảnh vệ tinh!)
    if (b.type === 'school_main_campus') {
      drawPitchedRoof(ctx, x, y - 8, w, 64, '#b85d47', '#8f4130', '#cf7863', '#6e2c1e');
      // Hai ô giếng trời / sê-nô chữ nhật đặc trưng trên mái đỏ của THCS Nguyễn Huệ trong ảnh vệ tinh!
      for (const skyX of [x + 140, x + w - 220]) {
        ctx.fillStyle = '#6e2c1e';
        ctx.fillRect(skyX, y + 8, 76, 32);
        ctx.fillStyle = '#a3523f';
        ctx.fillRect(skyX + 3, y + 11, 70, 26);
      }

      const midX = x + w / 2;
      ctx.fillStyle = '#181c28';
      ctx.beginPath();
      ctx.moveTo(midX - 62, y + 56);
      ctx.lineTo(midX, y - 14);
      ctx.lineTo(midX + 62, y + 56);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.moveTo(midX - 58, y + 55);
      ctx.lineTo(midX, y - 10);
      ctx.lineTo(midX + 58, y + 55);
      ctx.closePath();
      ctx.fill();
      // Đồng hồ trường học chính giữa mái
      ctx.fillStyle = '#7c2d12';
      ctx.beginPath();
      ctx.arc(midX, y + 18, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(midX, y + 18, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#181c28';
      ctx.fillRect(midX - 1, y + 12, 2, 7);
      ctx.fillRect(midX, y + 17, 5, 2);

      // 3 tầng hành lang Pháp - Việt vàng kem đồ sộ
      ctx.fillStyle = '#f6df9e';
      ctx.fillRect(x + 1, y + 56, w - 2, h - 57);
      ctx.fillStyle = '#e2c172';
      ctx.fillRect(x + 1, y + 56, w - 2, 6);
      ctx.fillRect(x + 1, y + 98, w - 2, 6);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 2, y + 92, w - 4, 3);
      for (let bx = x + 4; bx < x + w - 4; bx += 6) {
        ctx.fillRect(bx, y + 92, 2, 7);
      }
      ctx.fillStyle = '#8b7355';
      ctx.fillRect(x + 1, y + h - 6, w - 2, 6);

      for (let colX = x + 16; colX < x + w - 36; colX += 48) {
        ctx.fillStyle = '#b45309';
        ctx.fillRect(colX - 6, y + 56, 6, h - 62);
        const tileCol = Math.floor(colX / S);
        if ((tileCol >= 11 && tileCol <= 14) || (tileCol >= 22 && tileCol <= 25)) continue;
        A.drawSlice(ctx, 'interiors', 230, 782, 50, 40, colX, y + 64, 32, 24);
        A.drawSlice(ctx, 'interiors', 230, 782, 50, 40, colX, y + 108, 32, 24);
      }

      const door91X = 12 * S;
      const door92X = 23 * S;
      drawWelcomingDoubleDoor(ctx, door91X, y + h);
      drawWelcomingDoubleDoor(ctx, door92X, y + h);

      // Trống trường sơn đỏ lớn đặt cạnh hành lang Lớp 9/1
      const drumX = door91X + 76;
      const drumY = y + h - 24;
      ctx.fillStyle = '#181c28';
      ctx.fillRect(drumX, drumY, 22, 18);
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(drumX + 2, drumY + 2, 14, 12);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(drumX + 15, drumY + 2, 5, 12);

      drawShopSign(ctx, door91X - 4, y + h - 56, 72, 14, '#1e40af', '#ffffff', 'LỚP 9/1');
      drawShopSign(ctx, door92X - 4, y + h - 56, 72, 14, '#0d9488', '#ffffff', 'LỚP 9/2');
      drawShopSign(ctx, midX - 160, y + 36, 320, 18, '#991b1b', '#fde047', b.label);
      return;
    }

    // 4. CÁNH TRÁI MÁI ĐỎ NỐI DÀI PHÍA TÂY (school_west_wing)
    if (b.type === 'school_west_wing') {
      ctx.fillStyle = '#181c28';
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = '#b85d47';
      ctx.fillRect(x + 2, y + 2, w - 4, h - 34);
      ctx.fillStyle = '#8f4130';
      ctx.fillRect(x + w / 2 - 3, y + 2, 6, h - 34);
      for (let ry = y + 8; ry < y + h - 38; ry += 10) {
        ctx.fillStyle = '#993426';
        ctx.fillRect(x + 4, ry, w - 8, 2);
      }
      ctx.fillStyle = '#f6df9e';
      ctx.fillRect(x + 2, y + h - 32, w - 4, 30);
      A.drawSlice(ctx, 'interiors', 230, 782, 50, 40, x + 22, y + h - 28, 36, 22);
      A.drawSlice(ctx, 'interiors', 230, 782, 50, 40, x + w - 58, y + h - 28, 36, 22);
      if (b.label) drawShopSign(ctx, x + 16, y + 16, w - 32, 14, '#991b1b', '#fde047', b.label);
      return;
    }

    // 5. CẦU NỐI HÀNH LANG CÓ MÁI CHE NỐI DÃY ĐỎ SANG DÃY XANH (school_skybridge — đúng y ảnh vệ tinh góc Bắc!)
    if (b.type === 'school_skybridge') {
      drawPitchedRoof(ctx, x, y, w, 26, '#84a98c', '#52796f', '#a3c4a8', '#354f52');
      ctx.fillStyle = '#f6df9e';
      ctx.fillRect(x + 2, y + 26, w - 4, 18);
      ctx.fillStyle = '#ffffff';
      for (let bx = x + 8; bx < x + w - 8; bx += 8) {
        ctx.fillRect(bx, y + 30, 3, 9);
      }
      // Trụ đỡ cầu nối hai đầu để học sinh đi lại bên dưới thông thoáng
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(x + 6, y + 44, 8, 22);
      ctx.fillRect(x + w - 14, y + 44, 8, 22);
      return;
    }

    // 6. DÃY ĐÔNG MÁI TÔN XANH NGỌC DÀI (school_east_library & school_east_wing & school_admin_south — đúng màu mái xanh nhạt trong ảnh vệ tinh!)
    if (b.type === 'school_east_library' || b.type === 'school_east_wing' || b.type === 'school_admin_south') {
      const roofH = b.type === 'school_admin_south' ? 36 : h - 42;
      drawPitchedRoof(ctx, x, y - 4, w, roofH, '#74a588', '#527f65', '#95c2a7', '#3b604b');
      ctx.fillStyle = '#f5e8c7';
      ctx.fillRect(x + 1, y + roofH - 4, w - 2, h - roofH + 3);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(x + 1, y + h - 6, w - 2, 6);

      for (let wx = x + 18; wx < x + w - 42; wx += 54) {
        const wCol = Math.floor(wx / S);
        if (b.doorCol && wCol >= b.doorCol - 1 && wCol <= b.doorCol + 2) continue;
        A.drawSlice(ctx, 'interiors', 230, 782, 50, 40, wx, y + h - 34, 36, 24);
      }

      if (b.doorCol) {
        const doorX = b.doorCol * S;
        drawWelcomingDoubleDoor(ctx, doorX, y + h);
        const doorTag = b.type === 'school_east_library' ? 'THƯ VIỆN' : 'HỘI ĐỒNG';
        const tagCol = b.type === 'school_east_library' ? '#6d28d9' : '#0f5e9c';
        drawShopSign(ctx, doorX - 6, y + h - 56, 76, 14, tagCol, '#fde68a', doorTag);
      }

      // Quầy Căng Tin Học Đường có mái bạt cam-trắng bên hông Dãy Đông!
      if (b.type === 'school_east_wing') {
        drawKenneyAwning(ctx, x - 6, y + 6 * S, 3 * S, true);
        drawShopSign(ctx, x + 8, y + 6 * S - 16, 118, 14, '#b91c1c', '#fde047', 'CĂNG TIN TRƯỜNG');
      }

      if (b.label) {
        const sw = Math.min(w - 16, 230);
        drawShopSign(ctx, x + (w - sw) / 2, y + 10, sw, 16, '#1e3a8a', '#ffffff', b.label);
      }
      return;
    }

    // 7. MÁI VÒM SÂN KHẤU LỚN MÀU TRẮNG KEM PHÍA BẮC LỄ ĐÀI (school_stage_dome — chuẩn mái vòm trắng trong ảnh vệ tinh!)
    if (b.type === 'school_stage_dome') {
      ctx.fillStyle = '#181c28';
      ctx.beginPath();
      ctx.moveTo(x, y + 48);
      ctx.quadraticCurveTo(x + w / 2, y - 18, x + w, y + 48);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(x + 3, y + 48);
      ctx.quadraticCurveTo(x + w / 2, y - 13, x + w - 3, y + 48);
      ctx.closePath();
      ctx.fill();
      // Các đường gân vòm bạt căng kiến trúc hiện đại
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      for (let rx = x + 36; rx < x + w - 20; rx += 42) {
        ctx.beginPath();
        ctx.moveTo(rx, y + 8);
        ctx.lineTo(rx, y + 46);
        ctx.stroke();
      }
      // Bục sân khấu lát gỗ & phông nền xanh chào cờ
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(x + 8, y + 48, w - 16, h - 56);
      ctx.fillStyle = '#9c6239';
      ctx.fillRect(x + 2, y + h - 10, w - 4, 9);
      drawShopSign(ctx, x + w / 2 - 96, y + 52, 192, 15, '#991b1b', '#fde047', b.label);
      return;
    }

    // 8. NHÀ ĐA NĂNG THỂ CHẤT CÓ 2 DẢI LẤY SÁNG TỐI TRÊN MÁI (school_gym_hall — góc Tây-Nam sát sân bóng rổ y hệt ảnh vệ tinh!)
    if (b.type === 'school_gym_hall') {
      drawPitchedRoof(ctx, x, y, w, h - 34, '#94b0a3', '#6b877a', '#b5ccc1', '#475e53');
      // 2 dải tấm pin / mái lấy sáng sẫm màu chạy dọc đúng y ảnh vệ tinh chụp từ trên cao!
      for (const sxOff of [x + 26, x + 56]) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(sxOff, y + 18, 22, h - 68);
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1;
        for (let gyLine = y + 28; gyLine < y + h - 52; gyLine += 14) {
          ctx.strokeRect(sxOff + 1, gyLine, 20, 12);
        }
      }
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(x + 2, y + h - 34, w - 4, 32);
      A.drawSlice(ctx, 'kenney_city', 368, 368, 32, 32, x + w / 2 - 17, y + h - 33, 34, 32);
      drawShopSign(ctx, x + w / 2 - 54, y + 6, 108, 14, '#0f5e9c', '#ffffff', b.label);
      return;
    }

    ctx.fillStyle = '#181c28';
    ctx.fillRect(x - 1, y + 16, w + 2, h - 15);

    // 9. NHÀ CHÍNH NHÂN VẬT
    if (b.type === 'player_house') {
      drawPitchedRoof(ctx, x, y - 6, 3 * S, 32, '#c24938', '#993426', '#df6653', '#7f2318');
      drawPitchedRoof(ctx, x + 5 * S, y - 6, 3 * S, 32, '#c24938', '#993426', '#df6653', '#7f2318');
      ctx.fillStyle = '#f5e2b3';
      ctx.fillRect(x + 1, y + 26, 3 * S - 2, h - 27);
      ctx.fillRect(x + 5 * S + 1, y + 26, 3 * S - 2, h - 27);
      A.drawSlice(ctx, 'cainos_struct', 408, 27, 80, 64, x + 3 * S - 8, y + 4, 2 * S + 16, 60);
      A.drawSlice(ctx, 'interiors', 140, 782, 68, 54, x + 22, y + 28, 46, 30);
      A.drawSlice(ctx, 'interiors', 140, 782, 68, 54, x + 5 * S + 22, y + 28, 46, 30);
      if (b.label) drawShopSign(ctx, x + 12, y - 10, w - 24, 15, '#1e40af', '#ffffff', b.label);
      return;
    }

    // 10. BA NGÔI NHÀ DÂN HÀNG XÓM CÓ THỂ BƯỚC VÀO (Nhà Hùng, Nhà Bác Bảy, Nhà Khánh — có cửa đôi mở hé ấm cúng!)
    if (b.type === 'enterable_house_blue' || b.type === 'enterable_house_ochre') {
      const isOchre = b.type === 'enterable_house_ochre';
      drawPitchedRoof(
        ctx,
        x - 2,
        y - 6,
        w + 4,
        30,
        isOchre ? '#c24938' : '#2b6cb0',
        isOchre ? '#993426' : '#1e4e8c',
        isOchre ? '#df6653' : '#4299e1',
        isOchre ? '#7f2318' : '#1a365d'
      );
      ctx.fillStyle = isOchre ? '#f7dc88' : '#e0f2fe';
      ctx.fillRect(x + 1, y + 24, w - 2, h - 25);
      if (h >= 3 * S) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + 4, y + 52, w - 8, 4);
        A.drawSlice(ctx, 'interiors', 140, 782, 68, 54, x + 18, y + 26, 44, 25);
        A.drawSlice(ctx, 'interiors', 140, 782, 68, 54, x + w - 62, y + 26, 44, 25);
      }
      ctx.fillStyle = '#64748b';
      ctx.fillRect(x + 1, y + h - 6, w - 2, 6);
      const doorX = b.doorCol * S;
      drawWelcomingDoubleDoor(ctx, doorX, y + h);
      A.drawSlice(ctx, 'interiors', 230, 782, 50, 40, x + w - 54, y + h - 34, 38, 25);
      if (b.label) {
        const sw = Math.min(w - 8, 210);
        drawShopSign(ctx, x + (w - sw) / 2, y - 9, sw, 14, isOchre ? '#9a3412' : '#0f5e9c', '#fde68a', b.label);
      }
      return;
    }

    // 11. BIỆT THỰ SÂN VƯỜN
    if (b.type === 'villa_garden') {
      drawPitchedRoof(ctx, x - 2, y - 6, w + 4, 34, '#d9534f', '#a93226', '#f1948a', '#78281f');
      ctx.fillStyle = '#fff5e6';
      ctx.fillRect(x + 1, y + 28, w - 2, h - 29);
      if (h >= 3 * S) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + 6, y + 54, w - 12, 3);
        A.drawSlice(ctx, 'interiors', 140, 782, 68, 54, x + 14, y + 30, 44, 26);
        if (w >= 6 * S) A.drawSlice(ctx, 'interiors', 140, 782, 68, 54, x + w - 58, y + 30, 44, 26);
      }
      ctx.fillStyle = '#64748b';
      ctx.fillRect(x + 1, y + h - 7, w - 2, 6);
      A.drawSlice(ctx, 'interiors', 224, 276, 32, 44, x + 16, y + h - 38, 28, 37);
      A.drawSlice(ctx, 'interiors', 230, 782, 50, 40, x + w - 58, y + h - 34, 40, 26);
      A.drawSlice(ctx, 'interiors', 334, 1426, 36, 62, x + 52, y + h - 28, 22, 34);
      return;
    }

    // 12. NHÀ ỐNG LỆCH TẦNG ĐÀ NẴNG & CỬA HIỆU MẶT PHỐ
    const isTall = h >= 3 * S;
    const unitW = 4 * S;
    let idx = 0;

    for (let ux = x; ux < x + w; ux += unitW) {
      const uw = Math.min(unitW, x + w - ux);
      const seed = Math.floor(ux / S) + Math.floor(y / S) + idx;
      const facadeThemes = [
        { wall: '#f8e3a3', roof: 'tile_red' },
        { wall: '#e0f2fe', roof: 'terrace' },
        { wall: '#dcfce7', roof: 'tile_blue' },
        { wall: '#ffedd5', roof: 'terrace' }
      ];
      const theme = facadeThemes[seed % facadeThemes.length];
      const stepOffset = isTall && idx % 2 === 1 ? 6 : 0;

      if (theme.roof === 'terrace' && uw >= 96) {
        ctx.fillStyle = '#181c28';
        ctx.fillRect(ux, y - 4 + stepOffset, uw, 26);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(ux + 2, y - 2 + stepOffset, uw - 4, 22);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(ux + 4, y + 2 + stepOffset, uw - 8, 15);
        drawRooftopWaterTank(ctx, ux + 10, y - 6 + stepOffset);
        A.drawSlice(ctx, 'kenney_city', 400, 224, 16, 16, ux + uw - 30, y + 1 + stepOffset, 18, 16);
        ctx.fillStyle = '#15803d';
        ctx.fillRect(ux + 42, y + 8 + stepOffset, 24, 8);
        ctx.fillStyle = '#ec4899';
        ctx.fillRect(ux + 45, y + 6 + stepOffset, 6, 5);
      } else if (theme.roof === 'tile_blue' || b.type === 'shophouse_blue' || b.type === 'shop_taphoa') {
        drawPitchedRoof(ctx, ux, y - 6 + stepOffset, uw, 28, '#2b6cb0', '#1e4e8c', '#4299e1', '#1a365d');
      } else {
        drawPitchedRoof(ctx, ux, y - 6 + stepOffset, uw, 28, '#c24938', '#993426', '#df6653', '#7f2318');
      }

      const wallTop = y + 22 + stepOffset;
      ctx.fillStyle = theme.wall;
      ctx.fillRect(ux + 1, wallTop, uw - 2, y + h - wallTop - 1);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.12)';
      ctx.fillRect(ux + 1, wallTop, uw - 2, 4);

      if (isTall && uw >= 80) {
        const floor2Y = y + 54;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(ux + 3, floor2Y, uw - 6, 4);
        ctx.fillStyle = '#334155';
        for (let rx = ux + 6; rx < ux + uw - 6; rx += 5) {
          ctx.fillRect(rx, floor2Y - 6, 1, 6);
        }
        ctx.fillRect(ux + 5, floor2Y - 6, uw - 10, 1);
        A.drawSlice(ctx, 'interiors', 230, 782, 50, 40, ux + 14, wallTop + 5, 34, 22);
        if (uw >= 110) A.drawSlice(ctx, 'interiors', 140, 782, 68, 54, ux + 58, wallTop + 4, 38, 24);
        A.drawSlice(ctx, 'kenney_city', 400, 224, 16, 16, ux + uw - 24, wallTop + 6, 16, 15);
        if (seed % 2 === 0) {
          ctx.fillStyle = '#15803d';
          ctx.fillRect(ux + 8, floor2Y - 7, 24, 9);
          ctx.fillStyle = '#ec4899';
          ctx.fillRect(ux + 10, floor2Y - 8, 7, 6);
          ctx.fillRect(ux + 20, floor2Y - 5, 8, 6);
        }
      }

      ctx.fillStyle = '#64748b';
      ctx.fillRect(ux + 1, y + h - 7, uw - 2, 6);
      ctx.fillStyle = '#181c28';
      ctx.fillRect(ux + uw - 2, wallTop, 2, y + h - wallTop);

      if (b.type === 'shophouse_blue' || b.type === 'shophouse_cream') {
        if (uw >= 96) {
          A.drawSlice(ctx, 'kenney_city', 368, 368, 32, 32, ux + 10, y + h - 36, 32, 35);
          A.drawSlice(ctx, 'interiors', 230, 782, 50, 40, ux + 50, y + h - 34, 36, 25);
          A.drawSlice(ctx, 'interiors', 334, 1426, 36, 62, ux + 92, y + h - 28, 22, 34);
        } else if (uw >= 64) {
          A.drawSlice(ctx, 'kenney_city', 368, 368, 32, 32, ux + 14, y + h - 36, 30, 35);
        }
      }
      idx++;
    }

    const groundTop = y + h - 43;
    if (b.type === 'shop_miquang') {
      drawKenneyAwning(ctx, x, groundTop, w, true);
      A.drawSlice(ctx, 'interiors', 32, 1152, 128, 48, x + 12, y + h - 28, Math.min(112, w - 64), 28);
      A.drawSlice(ctx, 'kenney_city', 368, 368, 32, 32, x + w - 46, y + h - 33, 34, 32);
    } else if (b.type === 'shop_taphoa') {
      drawKenneyAwning(ctx, x, groundTop, w, false);
      A.drawSlice(ctx, 'kenney_city', 368, 368, 32, 32, x + 14, y + h - 33, 34, 32);
      if (w >= 7 * S) {
        A.drawSlice(ctx, 'interiors', 320, 2280, 64, 76, x + 56, y + h - 35, 48, 34);
        A.drawSlice(ctx, 'kenney_city', 160, 288, 64, 16, x + 110, y + h - 19, Math.min(84, w - 122), 18);
      } else {
        A.drawSlice(ctx, 'interiors', 384, 2280, 64, 76, x + 56, y + h - 35, Math.min(54, w - 66), 34);
      }
    } else if (b.type === 'cafe_corner') {
      drawKenneyAwning(ctx, x, groundTop, w, false);
      A.drawSlice(ctx, 'kenney_city', 368, 368, 32, 32, x + 14, y + h - 33, 34, 32);
      A.drawSlice(ctx, 'interiors', 140, 782, 68, 54, x + 58, y + h - 31, 44, 28);
      if (w >= 10 * S) {
        A.drawSlice(ctx, 'interiors', 140, 782, 68, 54, x + 112, y + h - 31, 44, 28);
      }
      A.drawSlice(ctx, 'interiors', 334, 1426, 36, 62, x + w - 36, y + h - 37, 24, 38);
    }

    if (b.label) {
      const signBg = b.type === 'shop_miquang' ? '#b91c1c' : b.type === 'cafe_corner' ? '#4a2c1d' : '#0f5e9c';
      const signFg = b.type === 'shop_miquang' || b.type === 'cafe_corner' ? '#fde68a' : '#ffffff';
      const signW = Math.min(w - 12, 232);
      const signY = isTall ? y + h - 58 : y + 3;
      drawShopSign(ctx, x + (w - signW) / 2, signY, signW, 15, signBg, signFg, b.label);
    }
  }

  function drawShopSign(ctx, x, y, w, h, bg, fg, text) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
    ctx.fillRect(x + 1, y + 2, w + 2, h + 2);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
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

  function drawDaNangStreetSign(ctx, x, y, roadName, subText) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.beginPath();
    ctx.ellipse(x + 16, y + 28, 8, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#181c28';
    ctx.fillRect(x + 14, y + 4, 4, 25);
    for (let py = y + 5; py < y + 28; py += 6) {
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(x + 15, py, 2, 3);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(x + 15, py + 3, 2, 3);
    }

    ctx.font = '800 8px "Be Vietnam Pro", sans-serif';
    const rw = ctx.measureText(roadName).width;
    const w = Math.max(76, Math.round(rw + 18));
    const h = 21;
    const bx = Math.round(x + 16 - w / 2);
    const by = Math.round(y - 16);

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(bx - 1, by - 1, w + 2, h + 2);
    ctx.fillStyle = '#0a4d96';
    ctx.fillRect(bx, by, w, h);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.strokeRect(bx + 1.5, by + 1.5, w - 3, h - 3);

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

    if (d.type === 'school_inlay') {
      A.drawIcon(ctx, 'school_inlay', x, y, 112, 96);
      return;
    }
    if (d.type === 'library_sign') {
      drawShopSign(ctx, x, y, 74, 14, '#34594f', '#ffe2a4', d.label);
      return;
    }
    if (d.type === 'classroom_wall') {
      A.drawIcon(ctx, 'classroom_wall', x, y, 20 * S, 3 * S);
      return;
    }
    if (d.type === 'class_noticeboard') {
      drawShopSign(ctx, x, y, 68, 20, '#47766e', '#fff1c4', 'GÓC LỚP 9/1');
      return;
    }
    if (d.type === 'street_sprite') {
      A.drawIcon(ctx, d.asset, x, y, d.w * S, d.h * S);
      return;
    }
    if (d.type === 'river_mural') {
      A.drawIcon(ctx, 'campus_mural', x, y, d.w * S, d.h * S);
    } else if (d.type === 'book_marker') {
      A.drawIcon(ctx, 'book_marker', x, y, 24, 18);
    } else if (d.type === 'window_curtain') {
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
      A.drawSlice(ctx, 'interiors', 320, 2130, 64, 38, x, y, 48, 30);
    } else if (d.type === 'framed_painting') {
      A.drawSlice(ctx, 'serene_inside', 80, 144, 16, 16, x, y, 28, 28);
    } else if (d.type === 'tv_wall_screen') {
      A.drawSlice(ctx, 'interiors', 4, 466, 54, 38, x, y, 52, 34);
    } else if (d.type === 'calendar') {
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(x + 7, y + 4, 16, 20);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(x + 8, y + 5, 14, 9);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(x + 12, y + 7, 6, 4);
      ctx.fillStyle = '#fffdf7';
      ctx.fillRect(x + 9, y + 14, 12, 8);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(x + 13, y + 16, 4, 4);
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
    } else if (d.type === 'parked_car_25d') {
      const carImg = window.GameSprites.motorbikes.parkedCars[d.variant] || window.GameSprites.motorbikes.parkedCars.white;
      ctx.drawImage(carImg, Math.round(x), Math.round(y));
    } else if (d.type === 'street_cart') {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
      ctx.beginPath();
      ctx.ellipse(x + 15, y + 31, 14, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      const sx = d.variant === 'green' ? 544 : 560;
      A.drawSlice(ctx, 'kenney_city', sx, 224, 16, 32, x, y - 16, 30, 50);
    } else if (d.type === 'kenney_manhole') {
      A.drawSlice(ctx, 'kenney_city', 144, 384, 16, 16, x + 6, y + 6, 20, 20);
    } else if (d.type === 'kenney_crates') {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.2)';
      ctx.fillRect(x + 2, y + 26, 64, 5);
      A.drawSlice(ctx, 'kenney_city', 160, 288, 48, 16, x, y + 6, 66, 24);
    } else if (d.type === 'kenney_boxes') {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.2)';
      ctx.fillRect(x + 2, y + 29, 36, 5);
      A.drawSlice(ctx, 'kenney_city', 208, 256, 32, 32, x, y - 4, 38, 38);
    } else if (d.type === 'kenney_vending') {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
      ctx.fillRect(x + 2, y + 27, 46, 5);
      A.drawSlice(ctx, 'kenney_city', 384, 128, 32, 16, x, y + 2, 48, 28);
    } else if (d.type === 'kenney_bench') {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
      ctx.fillRect(x + 2, y + 24, 46, 5);
      A.drawSlice(ctx, 'kenney_city', 272, 240, 32, 16, x, y + 4, 48, 24);
    } else if (d.type === 'kenney_bus_stop') {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
      ctx.fillRect(x + 2, y + 22, 102, 8);
      A.drawSlice(ctx, 'kenney_city', 64, 224, 64, 32, x, y - 14, 84, 42);
      A.drawSlice(ctx, 'kenney_city', 272, 240, 32, 16, x + 20, y + 4, 44, 22);
      A.drawSlice(ctx, 'kenney_city', 128, 224, 16, 32, x + 86, y - 14, 22, 42);
    } else if (d.type === 'kenney_recycle') {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
      ctx.fillRect(x + 2, y + 25, 34, 4);
      A.drawSlice(ctx, 'kenney_city', 448, 112, 32, 32, x, y - 8, 36, 36);
    } else if (d.type === 'kenney_trash') {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
      ctx.beginPath();
      ctx.ellipse(x + 15, y + 27, 10, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      A.drawSlice(ctx, 'kenney_city', 288, 208, 16, 16, x + 4, y + 4, 22, 24);
    } else if (d.type === 'kenney_hydrant') {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
      ctx.beginPath();
      ctx.ellipse(x + 16, y + 27, 8, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      A.drawSlice(ctx, 'kenney_city', 240, 224, 16, 16, x + 6, y + 6, 20, 22);
    } else if (d.type === 'kenney_streetlamp') {
      ctx.fillStyle = 'rgba(254, 240, 138, 0.14)';
      ctx.beginPath();
      ctx.ellipse(x + 16, y + 24, 28, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
      ctx.beginPath();
      ctx.ellipse(x + 16, y + 27, 10, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
      A.drawSlice(ctx, 'kenney_city', 112, 256, 32, 48, x - 8, y - 38, 48, 68);
    } else if (d.type === 'kenney_clothesline') {
      ctx.fillStyle = '#78350f';
      ctx.fillRect(x, y + 2, 3, 26);
      ctx.fillRect(x + 82, y + 2, 3, 26);
      A.drawSlice(ctx, 'kenney_city', 64, 208, 64, 16, x + 2, y, 80, 22);
    } else if (d.type === 'traffic_light') {
      const lights = getTrafficLight(time);
      const stateCol = d.x <= 50 ? lights.x : lights.y;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
      ctx.beginPath();
      ctx.ellipse(x + 16, y + 28, 8, 3, 0, 0, Math.PI * 2);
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
    } else if (d.type === 'bougainvillea_arch') {
      const ah = (d.h || 3.6) * S;
      for (const py of [y + 2, y + ah]) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
        ctx.fillRect(x + 8, py + 16, 16, 6);
        ctx.fillStyle = '#181c28';
        ctx.fillRect(x + 6, py - 6, 14, 26);
        ctx.fillStyle = '#f5e2b3';
        ctx.fillRect(x + 7, py - 5, 12, 24);
        ctx.fillStyle = '#c24938';
        ctx.fillRect(x + 5, py - 8, 16, 4);
      }
      ctx.fillStyle = 'rgba(15, 23, 42, 0.09)';
      ctx.fillRect(x + 4, y + 20, 18, ah - 6);
    }
  }

  // Vẽ trụ bóng rổ + hoạt cảnh học sinh dẫn bóng & ném rổ sôi động trên sân bóng rổ school_campus!
  // The rope swings through one arc while the middle pupil jumps over it.
  // Four pupils share a route. Each one waits at the counter, picks up food,
  // then walks back past the queue before joining its tail again.
  const canteenRoute = [
    { at: 0, x: 13.4, y: 4.4 }, { at: 3, x: 13.4, y: 4.4 },
    { at: 5, x: 11.3, y: 4.4 }, { at: 10, x: 11.3, y: 9 },
    { at: 12, x: 13.4, y: 9 }, { at: 15, x: 13.4, y: 9 },
    { at: 16, x: 13.4, y: 7.5 }, { at: 19, x: 13.4, y: 7.5 },
    { at: 20, x: 13.4, y: 6 }, { at: 23, x: 13.4, y: 6 },
    { at: 24, x: 13.4, y: 4.4 }
  ];

  function addCanteenPupils(ctx, entities, time) {
    for (let i = 0; i < 4; i++) {
      const t = (time + i * 6) % 24;
      const next = canteenRoute.findIndex(stop => stop.at > t);
      const from = canteenRoute[next - 1];
      const to = canteenRoute[next];
      const progress = (t - from.at) / (to.at - from.at);
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const px = Math.round((from.x + progress * dx) * S);
      const py = Math.round((from.y + progress * dy) * S);
      const dir = dx < 0 ? 'left' : dx > 0 ? 'right' : dy > 0 ? 'down' : 'up';
      entities.push({ y: py, draw: () => {
        drawCharacterSprite(ctx, i % 3, px, py, dir, dx || dy ? time * 9 : 0, true);
        if (t >= 3 && t < 12) {
          GameAssets.drawIcon(ctx, i % 2 ? 'canteen_milk' : 'canteen_bread', px + 19, py + 10, 13, 13);
        }
      } });
    }
  }

  function drawSkippingGroup(ctx, x, y, time) {
    const phase = time * 4.2;
    const arc = Math.cos(phase);
    const jump = Math.max(0, arc) * 10;
    const rope = () => {
      ctx.strokeStyle = '#aa4b42';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 16, y + 17);
      ctx.quadraticCurveTo(x + 56, y + 12 + arc * 43, x + 94, y + 17);
      ctx.stroke();
    };
    if (arc < 0) rope();
    const positions = [[0, 0], [41, -jump], [82, 0]];
    positions.forEach(([dx, dy], i) => {
      GameAssets.drawSlice(ctx, 'recess_students', i * 16, 0, 16, 18, x + dx, y + dy, 32, 36);
    });
    if (arc >= 0) rope();
  }

  function drawCampusSports(ctx, map, time) {
    if (map.id !== 'school_campus') return;

    // 1. Hai trụ bảng rổ Bắc (hàng 21) & Nam (hàng 32) tại tâm sân cột 14.5
    const hoopCenterX = 15 * S;
    const northY = 21 * S;
    const southY = 32.8 * S;

    // Trụ rổ Bắc
    ctx.fillStyle = '#334155';
    ctx.fillRect(hoopCenterX - 2, northY - 22, 4, 26);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(hoopCenterX - 14, northY - 28, 28, 16);
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 1;
    ctx.strokeRect(hoopCenterX - 5, northY - 20, 10, 7);
    ctx.fillStyle = '#ea580c';
    ctx.fillRect(hoopCenterX - 4, northY - 12, 8, 3);

    // Học sinh đấu bóng rổ (dẫn bóng & bật nhảy ném bóng vào rổ Bắc!)
    const bCycle = (time * 0.9) % 2;
    const shooterX = 14.5 * S;
    const shooterY = 24.5 * S;
    const defenderX = 15.8 * S;
    const defenderY = 23.0 * S;
    const jumpShooter = bCycle > 0.7 && bCycle < 1.0 ? -6 : 0;

    drawCharacterSprite(ctx, 0, shooterX, shooterY + jumpShooter, 'up', bCycle < 0.7 ? time * 10 : 0, true);
    drawCharacterSprite(ctx, 2, defenderX, defenderY, 'down', Math.sin(time * 6), true);

    // Quả bóng rổ cam (nảy dưới đất khi dẫn bóng, bay vòng cung vào rổ khi ném!)
    let ballX = shooterX + 22;
    let ballY = shooterY + 18 - Math.abs(Math.sin(time * 12)) * 12;
    if (bCycle >= 0.75 && bCycle < 1.55) {
      const tShot = (bCycle - 0.75) / 0.8;
      ballX = shooterX + 16 + (hoopCenterX - (shooterX + 16)) * tShot;
      const linearY = shooterY + (northY - 12 - shooterY) * tShot;
      ballY = linearY - Math.sin(tShot * Math.PI) * 38;
    }
    ctx.fillStyle = '#181c28';
    ctx.beginPath();
    ctx.arc(ballX, ballY, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ea580c';
    ctx.beginPath();
    ctx.arc(ballX, ballY, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Trụ rổ Nam
    ctx.fillStyle = '#334155';
    ctx.fillRect(hoopCenterX - 2, southY - 16, 4, 24);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(hoopCenterX - 13, southY - 22, 26, 12);

    // 2. Hai học sinh ĐÁ CẦU GIỜ RA CHƠI ở góc Đông-Nam sân trường (cột 38.1, hàng 29..32)
    const p1X = 38.1 * S;
    const p1Y = 29.1 * S;
    const p2X = 38.1 * S;
    const p2Y = 31.6 * S;
    const rally = (time * 1.35) % 2;
    const tNorm = rally < 1 ? rally : 2 - rally;
    const jump1 = rally > 1.82 || rally < 0.12 ? -5 : 0;
    const jump2 = rally > 0.88 && rally < 1.15 ? -5 : 0;

    drawCharacterSprite(ctx, 2, p1X, p1Y + jump1, 'down', jump1 ? 1.2 : 0, true);
    drawCharacterSprite(ctx, 1, p2X, p2Y + jump2, 'up', jump2 ? 1.2 : 0, true);

    const shuttleX = p1X + 15 + Math.sin(time * 2.7) * 4;
    const groundY = p1Y + 18 + (p2Y - p1Y) * tNorm;
    const arcHeight = Math.sin(tNorm * Math.PI) * 34;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
    ctx.beginPath();
    ctx.ellipse(shuttleX + 2, groundY + 10, 4, 1.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(Math.round(shuttleX), Math.round(groundY - arcHeight), 4, 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(Math.round(shuttleX - 1), Math.round(groundY - arcHeight - 3), 6, 3);
  }

  function drawLivingCreatures(ctx, map, time) {
    if (map.isIndoor) return;

    drawCampusSports(ctx, map, time);

    for (let i = 0; i < alleyCats.length; i++) {
      const cat = alleyCats[i];
      if (cat.mapId !== map.id) continue;
      const tailWag = Math.round(Math.sin(time * 4 + i * 1.7) * 2);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.24)';
      ctx.beginPath();
      ctx.ellipse(cat.x + 8, cat.y + 11, 8, 3, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#181c28';
      ctx.fillRect(cat.x + 1, cat.y + 3, 14, 8);
      ctx.fillStyle = cat.coat;
      ctx.fillRect(cat.x + 2, cat.y + 4, 12, 6);
      ctx.fillStyle = cat.stripe;
      ctx.fillRect(cat.x + 6, cat.y + 4, 2, 4);
      ctx.fillRect(cat.x + 10, cat.y + 4, 2, 4);
      ctx.fillStyle = '#181c28';
      ctx.fillRect(cat.x, cat.y, 7, 6);
      ctx.fillStyle = cat.coat;
      ctx.fillRect(cat.x + 1, cat.y + 1, 5, 5);
      ctx.fillRect(cat.x + 1, cat.y - 1, 2, 2);
      ctx.fillRect(cat.x + 5, cat.y - 1, 2, 2);
      if (!cat.sleeping) {
        ctx.fillStyle = '#181c28';
        ctx.fillRect(cat.x + 2, cat.y + 3, 1, 1);
        ctx.fillRect(cat.x + 4, cat.y + 3, 1, 1);
      }
      ctx.fillStyle = cat.stripe;
      ctx.fillRect(cat.x + 14, cat.y + 4 + tailWag, 4, 2);
    }

    for (const b of streetBirds) {
      if (b.mapId !== map.id) continue;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
      ctx.beginPath();
      ctx.ellipse(b.x + 4, b.y + 6, 4, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();

      const drawY = b.y - b.z;
      const peck = b.state === 'ground' && Math.sin(b.timer * 9) > 0.6 ? 2 : 0;
      const flap = b.state !== 'ground' ? Math.round(Math.sin(time * 28) * 3) : 0;

      ctx.fillStyle = '#181c28';
      ctx.fillRect(Math.round(b.x), Math.round(drawY), 8, 6);
      ctx.fillStyle = b.color;
      ctx.fillRect(Math.round(b.x + 1), Math.round(drawY + 1), 6, 4);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(Math.round(b.x + 7), Math.round(drawY + 2 + peck), 2, 2);
      if (b.state !== 'ground') {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(Math.round(b.x + 2), Math.round(drawY - 2 + flap), 4, 3);
      }
    }

    for (const bf of butterflies) {
      if (bf.mapId !== map.id) continue;
      const bx = bf.cx + Math.cos(time * bf.speed + bf.phase) * bf.r;
      const by = bf.cy + Math.sin(time * bf.speed * 2 + bf.phase) * (bf.r * 0.55);
      const wing = Math.sin(time * 18 + bf.phase) > 0 ? 3 : 1;
      ctx.fillStyle = bf.color;
      ctx.fillRect(Math.round(bx - wing), Math.round(by), wing, 3);
      ctx.fillRect(Math.round(bx + 1), Math.round(by), wing, 3);
      ctx.fillStyle = '#181c28';
      ctx.fillRect(Math.round(bx), Math.round(by), 1, 3);
    }
  }

  function drawCharacterSprite(ctx, charIdx, px, py, dir, walkPhase, wearRedScarf, knockTimer = 0, invulnTimer = 0, time = 0) {
    const A = window.GameAssets;

    // Nhấp nháy nhẹ khi vừa đứng dậy sau cú va chạm giao thông
    if (invulnTimer > 0 && knockTimer <= 0 && Math.floor(time * 14) % 2 === 0) {
      ctx.save();
      ctx.globalAlpha = 0.65;
    }

    // HIỆU ỨNG BỊ XE QUẸT TÉ NGÃ BỆT XUỐNG ĐƯỜNG + SAO VÀNG QUAY QUANH ĐẦU!
    if (knockTimer > 0) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.34)';
      ctx.beginPath();
      ctx.ellipse(px + 16, py + 26, 15, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(px + 18, py + 18);
      ctx.rotate(-Math.PI / 2.3);
      A.drawSlice(ctx, 'characters_mv', 48, 24, 48, 72, -18, -24, 36, 48);
      ctx.restore();

      // 3 ngôi sao choáng váng quay tròn trên đầu nhân vật khi bị té!
      for (let s = 0; s < 3; s++) {
        const ang = time * 8 + (s * Math.PI * 2) / 3;
        const sx = px + 16 + Math.cos(ang) * 11;
        const sy = py + 2 + Math.sin(ang) * 4;
        ctx.fillStyle = '#facc15';
        ctx.fillRect(Math.round(sx - 2), Math.round(sy - 2), 4, 4);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.round(sx - 1), Math.round(sy - 1), 2, 2);
      }

      // Bóng thoại "Ái da!!" của nhân vật
      ctx.font = '800 8.5px "Be Vietnam Pro", sans-serif';
      ctx.fillStyle = '#fef2f2';
      ctx.fillRect(px - 2, py - 18, 38, 14);
      ctx.strokeStyle = '#dc2626';
      ctx.strokeRect(px - 1.5, py - 17.5, 37, 13);
      ctx.fillStyle = '#b91c1c';
      ctx.textAlign = 'center';
      ctx.fillText('Ái da!!', px + 17, py - 8);
      ctx.textAlign = 'left';
      return;
    }

    const walkSin = Math.sin(walkPhase || 0);
    const frameCol = !walkPhase ? 1 : walkSin > 0.25 ? 0 : walkSin < -0.25 ? 2 : 1;
    const mvCol = (charIdx % 4) * 3 + frameCol;
    const dirRowMap = { down: 0, left: 1, right: 2, up: 3 };
    const mvRow = dirRowMap[dir] ?? 0;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.16)';
    ctx.beginPath();
    ctx.ellipse(px + 16, py + 29, 11, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
    ctx.beginPath();
    ctx.ellipse(px + 16, py + 29, 8, 3, 0, 0, Math.PI * 2);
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

    if (invulnTimer > 0 && knockTimer <= 0 && Math.floor(time * 14) % 2 === 0) {
      ctx.restore();
    }
  }

  function drawNpcLabelsAndBarks(ctx, npc, px, py, player, time) {
    // Ưu tiên hiển thị ngay câu hỏi thăm lo lắng của người dân khi thấy học sinh bị xe tông té!
    if (npc.urgentBark && (npc.urgentTimer || 0) > 0) {
      ctx.font = '700 9px "Be Vietnam Pro", sans-serif';
      const tw = ctx.measureText(npc.urgentBark).width;
      const bx = px + 16 - tw / 2 - 7;
      const by = py - 35;
      ctx.fillStyle = '#fff7ed';
      ctx.fillRect(bx, by, tw + 14, 16);
      ctx.strokeStyle = '#ea580c';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx + 0.5, by + 0.5, tw + 13, 15);
      ctx.fillStyle = '#9a3412';
      ctx.textAlign = 'center';
      ctx.fillText(npc.urgentBark, px + 16, by + 11.5);
      ctx.textAlign = 'left';
      return;
    }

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
          if (map.id === 'school_campus' && A.drawIcon(ctx, 'flame_tree', gx * S - 60, gy * S - 80, 156, 106)) continue;
          const treeIdx = (gx + gy) % 3;
          const canopySlices = [
            [24, 14, 113, 96],
            [161, 17, 95, 92],
            [295, 31, 83, 78]
          ];
          const [sx, sy, sw, sh] = canopySlices[treeIdx];
          const tx = gx * S - 22;
          const ty = gy * S - 64;
          A.drawSlice(ctx, 'cainos_plant', sx, sy, sw, sh, tx, ty, 76, 66);

          if (map.id === 'school_campus' || (!map.isIndoor && gx >= 14 && gx <= 31 && gy >= 19 && gy <= 22)) {
            for (const [fx, fy] of [[18, 14], [38, 10], [50, 22], [24, 28], [44, 30]]) {
              ctx.fillStyle = '#ef4444';
              ctx.fillRect(tx + fx, ty + fy, 6, 4);
              ctx.fillStyle = '#f97316';
              ctx.fillRect(tx + fx + 1, ty + fy + 1, 3, 2);
            }
          }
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
          const ah = (d.h || 3.6) * S;

          ctx.fillStyle = '#1e293b';
          ctx.fillRect(ax + 10, ay - 16, 6, ah + 14);
          ctx.fillStyle = '#64748b';
          ctx.fillRect(ax + 12, ay - 15, 2, ah + 12);

          const clusters = [
            [ax + 2, ay - 18, 22, 18],
            [ax + 4, ay + 2, 18, 14],
            [ax + 4, ay + ah - 22, 18, 14],
            [ax + 2, ay + ah - 10, 22, 18]
          ];
          for (const [cx, cy, cw, ch] of clusters) {
            ctx.fillStyle = '#14532d';
            ctx.fillRect(cx, cy, cw, ch);
            ctx.fillStyle = '#16a34a';
            ctx.fillRect(cx + 2, cy + 1, cw - 4, ch - 4);
            ctx.fillStyle = '#ec4899';
            ctx.fillRect(cx + 3, cy + 2, 6, 5);
            ctx.fillRect(cx + cw - 9, cy + 5, 6, 5);
            ctx.fillStyle = '#fbcfe8';
            ctx.fillRect(cx + 8, cy + 4, 4, 3);
          }

          drawShopSign(ctx, ax - 24, ay + ah / 2 - 14, 74, 15, '#0a4d96', '#ffffff', 'KIỆT N.T.M. KHAI');
        } else if (d.type === 'wire_span') {
          const x1 = d.x1 * S + 16;
          const y1 = d.y1 * S - 5;
          const x2 = d.x2 * S + 16;
          const y2 = d.y2 * S - 5;
          ctx.strokeStyle = 'rgba(20, 26, 38, 0.65)';
          ctx.lineWidth = 1.1;
          for (const offset of [-4, 4]) {
            ctx.beginPath();
            ctx.moveTo(x1 + offset, y1);
            ctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + 10, x2 + offset, y2);
            ctx.stroke();
          }
        }
      }
    }

    // Vẽ các câu nói hỏi thăm trực tiếp của tài xế / người đi đường khi xảy ra va chạm!
    for (const sh of floatingShouts) {
      ctx.font = '800 9px "Be Vietnam Pro", sans-serif';
      const tw = ctx.measureText(sh.text).width;
      const bx = Math.round(sh.x - tw / 2 - 8);
      const by = Math.round(sh.y);
      ctx.fillStyle = '#fef2f2';
      ctx.fillRect(bx, by, tw + 16, 17);
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx + 0.5, by + 0.5, tw + 15, 16);
      ctx.fillStyle = '#991b1b';
      ctx.textAlign = 'center';
      ctx.fillText(sh.text, Math.round(sh.x), by + 12);
      ctx.textAlign = 'left';
    }
  }

  function drawTraffic(ctx, map, time) {
    if (!map.trafficLanes) return;
    const { moving, cars, bicycles } = window.GameSprites.motorbikes;

    for (const p of exhaustPuffs) {
      ctx.fillStyle = `rgba(226, 232, 240, ${p.life * 0.55})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Sắp xếp xe theo trục Y để chiều sâu xe trên - xe dưới tự nhiên 100%
    const sorted = trafficVehicles
      .map((v, i) => ({ v, i, lane: map.trafficLanes[v.laneIdx] }))
      .filter((item) => !!item.lane)
      .sort((a, b) => {
        const ay = a.lane.axis === 'x' ? a.lane.laneTile * S : a.v.pos;
        const by = b.lane.axis === 'x' ? b.lane.laneTile * S : b.v.pos;
        return ay - by;
      });

    for (const { v, i, lane } of sorted) {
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

      const bob = v.moving ? Math.round(Math.sin(time * 22 + i * 2.1) * 0.7) : 0;

      if (v.type === 'car') {
        const carSet = cars[v.variant % cars.length];
        ctx.drawImage(carSet[orient], Math.round(vx), Math.round(vy - 8 + bob));
      } else if (v.type === 'bicycle') {
        const bikeImg = bicycles[orient] || bicycles.left;
        ctx.drawImage(bikeImg, Math.round(vx), Math.round(vy - 6 + bob));
      } else {
        const motoSet = moving[v.variant % moving.length];
        ctx.drawImage(motoSet[orient], Math.round(vx), Math.round(vy - 8 + bob));
      }
    }
  }

  function drawInteractable(ctx, obj, time) {
    const x = obj.x * S;
    const y = obj.y * S;
    const pulse = 0.55 + Math.sin(time * 4.5) * 0.35;

    if (obj.sprite === 'archive_glint') {
      ctx.fillStyle = `rgba(255, 225, 149, ${pulse})`;
      ctx.fillRect(x, y - 20, 2, 8);
      ctx.fillRect(x - 3, y - 17, 8, 2);
    } else if (obj.sprite === 'note') {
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

  function computeCamera(map, player, screenShake = 0, time = 0) {
    const mapPixelW = map.layout[0].length * S;
    const mapPixelH = map.layout.length * S;

    let camX = player.x + S / 2 - VIEW_WIDTH / 2;
    let camY = player.y + S / 2 - VIEW_HEIGHT / 2;

    camX = mapPixelW <= VIEW_WIDTH ? -(VIEW_WIDTH - mapPixelW) / 2 : Math.max(0, Math.min(camX, mapPixelW - VIEW_WIDTH));
    camY = mapPixelH <= VIEW_HEIGHT ? -(VIEW_HEIGHT - mapPixelH) / 2 : Math.max(0, Math.min(camY, mapPixelH - VIEW_HEIGHT));

    if (screenShake > 0) {
      camX += Math.sin(time * 55) * 5 * screenShake;
      camY += Math.cos(time * 48) * 4 * screenShake;
    }

    return { x: Math.round(camX), y: Math.round(camY) };
  }

  function renderWorld(ctx, state, time, dt) {
    const map = window.GameMaps.MAPS[state.mapId];
    if (!map) return;

    ctx.fillStyle = '#0e1420';
    ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);

    const cam = computeCamera(map, state.player, state.screenShake || 0, time);

    ctx.save();
    ctx.translate(-cam.x, -cam.y);

    const startCol = Math.max(0, Math.floor(cam.x / S));
    const endCol = Math.min(map.layout[0].length - 1, Math.ceil((cam.x + VIEW_WIDTH) / S));
    const startRow = Math.max(0, Math.floor(cam.y / S));
    const endRow = Math.min(map.layout.length - 1, Math.ceil((cam.y + VIEW_HEIGHT) / S));

    const backdropDrawn = map.backdrop && GameAssets.drawIcon(
      ctx, map.backdrop, 0, 0, map.layout[0].length * S, map.layout.length * S
    );
    if (!backdropDrawn) {
      for (let gy = startRow; gy <= endRow; gy++) {
        const row = map.layout[gy];
        for (let gx = startCol; gx <= endCol; gx++) {
          drawBaseTile(ctx, map, row[gx], gx, gy, time);
        }
      }
    }

    drawRugs(ctx, map);

    if (map.buildings) {
      for (const b of map.buildings) drawBuilding(ctx, b);
    }

    if (map.decor) {
      for (const d of map.decor) drawDecorBase(ctx, d, time);
    }

    // Điểm phát sáng ấm áp ở tất cả cửa vào nhà hàng xóm, cổng trường & lớp học!
    ctx.fillStyle = `rgba(255, 228, 140, ${0.42 + Math.sin(time * 4) * 0.24})`;
    for (const p of map.portals) {
      ctx.fillRect(p.x * S + 10, p.y * S + 11, 12, 10);
    }

    const entities = [];
    if (map.id === 'school_canteen') addCanteenPupils(ctx, entities, time);

    // Lễ đài Tượng Bác Hồ Chí Minh & Cột Cờ Tổ Quốc trong Đại Khuôn Viên Trường THCS Nguyễn Huệ (cột 26..29, hàng 14)!
    if (map.id === 'school_campus') {
      for (let gy = startRow; gy <= endRow; gy++) {
        for (let gx = Math.max(0, startCol - 1); gx <= endCol; gx++) {
          if (map.layout[gy][gx] === 'z' && map.layout[gy][gx - 1] !== 'z') {
            entities.push({ y: gy * S, draw: () => GameAssets.drawIcon(ctx, 'stone_bench', gx * S, gy * S - 4, S * 2, S) });
          }
        }
      }
      entities.push({ y: 34 * S, draw: () => drawSkippingGroup(ctx, 23 * S, 34 * S, time) });
      entities.push({
        y: 14.2 * S,
        draw: () => drawSchoolMonument(ctx, 26 * S, 14 * S, time)
      });
    }

    if (map.furniture) {
      for (const f of map.furniture) {
        entities.push({
          y: (f.y + f.h - 0.8) * S,
          draw: () => drawFurnitureItem(ctx, f, time)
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
        drawCharacterSprite(
          ctx,
          0,
          Math.round(state.player.x),
          Math.round(state.player.y),
          state.player.dir,
          state.player.walkPhase,
          true,
          state.player.knockTimer || 0,
          state.player.invulnTimer || 0,
          time
        );
      }
    });

    entities.sort((a, b) => a.y - b.y);
    for (const e of entities) e.draw();

    drawLivingCreatures(ctx, map, time);
    drawTraffic(ctx, map, time);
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

  return { renderWorld, stepTraffic, isBlockedByVehicle, addFloatingShout };
})();
