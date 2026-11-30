// Engine chính: Điều khiển nhân vật, hơn 20 NPC đi bộ & tương tác trên phố, hội thoại có lựa chọn, mua đồ ăn & lưu game
(() => {
  const { TILE_SIZE, WALK_SPEED, RUN_SPEED, SAVE_KEY, INITIAL_STATS } = window.GameConfig;
  const { MAPS, SOLID_TILES } = window.GameMaps;
  const ITEMS = window.GameItems;
  const { getDialogue } = window.GameDialogues;
  const { getActiveQuest } = window.GameQuests;

  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const $ = (id) => document.getElementById(id);

  function formatMoney(amount) {
    return `${Number(amount || 0).toLocaleString('vi-VN')}đ`;
  }

  function createInitialState(playerName = 'Minh') {
    return {
      chapter: 1,
      playerName: playerName.trim() || 'Minh',
      mapId: 'home',
      player: {
        x: 4 * TILE_SIZE,
        y: 5 * TILE_SIZE,
        dir: 'down',
        walkPhase: 0
      },
      stats: { ...INITIAL_STATS },
      inventory: ['sach_toan_9', 'den_pin_mini'],
      flags: {}
    };
  }

  let state = createInitialState();
  let mode = 'title'; // 'title' | 'name_input' | 'overworld' | 'dialogue' | 'inventory'
  let transitioning = false;
  let keys = {};
  let stepSfxTimer = 0;
  let dialogueState = null;

  // Khởi tạo tọa độ pixel động cho các NPC đi tuần / đi bộ trên phố
  function initMapNpcs(mapId) {
    const map = MAPS[mapId];
    if (!map || !map.npcs) return;
    for (const npc of map.npcs) {
      if (npc.px === undefined) {
        npc.px = npc.x * TILE_SIZE;
        npc.py = npc.y * TILE_SIZE;
        npc.patrolIdx = 0;
        npc.walkPhase = 0;
      }
    }
  }

  // Cập nhật chuyển động đi bộ của các NPC trên vỉa hè & sân trường Nguyễn Huệ
  function updateNpcs(dt) {
    const map = MAPS[state.mapId];
    if (!map || !map.npcs) return;

    for (const npc of map.npcs) {
      if (npc.px === undefined) {
        npc.px = npc.x * TILE_SIZE;
        npc.py = npc.y * TILE_SIZE;
      }
      if (npc.urgentTimer && npc.urgentTimer > 0) {
        npc.urgentTimer = Math.max(0, npc.urgentTimer - dt);
        if (npc.urgentTimer <= 0) npc.urgentBark = null;
      }
      if (!npc.patrol || npc.patrol.length < 2) continue;

      // Tạm dừng lại nhìn người chơi nếu người chơi đứng sát bên cạnh
      const distToPlayer = Math.hypot(state.player.x - npc.px, state.player.y - npc.py);
      if (distToPlayer < 42) {
        npc.walkPhase = 0;
        continue;
      }

      const target = npc.patrol[npc.patrolIdx || 0];
      const tx = target.x * TILE_SIZE;
      const ty = target.y * TILE_SIZE;
      const dx = tx - npc.px;
      const dy = ty - npc.py;
      const dist = Math.hypot(dx, dy);
      const speed = npc.speed || 45;

      if (dist <= 2) {
        npc.px = tx;
        npc.py = ty;
        npc.patrolIdx = ((npc.patrolIdx || 0) + 1) % npc.patrol.length;
      } else {
        const vx = (dx / dist) * speed * dt;
        const vy = (dy / dist) * speed * dt;
        npc.px += vx;
        npc.py += vy;
        npc.walkPhase = (npc.walkPhase || 0) + dt * 8;
        if (Math.abs(dx) > Math.abs(dy)) {
          npc.dir = dx < 0 ? 'left' : 'right';
        } else {
          npc.dir = dy < 0 ? 'up' : 'down';
        }
      }
    }
  }

  function showToast(msg) {
    const toast = $('toast');
    toast.textContent = msg;
    toast.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.add('hidden'), 2800);
  }

  function updateHud() {
    const map = MAPS[state.mapId];
    $('locationName').textContent = map ? map.name : '';
    const quest = getActiveQuest(state);
    $('questBanner').textContent = `Mục tiêu: ${quest.short}`;
    $('hudPlayerName').textContent = state.playerName;
    $('hudMoney').textContent = formatMoney(state.stats.tien);
  }

  function saveGame(silent = false) {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
      if (!silent) {
        window.GameAudio.playSfx('confirm');
        showToast('💾 Đã lưu tiến trình hành trình!');
      }
    } catch {
      if (!silent) showToast('Không thể lưu vào trình duyệt.');
    }
  }

  function loadGame() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.mapId && MAPS[parsed.mapId]) {
        state = parsed;
        if (isBlocked(state.player.x, state.player.y)) {
          if (state.mapId === 'ntmk_alley') {
            state.player.x = 38 * TILE_SIZE;
            state.player.y = 4 * TILE_SIZE;
          } else {
            state.player.x = 4 * TILE_SIZE;
            state.player.y = 5 * TILE_SIZE;
          }
        }
        initMapNpcs(state.mapId);
        return true;
      }
    } catch {
      return false;
    }
    return false;
  }

  function peekSavedPlayerName() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.playerName ? parsed.playerName : null;
    } catch {
      return null;
    }
  }

  function isBlocked(nextX, nextY) {
    const map = MAPS[state.mapId];
    const padX = 7;
    const padTop = 16;
    const padBottom = 3;

    const corners = [
      [nextX + padX, nextY + padTop],
      [nextX + TILE_SIZE - padX, nextY + padTop],
      [nextX + padX, nextY + TILE_SIZE - padBottom],
      [nextX + TILE_SIZE - padX, nextY + TILE_SIZE - padBottom]
    ];

    for (const [cx, cy] of corners) {
      const gx = Math.floor(cx / TILE_SIZE);
      const gy = Math.floor(cy / TILE_SIZE);
      if (gy < 0 || gy >= map.layout.length || gx < 0 || gx >= map.layout[0].length) {
        return true;
      }
      const tile = map.layout[gy][gx];
      if (SOLID_TILES.has(tile)) return true;
    }
    return false;
  }

  function checkPortals() {
    if (transitioning) return;
    const map = MAPS[state.mapId];
    const centerX = state.player.x + TILE_SIZE / 2;
    const centerY = state.player.y + TILE_SIZE / 2;
    const gx = Math.floor(centerX / TILE_SIZE);
    const gy = Math.floor(centerY / TILE_SIZE);

    for (const p of map.portals) {
      if (p.x === gx && p.y === gy) {
        transitionToMap(p.targetMap, p.targetX, p.targetY, p.dir || state.player.dir);
        break;
      }
    }
  }

  function transitionToMap(targetMap, targetX, targetY, nextDir) {
    transitioning = true;
    window.GameAudio.playSfx('door');
    $('fadeOverlay').classList.add('active');

    setTimeout(() => {
      state.mapId = targetMap;
      state.player.x = targetX * TILE_SIZE;
      state.player.y = targetY * TILE_SIZE;
      state.player.dir = nextDir;
      initMapNpcs(targetMap);

      if (targetMap === 'ntmk_alley' && !state.flags.visited_alley) {
        state.flags.visited_alley = true;
      }

      const isCozyHome = targetMap === 'home' || targetMap.startsWith('house_');
      window.GameAudio.playBgm(isCozyHome ? 'home' : 'street');
      updateHud();
      saveGame(true);

      setTimeout(() => {
        $('fadeOverlay').classList.remove('active');
        transitioning = false;
      }, 110);
    }, 260);
  }

  // Tìm NPC hoặc Đồ vật / Biển báo gần nhân vật nhất để tương tác
  function findNearbyTarget() {
    const map = MAPS[state.mapId];
    const px = state.player.x + TILE_SIZE / 2;
    const py = state.player.y + TILE_SIZE / 2;

    let closest = null;
    let bestDist = 52;

    if (map.npcs) {
      for (const npc of map.npcs) {
        const nx = (npc.px !== undefined ? npc.px : npc.x * TILE_SIZE) + TILE_SIZE / 2;
        const ny = (npc.py !== undefined ? npc.py : npc.y * TILE_SIZE) + TILE_SIZE / 2;
        const d = Math.hypot(px - nx, py - ny);
        if (d < bestDist) {
          bestDist = d;
          closest = { isNpc: true, ref: npc, name: npc.name, dialogueId: npc.dialogueId };
        }
      }
    }

    for (const obj of map.interactables) {
      const ox = obj.x * TILE_SIZE + TILE_SIZE / 2;
      const oy = obj.y * TILE_SIZE + TILE_SIZE / 2;
      const d = Math.hypot(px - ox, py - oy);
      if (d < bestDist) {
        bestDist = d;
        closest = { isNpc: false, ref: obj, name: obj.name, dialogueId: obj.dialogueId };
      }
    }
    return closest;
  }

  // ===== HỆ THỐNG HỘI THOẠI & LỰA CHỌN PHÂN NHÁNH =====
  function startDialogue(dialogueId) {
    const data = getDialogue(dialogueId, state);
    if (!data) return;

    mode = 'dialogue';
    keys = {};
    $('interactPrompt').classList.add('hidden');
    $('dialogueOverlay').classList.remove('hidden');
    $('choiceContainer').classList.add('hidden');
    $('choiceContainer').innerHTML = '';

    dialogueState = {
      speaker: data.speaker,
      lines: [...data.lines],
      choices: data.choices || null,
      effect: data.effect || null,
      lineIndex: 0,
      charIndex: 0,
      charTimer: 0,
      waitingChoice: false
    };

    $('dialogueSpeaker').textContent = dialogueState.speaker;
    $('dialogueText').textContent = '';
    $('dialogueHint').textContent = 'Space / Click để tiếp tục ▾';
  }

  function applyEffect(effect) {
    if (!effect) return true;
    if (effect.buyPrice) {
      if (state.stats.tien < effect.buyPrice) {
        showToast('Bạn không đủ tiền tiêu vặt rồi!');
        return false;
      }
      state.stats.tien -= effect.buyPrice;
    }
    if (effect.setFlag) state.flags[effect.setFlag] = true;
    if (effect.setFlag2) state.flags[effect.setFlag2] = true;
    if (effect.addMoney) state.stats.tien += effect.addMoney;
    if (effect.addHocLuc) state.stats.hocLuc = Math.min(100, state.stats.hocLuc + effect.addHocLuc);
    if (effect.addTheLuc) state.stats.theLuc = Math.min(100, state.stats.theLuc + effect.addTheLuc);
    if (effect.addTinhThan) state.stats.tinhThan = Math.min(100, state.stats.tinhThan + effect.addTinhThan);
    if (effect.giveItem && ITEMS[effect.giveItem]) {
      state.inventory.push(effect.giveItem);
    }
    if (effect.toast) {
      window.GameAudio.playSfx('confirm');
      showToast(effect.toast);
    }
    updateHud();
    saveGame(true);
    return true;
  }

  function renderChoices(choices) {
    const box = $('choiceContainer');
    box.innerHTML = '';
    box.classList.remove('hidden');
    $('dialogueHint').textContent = 'Chọn câu trả lời của bạn';

    choices.forEach((choice) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = choice.label;
      btn.onclick = (e) => {
        e.stopPropagation();
        window.GameAudio.playSfx('confirm');
        box.classList.add('hidden');
        dialogueState.waitingChoice = false;
        dialogueState.choices = null;
        const ok = applyEffect(choice.effect);

        const replyLine = !ok ? 'Ôi trong túi mình không đủ tiền rồi, để bữa khác ghé vậy!' : choice.reply;
        if (replyLine) {
          dialogueState.lines = [replyLine];
          dialogueState.lineIndex = 0;
          dialogueState.charIndex = 0;
          $('dialogueText').textContent = '';
          $('dialogueHint').textContent = 'Space / Click để tiếp tục ▾';
        } else {
          closeDialogue();
        }
      };
      box.appendChild(btn);
    });
  }

  function closeDialogue() {
    dialogueState = null;
    $('dialogueOverlay').classList.add('hidden');
    mode = 'overworld';
    updateHud();
  }

  function advanceDialogue() {
    if (!dialogueState || dialogueState.waitingChoice) return;
    const currentLine = dialogueState.lines[dialogueState.lineIndex] || '';

    if (dialogueState.charIndex < currentLine.length) {
      dialogueState.charIndex = currentLine.length;
      $('dialogueText').textContent = currentLine;
      return;
    }

    window.GameAudio.playSfx('select');
    dialogueState.lineIndex++;

    if (dialogueState.lineIndex < dialogueState.lines.length) {
      dialogueState.charIndex = 0;
      $('dialogueText').textContent = '';
      return;
    }

    if (dialogueState.choices && dialogueState.choices.length > 0) {
      dialogueState.waitingChoice = true;
      renderChoices(dialogueState.choices);
      return;
    }

    if (dialogueState.effect) {
      applyEffect(dialogueState.effect);
      dialogueState.effect = null;
    }

    closeDialogue();
  }

  // ===== TÚI ĐỒ & NHẬT KÝ =====
  function openInventory() {
    if (mode !== 'overworld') return;
    mode = 'inventory';
    keys = {};
    window.GameAudio.playSfx('select');
    renderInventoryModal();
    $('inventoryModal').classList.remove('hidden');
  }

  function closeInventory() {
    if (mode !== 'inventory') return;
    $('inventoryModal').classList.add('hidden');
    mode = 'overworld';
  }

  function renderInventoryModal() {
    $('invPlayerName').textContent = state.playerName;
    $('invHocLuc').textContent = `${state.stats.hocLuc} / 100`;
    $('invTheLuc').textContent = `${state.stats.theLuc} / 100`;
    $('invTinhThan').textContent = `${state.stats.tinhThan} / 100`;
    $('invMoney').textContent = formatMoney(state.stats.tien);
    $('invQuestDetail').textContent = getActiveQuest(state).detail;

    const list = $('inventoryList');
    list.innerHTML = '';

    if (state.inventory.length === 0) {
      list.innerHTML = '<div style="color:#9cb0cc;font-size:13px;">Ba lô hiện đang trống.</div>';
      return;
    }

    state.inventory.forEach((itemId, idx) => {
      const item = ITEMS[itemId];
      if (!item) return;
      const btn = document.createElement('button');
      btn.className = 'item-row';
      const iconHtml = item.icon ? `<img src="${encodeURI(item.icon)}" style="width:28px;height:28px;image-rendering:pixelated;margin-right:10px;flex-shrink:0;" />` : '';
      btn.innerHTML = `<div style="display:flex;align-items:center;">${iconHtml}<div><div><b>${item.name}</b></div><div class="item-desc">${item.desc}</div></div></div>`;
      btn.onclick = () => {
        if (item.type === 'food' && item.effects) {
          if (item.effects.theLuc) state.stats.theLuc = Math.min(100, state.stats.theLuc + item.effects.theLuc);
          if (item.effects.tinhThan) state.stats.tinhThan = Math.min(100, state.stats.tinhThan + item.effects.tinhThan);
          state.inventory.splice(idx, 1);
          window.GameAudio.playSfx('heal');
          showToast(`Đã dùng ${item.name}!`);
          updateHud();
          renderInventoryModal();
          saveGame(true);
        } else {
          showToast('Vật phẩm quan trọng — luôn mang theo bên mình!');
        }
      };
      list.appendChild(btn);
    });
  }

  // Xử lý sự kiện khi người chơi đi ẩu ra ngoài lòng đường bị xe quẹt té ngã & người dân xung quanh hỏi thăm ngẫu nhiên!
  const CITIZEN_ACCIDENT_REACTIONS = [
    'Trời đất ơi! Đi đứng cẩn thận chứ con ơi!',
    'Có sao không cháu?! Ngã đau không, từ từ đứng dậy thôi!',
    'Ấy chết! Qua đường Quang Trung nhớ ngó đèn đỏ với vạch trắng nghe em!',
    'Hú hồn chưa! Cũng may bác tài thắng kịp đó con!',
    'Đi học vội mấy cũng phải ngó trước ngó sau nghe cháu ơi!',
    'Trầy chân chưa kìa? Lần sau nhớ chờ đèn đỏ rồi hẵng băng qua đường nghen!',
    'Đường Nguyễn Thị Minh Khai xe đông lắm, coi chừng nghe con!',
    'Ơn giời không sao! Đứng dậy phủi quần áo đi cháu!'
  ];

  const DRIVER_REACTIONS = [
    'Bíp bíp!! Thắng muốn cháy lốp luôn! Em học sinh có sao không?!',
    'Trời ơi đi ra đường lớn bất ngờ quá vậy em?! Có đau ở đâu không?',
    'Coi chừng xe kìa cháu ơi! May mà chú chạy chậm thắng kịp!'
  ];

  function handleTrafficHit(vehicle, lane) {
    window.GameAudio.playSfx('horn_hit');
    state.player.knockTimer = 1.35;
    state.player.invulnTimer = 2.8;
    state.player.walkPhase = 0;
    state.screenShake = 1.0;
    state.stats.theLuc = Math.max(10, (state.stats.theLuc || 80) - 5);
    updateHud();

    // Đẩy nhẹ nhân vật văng ra khỏi đầu mũi xe về hướng an toàn (không bao giờ kẹt vào tường!)
    const pushCandidates = lane.axis === 'x'
      ? [[0, lane.laneTile >= 28 ? 26 : -26], [lane.dir * 22, 0], [0, -24], [0, 24]]
      : [[lane.laneTile >= 54 ? 26 : -26, 0], [0, lane.dir * 22], [-24, 0], [24, 0]];

    for (const [ox, oy] of pushCandidates) {
      const tx = state.player.x + ox;
      const ty = state.player.y + oy;
      if (!isBlocked(tx, ty)) {
        state.player.x = tx;
        state.player.y = ty;
        break;
      }
    }

    // Câu cảm thán tức thì của tài xế ngay tại vị trí xe phanh gấp
    const driverText = DRIVER_REACTIONS[Math.floor(Math.random() * DRIVER_REACTIONS.length)];
    window.GameRenderer.addFloatingShout(state.player.x + 16, state.player.y - 34, driverText);

    // Các người dân / học sinh đứng gần hiện trường quay mặt lại hỏi thăm ngẫu nhiên!
    const map = MAPS[state.mapId];
    let reactedCount = 0;
    if (map && map.npcs) {
      for (const npc of map.npcs) {
        const nx = npc.px !== undefined ? npc.px : npc.x * TILE_SIZE;
        const ny = npc.py !== undefined ? npc.py : npc.y * TILE_SIZE;
        const dist = Math.hypot(state.player.x - nx, state.player.y - ny);
        if (dist < 320 && reactedCount < 3) {
          const dx = state.player.x - nx;
          const dy = state.player.y - ny;
          npc.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
          npc.urgentBark = CITIZEN_ACCIDENT_REACTIONS[Math.floor(Math.random() * CITIZEN_ACCIDENT_REACTIONS.length)];
          npc.urgentTimer = 4.2;
          reactedCount++;
        }
      }
    }

    const randomToast = CITIZEN_ACCIDENT_REACTIONS[Math.floor(Math.random() * CITIZEN_ACCIDENT_REACTIONS.length)];
    showToast(`⚠️ Cẩn thận xe cộ! "${randomToast}" (-5 Thể lực)`);
  }

  // ===== VÒNG LẶP CHÍNH =====
  let lastTs = performance.now();

  function gameLoop(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    const time = ts / 1000;
    const currentMap = MAPS[state.mapId];

    if (state.screenShake && state.screenShake > 0) {
      state.screenShake = Math.max(0, state.screenShake - dt * 2.8);
    }
    if (state.player.knockTimer && state.player.knockTimer > 0) {
      state.player.knockTimer = Math.max(0, state.player.knockTimer - dt);
    }
    if (state.player.invulnTimer && state.player.invulnTimer > 0) {
      state.player.invulnTimer = Math.max(0, state.player.invulnTimer - dt);
    }

    if (mode === 'overworld' && !transitioning && currentMap) {
      updateNpcs(dt);
      window.GameRenderer.stepTraffic(currentMap, state, dt, time, handleTrafficHit);

      // Khi đang bị té ngã choáng váng trên đường thì chờ đứng dậy xong mới di chuyển tiếp
      const canMove = !(state.player.knockTimer && state.player.knockTimer > 0);
      const speed = keys['shift'] ? RUN_SPEED : WALK_SPEED;
      let dx = 0;
      let dy = 0;
      if (canMove) {
        if (keys['w'] || keys['arrowup']) dy -= 1;
        if (keys['s'] || keys['arrowdown']) dy += 1;
        if (keys['a'] || keys['arrowleft']) dx -= 1;
        if (keys['d'] || keys['arrowright']) dx += 1;
      }

      if (dx !== 0 || dy !== 0) {
        const len = Math.hypot(dx, dy);
        dx /= len;
        dy /= len;

        if (Math.abs(dx) > Math.abs(dy)) {
          state.player.dir = dx < 0 ? 'left' : 'right';
        } else {
          state.player.dir = dy < 0 ? 'up' : 'down';
        }

        const nextX = state.player.x + dx * speed * dt;
        const nextY = state.player.y + dy * speed * dt;

        if (!isBlocked(nextX, state.player.y) && !window.GameRenderer.isBlockedByVehicle(currentMap, nextX, state.player.y)) {
          state.player.x = nextX;
        }
        if (!isBlocked(state.player.x, nextY) && !window.GameRenderer.isBlockedByVehicle(currentMap, state.player.x, nextY)) {
          state.player.y = nextY;
        }

        state.player.walkPhase += dt * (keys['shift'] ? 14 : 10);
        stepSfxTimer -= dt;
        if (stepSfxTimer <= 0) {
          window.GameAudio.playSfx('step');
          stepSfxTimer = keys['shift'] ? 0.21 : 0.29;
        }
        checkPortals();
      } else {
        state.player.walkPhase = 0;
      }

      // Hiển thị tên cửa vào Nhà hàng xóm / Cổng trường khi đứng ngay sát bậc thềm portal!
      let portalHint = null;
      const pGx = Math.floor((state.player.x + TILE_SIZE / 2) / TILE_SIZE);
      const pGy = Math.floor((state.player.y + TILE_SIZE / 2) / TILE_SIZE);
      for (const p of currentMap.portals) {
        if (Math.abs(p.x - pGx) <= 1 && Math.abs(p.y - pGy) <= 1 && p.label) {
          portalHint = p.label;
          break;
        }
      }

      const nearby = findNearbyTarget();
      const prompt = $('interactPrompt');
      if (nearby) {
        const verb = nearby.isNpc ? 'trò chuyện với' : 'xem';
        prompt.innerHTML = `Nhấn <b>Space</b> để ${verb} <b>${nearby.name}</b>`;
        prompt.classList.remove('hidden');
      } else if (portalHint) {
        prompt.innerHTML = `Bước tiếp để <b>${portalHint}</b>`;
        prompt.classList.remove('hidden');
      } else {
        prompt.classList.add('hidden');
      }
    }

    if (mode === 'dialogue' && dialogueState && !dialogueState.waitingChoice) {
      const fullLine = dialogueState.lines[dialogueState.lineIndex] || '';
      if (dialogueState.charIndex < fullLine.length) {
        dialogueState.charTimer += dt;
        if (dialogueState.charTimer >= 0.018) {
          dialogueState.charTimer = 0;
          dialogueState.charIndex++;
          $('dialogueText').textContent = fullLine.slice(0, dialogueState.charIndex);
          if (dialogueState.charIndex % 3 === 0) {
            window.GameAudio.playSfx('blip');
          }
        }
      }
    }

    window.GameRenderer.renderWorld(ctx, state, time, dt);
    requestAnimationFrame(gameLoop);
  }

  window.addEventListener('keydown', (e) => {
    if (mode === 'name_input') {
      if (e.key === 'Enter') confirmNewGameWithName();
      return;
    }

    const k = e.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
      e.preventDefault();
    }

    if (k === 'm') {
      const isMuted = window.GameAudio.toggleMute();
      $('btnMute').textContent = isMuted ? '🔇' : '🔊';
      return;
    }

    if (mode === 'dialogue') {
      if (k === ' ' || k === 'enter' || k === 'e') advanceDialogue();
      return;
    }

    if (mode === 'inventory') {
      if (k === 'i' || k === 'escape') closeInventory();
      return;
    }

    if (mode === 'overworld') {
      keys[k] = true;
      if (k === ' ' || k === 'enter' || k === 'e') {
        const target = findNearbyTarget();
        if (target) {
          if (target.isNpc && target.ref) {
            // Quay mặt NPC về phía người chơi khi nói chuyện
            const nx = target.ref.px !== undefined ? target.ref.px : target.ref.x * TILE_SIZE;
            const ny = target.ref.py !== undefined ? target.ref.py : target.ref.y * TILE_SIZE;
            const dx = state.player.x - nx;
            const dy = state.player.y - ny;
            if (Math.abs(dx) > Math.abs(dy)) {
              target.ref.dir = dx < 0 ? 'left' : 'right';
            } else {
              target.ref.dir = dy < 0 ? 'up' : 'down';
            }
          }
          window.GameAudio.playSfx('select');
          startDialogue(target.dialogueId);
        }
      } else if (k === 'i') {
        openInventory();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.key.toLowerCase()] = false;
  });

  $('dialogueOverlay').addEventListener('click', () => advanceDialogue());
  $('btnInventory').addEventListener('click', () => openInventory());
  $('btnCloseInventory').addEventListener('click', () => closeInventory());
  $('btnSave').addEventListener('click', () => saveGame(false));
  $('btnMute').addEventListener('click', () => {
    const isMuted = window.GameAudio.toggleMute();
    $('btnMute').textContent = isMuted ? '🔇' : '🔊';
  });

  function startSession(useSaved, customName) {
    if (useSaved && loadGame()) {
      showToast(`Chào mừng ${state.playerName} quay lại Đà Nẵng!`);
    } else {
      state = createInitialState(customName);
      initMapNpcs(state.mapId);
      saveGame(true);
    }
    $('titleScreen').classList.add('hidden');
    $('hud').classList.remove('hidden');
    mode = 'overworld';
    updateHud();
    window.GameAudio.playSfx('confirm');
    const isCozyHome = state.mapId === 'home' || state.mapId.startsWith('house_');
    window.GameAudio.playBgm(isCozyHome ? 'home' : 'street');
  }

  function confirmNewGameWithName() {
    const rawName = $('playerNameInput').value.trim();
    const chosenName = rawName.length > 0 ? rawName : 'Minh';
    startSession(false, chosenName);
  }

  $('btnNewGame').addEventListener('click', () => {
    window.GameAudio.playSfx('select');
    $('titleMenuCard').classList.add('hidden');
    $('nameInputCard').classList.remove('hidden');
    mode = 'name_input';
    $('playerNameInput').value = '';
    setTimeout(() => $('playerNameInput').focus(), 40);
  });

  $('btnBackTitle').addEventListener('click', () => {
    window.GameAudio.playSfx('select');
    $('nameInputCard').classList.add('hidden');
    $('titleMenuCard').classList.remove('hidden');
    mode = 'title';
  });

  $('btnConfirmName').addEventListener('click', () => confirmNewGameWithName());
  $('btnContinue').addEventListener('click', () => startSession(true));

  const savedName = peekSavedPlayerName();
  if (savedName) {
    $('btnContinue').textContent = `↻ Tiếp tục (${savedName})`;
    $('btnContinue').classList.remove('hidden');
  }

  initMapNpcs(state.mapId);
  requestAnimationFrame(gameLoop);
})();
