// Bộ quản lý & nạp toàn bộ tài nguyên Pixel Art PNG trong thư mục assets/tilesets/:
// 1. LimeZu Modern Interiors Free (32x32): Room_Builder, Interiors, Characters_MV
// 2. LimeZu Serene Village: Serene Village Outside & Inside
// 3. Cainos Pixel Art Top Down - Basic (32x32): Cây cổ thụ có bóng đổ, Ghế đá, Tượng đá, Tường đá, Sân đá, Thảm cỏ
// 4. AlexKovacsArt 100 Free Pixel Art Foods: Cà phê, Trà sữa, Nước ngọt, Trứng ốp la, Bánh ngọt...
window.GameAssets = (() => {
  const images = {};
  const loaded = {};

  const ASSET_MANIFEST = {
    shutter_balcony: 'assets/neighborhood/shutter-balcony.png',
    noodle_counter: 'assets/neighborhood/noodle-counter.png',
    flowering_vine: 'assets/neighborhood/bougainvillea.png',
    canteen_room: 'assets/canteen/canteen-room.png',
    canteen_counter: 'assets/canteen/counter.png',
    canteen_table: 'assets/canteen/lunch-table.png',
    canteen_bread: 'assets/canteen/banh-mi.png',
    canteen_milk: 'assets/canteen/sua-dau-nanh.png',
    library_room: 'assets/library/reading-room.png',
    library_stacks: 'assets/library/book-stacks.png',
    archive_cabinet: 'assets/library/archive-cabinet.png',
    reading_table: 'assets/library/reading-tables.png',
    school_inlay: 'assets/campus/school-inlay.png',
    flame_tree: 'assets/campus/flame-tree.png',
    stone_bench: 'assets/campus/stone-bench.png',
    recess_students: 'assets/campus/recess-students.png',
    courtyard_brick: 'assets/campus/courtyard-brick.png',
    classroom_tile: 'assets/campus/classroom-tile.png',
    classroom_wall: 'assets/campus/classroom-wall.png',
    classroom_desk: 'assets/campus/classroom-desk.png',
    campus_mural: 'assets/campus/river-mural.png',
    book_marker: 'assets/campus/book-marker.png',

    // Bộ LimeZu
    room_builder: 'assets/tilesets/Modern tiles_Free/Interiors_free/32x32/Room_Builder_free_32x32.png',
    interiors: 'assets/tilesets/Modern tiles_Free/Interiors_free/32x32/Interiors_free_32x32.png',
    characters_mv: 'assets/tilesets/Modern tiles_Free/Characters_free/RPGMAKERMV/Characters_MV.png',
    serene_outside: 'assets/tilesets/Serene Village/16x16_original/Serene Village - Outside.png',
    serene_inside: 'assets/tilesets/Serene Village/16x16_original/Serene Village - Inside.png',

    // Bộ Cainos 32x32 (cây cổ thụ có bóng đổ, ghế đá, tượng đài, tường đá, nền đá, cỏ hoa)
    cainos_plant: 'assets/tilesets/Texture/Extra/TX Plant with Shadow.png',
    cainos_props: 'assets/tilesets/Texture/Extra/TX Props with Shadow.png',
    cainos_wall: 'assets/tilesets/Texture/TX Tileset Wall.png',
    cainos_stone: 'assets/tilesets/Texture/TX Tileset Stone Ground.png',
    cainos_grass: 'assets/tilesets/Texture/TX Tileset Grass.png',
    cainos_struct: 'assets/tilesets/Texture/TX Struct.png',

    // Bộ Kenney Roguelike Modern City (1036 mảnh 16x16: mái hiên sọc, xe đẩy dù, cột đèn cao áp, thùng rác phân loại, nắp cống, sạp hàng, dây phơi đồ, ô tô đỗ...)
    kenney_city: 'assets/tilesets/Tilemap/tilemap_packed.png',

    // Bộ 100 món ăn & đồ uống pixel art (bày lên bàn quán ăn/cà phê & trong nhà)
    food_coffee: 'assets/tilesets/Free_pixel_food_16x16/Icons/coffee_espresso.png',
    food_tea: 'assets/tilesets/Free_pixel_food_16x16/Icons/coffee_tea.png',
    food_boba: 'assets/tilesets/Free_pixel_food_16x16/Icons/boba_milktea.png',
    food_matcha: 'assets/tilesets/Free_pixel_food_16x16/Icons/boba_matcha.png',
    food_egg: 'assets/tilesets/Free_pixel_food_16x16/Icons/eggs_fried.png',
    food_coke: 'assets/tilesets/Free_pixel_food_16x16/Icons/soda_coke.png',
    food_cake: 'assets/tilesets/Free_pixel_food_16x16/Icons/cake_strawberry.png'
  };

  function preloadAll() {
    for (const [key, src] of Object.entries(ASSET_MANIFEST)) {
      const img = new Image();
      img.onload = () => {
        loaded[key] = true;
      };
      img.onerror = () => {
        loaded[key] = false;
        console.warn(`[GameAssets] Thiếu file: ${src}`);
      };
      img.src = encodeURI(src);
      images[key] = img;
    }
  }

  function has(key) {
    return !!loaded[key] && images[key] && images[key].complete && images[key].naturalWidth > 0;
  }

  function get(key) {
    return has(key) ? images[key] : null;
  }

  function drawSlice(ctx, key, sx, sy, sw, sh, dx, dy, dw, dh) {
    const img = get(key);
    if (!img) return false;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, sx, sy, sw, sh, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
    return true;
  }

  function drawIcon(ctx, key, dx, dy, dw, dh) {
    const img = get(key);
    if (!img) return false;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
    return true;
  }

  preloadAll();

  return { has, get, drawSlice, drawIcon, ASSET_MANIFEST };
})();
