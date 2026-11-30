// Dữ liệu hội thoại cho hơn 20 NPC, quán xá thực tế trên đường Nguyễn Thị Minh Khai - Quang Trung
// và Trường THCS Nguyễn Huệ (134 Quang Trung), kèm lựa chọn trả lời & nhiệm vụ phụ "Lời đồn Cô Thủ Thư"
window.GameDialogues = {
  getDialogue(id, state) {
    const playerName = state.playerName || 'Minh';

    switch (id) {
      // ===== TRONG NHÀ =====
      case 'home_mom_note':
        if (state.flags.read_mom_note) {
          return {
            speaker: 'Tờ Giấy Nhắn Của Mẹ',
            lines: [
              `"${playerName} đi học nhớ ăn sáng đầy đủ nha con. Cuối tuần rảnh mẹ bắt xe về nấu canh chua cá lóc cho ăn!"`
            ]
          };
        }
        return {
          speaker: 'Tờ Giấy Nhắn Của Mẹ',
          lines: [
            'Trên bàn gỗ phòng khách có tờ giấy viết tay của mẹ kẹp cùng một phong bì nhỏ:',
            `"${playerName} ơi, ba mẹ đi công trình xa vài tuần nha con. Mẹ có kho sẵn nồi thịt để trong tủ lạnh và gửi con thêm 50.000đ ăn sáng."`,
            '"Sáng nay thằng Hùng đầu kiệt qua rủ con đi học đó. Từ kiệt mình ra đường Nguyễn Thị Minh Khai, đi xuống Ngã tư Quang Trung rồi rẽ phải qua 134 Quang Trung là tới trường Nguyễn Huệ thôi!"'
          ],
          effect: {
            setFlag: 'read_mom_note',
            addMoney: 50000,
            giveItem: 'com_me_nau',
            toast: 'Nhận 50.000đ & Hộp Thịt Kho Mẹ Nấu!'
          }
        };

      case 'home_desk':
        return {
          speaker: 'Bàn Học Lớp 9',
          lines: [
            'Góc học tập bên cửa sổ. Sách Toán, Ngữ Văn, Tiếng Anh lớp 9 xếp ngay ngắn cùng thời khóa biểu Trường THCS Nguyễn Huệ.',
            'Mẩu giấy dán cạnh đèn bàn: "Mục tiêu năm nay: Đỗ lớp 10 THPT Phan Châu Trinh hoặc THPT Trần Phú!"'
          ]
        };

      case 'home_bed':
        return {
          speaker: 'Giường Ngủ',
          lines: ['Chiếc giường nhỏ có mùi nắng gió Đà Nẵng. Ngoài cửa sổ là giàn hoa giấy hồng rực trong kiệt.']
        };

      case 'home_fridge':
        return {
          speaker: 'Tủ Lạnh Gia Đình',
          lines: ['Trong tủ lạnh có chai nước mát và mấy hộp đồ ăn mẹ nấu sẵn trước khi đi làm xa.']
        };

      case 'home_bike':
        return {
          speaker: 'Chiếc Xe Đạp Mini',
          lines: ['Chiếc xe đạp đồng hành suốt 4 năm cấp 2 tại trường THCS Nguyễn Huệ.']
        };

      // ===== NPC NGOÀI PHỐ & KIỆT NGUYỄN THỊ MINH KHAI =====
      case 'npc_hung':
        if (!state.flags.talked_hung) {
          return {
            speaker: 'Hùng (Bạn thân cùng kiệt - Lớp 9/1)',
            lines: [
              `Ê ${playerName}! Dậy rồi hả? Tớ đứng đợi cậu ở đầu kiệt nãy giờ!`,
              'Ra đầu kiệt là đường Nguyễn Thị Minh Khai, đi xuống ngã tư đèn đỏ rồi rẽ phải qua đường Quang Trung là tới cổng Trường THCS Nguyễn Huệ (134 Quang Trung) liền.',
              'À mà này... cậu có nghe tụi trong lớp đồn chuyện "Cô Thủ Thư" ở phòng thư viện trường mình lúc chiều muộn không?'
            ],
            choices: [
              {
                label: '📚 "Đi học thôi, vào Lớp 9/1 gặp cô Hà trước đã!" (+5 Tinh thần)',
                effect: { setFlag: 'talked_hung', addTinhThan: 5, toast: 'Đã nhận nhiệm vụ: Đi tới Trường THCS Nguyễn Huệ!' },
                reply: 'Chuẩn luôn! Đi thẳng ra đường Nguyễn Thị Minh Khai, xuống Ngã tư Quang Trung rồi rẽ phải là tới trường mình!'
              },
              {
                label: '👻 "Chuyện Cô Thủ Thư là sao? Tí vô Thư Viện trường xem thử!" (+Nhiệm vụ phụ Bí ẩn)',
                effect: { setFlag: 'talked_hung', setFlag2: 'accepted_library_rumor', addTinhThan: 5, toast: 'Mở nhiệm vụ phụ: Tìm hiểu lời đồn Cô Thủ Thư!' },
                reply: 'Gan vậy! Nghe đồn ở kệ sổ lưu niệm cũ góc cuối Thư Viện trường Nguyễn Huệ có kẹp một mảnh giấy lạ lắm. Tới trường tụi mình ghé xem!'
              }
            ]
          };
        }
        return {
          speaker: 'Hùng (Bạn thân lớp 9/1)',
          lines: [
            'Cứ đi ra đường Nguyễn Thị Minh Khai bên phải, đi xuống Ngã tư Quang Trung rồi rẽ phải dọc đường Quang Trung là thấy cổng lớn Trường THCS Nguyễn Huệ (134 Quang Trung) ngay!'
          ]
        };

      case 'npc_bahoa':
        return {
          speaker: 'Bà Hoa (Xôi Gà 37A Nguyễn Thị Minh Khai)',
          lines: [
            `Chào ${playerName}! Đi học sớm vậy con? Xôi gà hành phi nóng hổi mới ra lò đây!`,
            'Học sinh trường Nguyễn Huệ bà tính giá ưu đãi 15.000đ một gói thôi, ăn cho ấm bụng lấy sức học Toán!'
          ],
          choices: [
            {
              label: '🍛 Mua 1 gói Xôi Gà Bà Hoa (15.000đ -> +20 Thể lực, +10 Tinh thần)',
              effect: { buyPrice: 15000, addTheLuc: 20, addTinhThan: 10, toast: 'Đã ăn Xôi Gà Bà Hoa 37A NTMK (+20 Thể lực, +10 Tinh thần)!' },
              reply: 'Của con đây, thêm nhiều gà xé với hành phi giòn rụm luôn đó. Đi học giỏi nha con!'
            },
            {
              label: '👋 "Dạ sáng nay con ăn đồ mẹ nấu rồi, con chào bà ạ!"',
              effect: {},
              reply: 'Ừ ngoan lắm, bữa nào thèm xôi gà thì ghé 37A Nguyễn Thị Minh Khai nha!'
            }
          ]
        };

      case 'npc_guest_xoiga':
        return {
          speaker: 'Chú Hải (Khách ăn sáng)',
          lines: [
            'Sáng nào đi làm qua đường Nguyễn Thị Minh Khai chú cũng phải tạt vô làm dĩa xôi gà Bà Hoa mới chịu nổi!'
          ]
        };

      case 'npc_conho':
        return {
          speaker: 'Cô Nhỏ (Bún Đậu 74A Nguyễn Thị Minh Khai)',
          lines: [
            'Buổi sáng cô mới dọn hàng chuẩn bị đậu hũ với chả cốm thôi. Trưa tan học ở trường Nguyễn Huệ về thì rủ đám bạn ghé 74A Nguyễn Thị Minh Khai ăn bún đậu nha!'
          ]
        };

      case 'npc_coba':
        return {
          speaker: 'Cô Ba Tạp Hóa',
          lines: [
            `Ôi ${playerName} đó hả con? Mẹ con mới đi công trình xa hả? Ở nhà tự lập giỏi ghê!`,
            'Khi nào rảnh ghé phụ cô giao mấy lốc nước ngọt qua quán cà phê bên đường, cô trả tiền công thêm cho mà tiêu vặt nhé!'
          ]
        };

      case 'npc_guest_cuango':
        return {
          speaker: 'Anh Khoa (Khách tại Cửa Ngõ Café - 102 NTMK)',
          lines: [
            'Không gian ở Cửa Ngõ Café 102 Nguyễn Thị Minh Khai nhiều cây xanh mát rượi.',
            'Hồi xưa anh cũng học THCS Nguyễn Huệ ở 134 Quang Trung rồi thi lên THPT Phan Châu Trinh đó. Lớp 9 ráng nắm chắc Toán với Văn là đậu chắc!'
          ]
        };

      case 'npc_guest_xiu':
        return {
          speaker: 'Chị Thảo (Khách tại XIU Café - 128 NTMK)',
          lines: [
            'Quán XIU Café ở 128 Nguyễn Thị Minh Khai có bức tường vàng với giàn hoa giấy nhìn y hệt phố cổ Hội An thu nhỏ giữa lòng Hải Châu vậy!'
          ]
        };

      case 'npc_ancafe':
        return {
          speaker: 'Anh Minh (An Café Muối - 47 Quang Trung)',
          lines: [
            'Ngã tư Quang Trung – Nguyễn Thị Minh Khai sáng nào cũng nhộn nhịp xe cộ.',
            'Từ quán anh nhìn sang bên trái một đoạn ngắn là thấy cổng trường THCS Nguyễn Huệ của tụi em rồi đó!'
          ]
        };

      case 'npc_tuan_photo':
        return {
          speaker: 'Anh Tuấn (Tiệm Photo 132 Quang Trung)',
          lines: [
            'Tiệm anh nằm sát vách trường THCS Nguyễn Huệ nên mùa thi lớp 10 nào cũng photo hàng ngàn bộ đề tuyển sinh Trần Phú, Phan Châu Trinh!',
            'Cần tài liệu ôn thi Toán - Văn - Anh lớp 9 thì cứ ghé tiệm anh nhé!'
          ]
        };

      case 'npc_bacbay':
        return {
          speaker: 'Bác Bảy (Tổ trưởng dân phố)',
          lines: [
            'Khu phố Nguyễn Thị Minh Khai – Quang Trung mình vừa gần trường học, vừa gần bờ sông Hàn.',
            'Đi qua ngã tư nhớ để ý xe máy với taxi đang chạy ngoài đường nhé cháu!'
          ]
        };

      case 'npc_colan':
        return {
          speaker: 'Cô Lan (Phụ huynh trên đường Quang Trung)',
          lines: [
            'Cô vừa chở con bé lớp 6 vào cổng trường Nguyễn Huệ xong. Ngôi trường 134 Quang Trung này lâu đời và dạy tốt có tiếng ở quận Hải Châu mình đó.'
          ]
        };

      case 'npc_student_street':
        return {
          speaker: 'Học Sinh THCS Nguyễn Huệ',
          lines: [
            'Sáng nào đi bộ dọc đường Nguyễn Thị Minh Khai rồi rẽ qua Quang Trung vào trường cũng gặp bao nhiêu bạn quen!'
          ]
        };

      // ===== TRONG KHUÔN VIÊN TRƯỜNG THCS NGUYỄN HUỆ (134 QUANG TRUNG) =====
      case 'npc_bactu':
        return {
          speaker: 'Bác Tư Bảo Vệ (Cổng trường 134 Quang Trung)',
          lines: [
            `Chào cháu ${playerName}! Vào sân trường đi cháu, Lớp 9/1 của cô Hà nằm ở cửa bên trái dãy nhà học chính nhé.`,
            'Còn cửa bên phải là Phòng Thư Viện. Mấy đứa học sinh cứ hay đồn chuyện "Cô Thủ Thư" mỗi khi trời chiều, chứ bác gác ở đây mấy chục năm có thấy ma cỏ gì đâu... chỉ thỉnh thoảng gió thổi rơi sách thôi!'
          ]
        };

      case 'npc_vy_saodo':
        return {
          speaker: 'Vy (Đội Sao Đỏ THCS Nguyễn Huệ)',
          lines: [
            `Khăn quàng đỏ chỉnh tề, đi học đúng giờ — tốt lắm ${playerName}! Lớp 9/1 sáng nay được cộng điểm thi đua nhé!`
          ]
        };

      case 'npc_mai_study':
        return {
          speaker: 'Mai (Học sinh lớp 9/1)',
          lines: [
            'Ngồi dưới tán cây phượng trong sân trường Nguyễn Huệ mát ghê. Tớ đang ôn lại bài nghị luận văn học để chuẩn bị kiểm tra đầu năm.'
          ]
        };

      case 'npc_duc_rumor':
        return {
          speaker: 'Đức (Bạn cùng lớp 9/1)',
          lines: [
            'Suỵt! Nói nhỏ thôi... Cậu nhìn cửa Phòng Thư Viện ngay phía sau tớ kìa!',
            'Mấy anh chị khóa trước kể lại truyền thuyết đô thị nổi tiếng nhất trường Nguyễn Huệ mình là chuyện về "Cô Thủ Thư" lúc trường ở lại cắm trại đêm.',
            'Tớ mới phát hiện ở kệ sách cuối phòng thư viện có một quyển sổ lưu niệm cũ bị giấu kỹ lắm. Cậu dám bước vào cửa Thư Viện kiểm tra không?'
          ],
          effect: { setFlag: 'accepted_library_rumor' }
        };

      case 'statue_uncle_ho':
        return {
          speaker: 'Tượng Đài Bác Hồ Chí Minh & Cột Cờ Tổ Quốc',
          lines: [
            'Tượng Bác Hồ Chí Minh hiền từ vẫy tay chào các cháu học sinh, đặt trang trọng bên cạnh Cột Cờ Tổ Quốc đỏ thắm sao vàng giữa sân trường THCS Nguyễn Huệ.',
            'Trên bảng đồng khắc dòng chữ vàng: "Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người."'
          ]
        };

      case 'sign_school_gate':
        return {
          speaker: 'Cổng Trường THCS Nguyễn Huệ (134 Quang Trung)',
          lines: [
            'TRƯỜNG TRUNG HỌC CƠ SỞ NGUYỄN HUỆ — Địa chỉ: 134 Quang Trung, quận Hải Châu, TP. Đà Nẵng.',
            'Bước thẳng vào cổng để chuyển cảnh sang Đại khuôn viên trường (gồm Dãy học mái đỏ, Dãy thư viện mái xanh, Sân bóng rổ, Nhà đa năng, Căng tin & Lễ đài Bác Hồ)!'
          ]
        };

      // ===== 3 NGÔI NHÀ DÂN HÀNG XÓM (MỖI NHÀ NỘI THẤT & CÂU CHUYỆN RIÊNG!) =====
      case 'npc_comai_hung':
        if (!state.flags.visited_comai_gift) {
          return {
            speaker: 'Cô Mai (Mẹ của Hùng — 45 Kiệt NTMK)',
            lines: [
              `Ôi ${playerName} qua nhà chơi đó hả con! Thằng Hùng mới chạy ra đầu kiệt đợi con đi học rồi.`,
              'Ba mẹ con đi công trình xa, ở nhà một mình thiếu gì cứ chạy qua bấm chuông gọi cô Mai nghen! Nè, cầm lấy hộp sữa tươi cô mới mua uống cho khỏe!'
            ],
            effect: {
              setFlag: 'visited_comai_gift',
              addTheLuc: 10,
              addTinhThan: 5,
              toast: 'Cô Mai tặng hộp sữa mát (+10 Thể lực, +5 Tinh thần)!'
            }
          };
        }
        return {
          speaker: 'Cô Mai (Mẹ của Hùng)',
          lines: [
            `Chiều tối học bài buồn thì rủ thằng Hùng qua học nhóm nha ${playerName}, cuối tuần cô nấu mì Quảng ếch đãi hai đứa!`
          ]
        };

      case 'hung_pc_desk':
        return {
          speaker: 'Góc Máy Tính & Kệ Truyện Của Hùng',
          lines: [
            'Bộ máy tính bàn màn hình phẳng của Hùng đang mở dở tài liệu ôn thi Tiếng Anh lớp 9... kèm mấy tập truyện Doraemon và Conan xếp đầy kệ bên cạnh!'
          ]
        };

      case 'npc_babay':
        return {
          speaker: 'Bà Bảy (Nhà số 82 Nguyễn Thị Minh Khai)',
          lines: [
            `Vào nhà uống ngụm nước chè xanh cho mát đi ${playerName}! Ông Bảy nhà bà mới đi tuần khu phố ngoài ngã tư Quang Trung rồi.`,
            'Ngôi nhà gỗ này vợ chồng bà ở từ hồi đường Nguyễn Thị Minh Khai còn vắng xe. Nhìn tụi nhỏ xóm mình lớn nhanh, đứa nào cũng chăm ngoan sắp thi lên cấp 3 Phan Châu Trinh, Trần Phú mà bà mừng!'
          ],
          effect: { addTinhThan: 3 }
        };

      case 'bacbay_altar_shelf':
        return {
          speaker: 'Tủ Sách Xưa & Kỷ Vật Đà Nẵng',
          lines: [
            'Trên kệ gỗ lim bóng loáng là những bức ảnh đen trắng chụp Cầu Quay Sông Hàn ngày khánh thành năm 2000 và bằng khen "Gia Đình Văn Hóa Quận Hải Châu".'
          ]
        };

      case 'npc_chuhoang_khanh':
        return {
          speaker: 'Chú Hoàng (Bố của Lớp trưởng Khánh — Kỹ sư cầu đường)',
          lines: [
            `Chào ${playerName}, bạn cùng lớp 9/1 với con bé Khánh nhà chú phải không?`,
            'Con bé Khánh nhắc tên cháu suốt! Muốn thi đỗ THPT Phan Châu Trinh thì môn Toán phải trình bày thật chặt chẽ từng bước lập luận nhé. Khi nào cần hỏi bài hình học cứ ghé nhà chú!'
          ],
          effect: { addHocLuc: 2 }
        };

      case 'khanh_study_board':
        return {
          speaker: 'Bảng Tự Học Tại Gia Của Khánh',
          lines: [
            'Chiếc bảng xanh treo trong góc học tập của lớp trưởng Khánh ghi kín lịch ôn luyện 3 môn Toán – Văn – Anh và danh sách các trường THPT mơ ước tại Đà Nẵng.'
          ]
        };

      // ===== CÁC QUÁN XÁ MỚI KHU TÂY QUANG TRUNG & TRONG KHUÔN VIÊN LỚN THCS NGUYỄN HUỆ =====
      case 'npc_dinam_miquang':
        return {
          speaker: 'Dì Năm (Mì Quảng Phú Chiêm - Kiệt Quang Trung)',
          lines: [
            `Mì Quảng gà trứng bánh tráng mè giòn rụm nóng hổi đây ${playerName} ơi! Ăn một tô là học suốt 5 tiết sáng không biết đói luôn!`
          ],
          choices: [
            {
              label: '🍜 Ăn 1 tô Mì Quảng Gà Trứng (20.000đ -> +25 Thể lực, +10 Tinh thần)',
              effect: { buyPrice: 20000, addTheLuc: 25, addTinhThan: 10, toast: 'Đã thưởng thức Mì Quảng Đà Nẵng (+25 Thể lực, +10 Tinh thần)!' },
              reply: 'Thêm rau sống Trà Quế với trái ớt xanh giòn tan đúng vị Đà Nẵng luôn nha con!'
            },
            {
              label: '👋 "Dạ để trưa tan học con ghé ăn ạ!"',
              effect: {},
              reply: 'Ừ đi học giỏi nha con!'
            }
          ]
        };

      case 'npc_cafeyen':
        return {
          speaker: 'Chị Nhi (Tiệm Cà Phê Yên - Hẻm Quang Trung)',
          lines: [
            'Góc sân nhỏ rợp bóng cây bên hông trường THCS Nguyễn Huệ này yên bình lắm, nhiều thầy cô giáo của trường cũng hay ghé uống trà hoa cúc mỗi sáng đó em!'
          ]
        };

      case 'npc_cotu_canteen':
        return {
          speaker: 'Cô Tư (Căng Tin Trường THCS Nguyễn Huệ)',
          lines: [
            `Ra chơi đói bụng chưa ${playerName}? Căng tin trường mới nướng mẻ Bánh mì que pate cay Đà Nẵng thơm lừng với sữa đậu nành đá mát lạnh nè!`
          ],
          choices: [
            ...['banh_mi_que', 'sua_dau_nanh'].map(id => {
              const item = window.GameItems[id];
              return {
                label: item.name + ' mang theo · ' + item.price.toLocaleString('vi-VN') + 'đ',
                effect: { buyPrice: item.price, giveItem: id, toast: 'Đã cất ' + item.name.toLowerCase() + ' vào cặp.' },
                reply: 'Của con đây. Đi chậm thôi kẻo làm rơi nha!'
              };
            }),
            {
              label: 'Ăn tại chỗ: bánh mì que + sữa đậu nành (10.000đ -> +15 Thể lực, +8 Tinh thần)',
              effect: { buyPrice: 10000, addTheLuc: 15, addTinhThan: 8, toast: 'Đã ăn Bánh mì que Căng tin (+15 Thể lực, +8 Tinh thần)!' },
              reply: 'Nóng giòn rụm luôn đó con, ăn lẹ kẻo đánh trống vô tiết tiếp theo nghen!'
            },
            {
              label: '😊 "Dạ con ghé thăm cô Tư chút thôi ạ!"',
              effect: {},
              reply: 'Ừa ra sân xem mấy bạn lớp 9 thi đấu bóng rổ vui lắm kìa con!'
            }
          ]
        };

      case 'npc_thay_theduc':
        return {
          speaker: 'Thầy Sơn (Giáo viên Thể dục THCS Nguyễn Huệ)',
          lines: [
            'Một, hai, ba, bốn! Lớp 9 ôn thi căng thẳng mấy cũng phải chạy vài vòng sân bóng rổ hoặc đá cầu giờ ra chơi cho khỏe người nha các em!'
          ]
        };

      case 'npc_thay_phuc':
        return {
          speaker: 'Thầy Phúc (Phó Hiệu trưởng chuyên môn)',
          lines: [
            `Chào em ${playerName}! Học sinh khối 9 năm nay rất có ý thức tự giác.`,
            'Nhà trường đã mở cửa cả Thư viện ở dãy Đông lẫn các lớp ôn tập ở dãy Bắc để hỗ trợ tối đa cho kỳ thi tuyển sinh lớp 10 sắp tới!'
          ]
        };

      case 'npc_bao_92':
        return {
          speaker: 'Bảo (Lớp phó học tập Lớp 9/2)',
          lines: [
            `Chào ${playerName} lớp 9/1! Đợt thi thử Toán toàn khối sắp tới Lớp 9/2 tụi tớ quyết tâm đua điểm trung bình với Lớp 9/1 của cậu đó nha!`
          ]
        };

      case 'npc_ngoc_92':
        return {
          speaker: 'Ngọc (Đội văn nghệ Lớp 9/2)',
          lines: [
            'Tụi mình đang tập hát bài "Bụi Phấn" để biểu diễn dưới mái vòm sân khấu lớn ngoài sân trường vào lễ chào cờ tuần tới đó!'
          ]
        };

      case 'class92_board':
        return {
          speaker: 'Bảng Đen Lớp 9/2',
          lines: [
            'Trên bảng Lớp 9/2 ghi bài Ngữ Văn 9: "Phân tích vẻ đẹp hình tượng người lính trong Bài thơ về tiểu đội xe không kính — Phạm Tiến Duật."'
          ]
        };

      case 'office_cabinet':
        return {
          speaker: 'Tủ Hồ Sơ Tuyển Sinh Lớp 10',
          lines: [
            'Các tập hồ sơ đăng ký nguyện vọng 1 & nguyện vọng 2 (THPT Phan Châu Trinh, THPT Trần Phú, THPT Hoàng Hoa Thám...) được xếp ngay ngắn theo từng lớp khối 9.'
          ]
        };

      case 'school_noticeboard':
        return {
          speaker: 'Bảng Tin Liên Đội THCS Nguyễn Huệ',
          lines: [
            'Thông báo năm học mới: "Khối 9 tập trung ôn luyện chuẩn bị cho kỳ thi tuyển sinh vào lớp 10 THPT công lập TP. Đà Nẵng (THPT Phan Châu Trinh, THPT Trần Phú...)."',
            'Góc bảng tin: "Thư viện nhà trường mở cửa giờ ra chơi để học sinh mượn sách tham khảo."'
          ]
        };

      // ===== BÊN TRONG LỚP 9/1 =====
      case 'class_recess':
        return { speaker: 'Bạn cùng lớp', lines: ['Giờ ra chơi tụi mình hay mang dây xuống gốc phượng. Cậu ra sân thì đếm nhịp giúp với nhé!'] };
      case 'npc_coha':
        if (state.flags.attended_first_class) {
          return { speaker: 'Cô Hà', lines: ['Cô đã điểm danh rồi nhé. Giờ ra chơi em có thể ghé thư viện bên dãy nhà mái xanh.'] };
        }
        return {
          speaker: 'Cô Hà (Giáo viên Chủ nhiệm Lớp 9/1)',
          lines: [
            `Vào lớp đúng giờ lắm ${playerName}! Năm nay là năm cuối cấp 2 ở mái trường Nguyễn Huệ rồi.`,
            'Mục tiêu của lớp 9/1 chúng ta là thi đỗ vào THPT Phan Châu Trinh hoặc THPT Trần Phú. Em nhớ cân bằng giữa việc học trên lớp, tự học ở nhà và giữ gìn sức khỏe nhé!'
          ],
          effect: {
            setFlag: 'attended_first_class',
            addHocLuc: 3,
            toast: 'Đã điểm danh buổi học đầu tiên tại Lớp 9/1 (+3 Học lực)!'
          }
        };

      case 'npc_khanh':
        return {
          speaker: 'Khánh (Lớp trưởng 9/1)',
          lines: [
            `Chào ${playerName}! Chỗ ngồi của cậu ở dãy bàn bên phải kìa. Nếu rảnh giờ ra chơi thì qua Phòng Thư Viện bên cạnh mượn thêm sách đề thi Toán nhé!`
          ]
        };

      case 'class_blackboard':
        return {
          speaker: 'Bảng Đen Lớp 9/1',
          lines: [
            'Trên bảng ghi nét phấn trắng rõ ràng: "LỚP 9/1 — TRƯỜNG THCS NGUYỄN HUỆ • Chuyên đề Toán: Hệ thức lượng trong tam giác vuông & Căn bậc hai."'
          ]
        };

      case 'class_seat':
        return {
          speaker: 'Bàn Học Của Bạn (Lớp 9/1)',
          lines: [
            'Chỗ ngồi quen thuộc nhìn ra cửa sổ sân trường Nguyễn Huệ rợp bóng cây phượng.'
          ]
        };

      // ===== BÊN TRONG THƯ VIỆN & NHIỆM VỤ PHỤ "LỜI ĐỒN CÔ THỦ THƯ" =====
      case 'npc_librarian':
        return {
          speaker: 'Cô Thảo (Phụ trách Thư Viện)',
          lines: [
            `Chào ${playerName}! Em qua tìm sách ôn thi lớp 10 hay đọc sách tham khảo?`,
            'Mấy đứa học sinh cứ hay thêu dệt chuyện ma "Cô Thủ Thư" trên mạng để hù nhau mỗi dịp cắm trại, chứ thật ra góc cuối thư viện chỉ là nơi cất giữ sổ lưu niệm của các cựu giáo viên và học sinh trường Nguyễn Huệ thôi!'
          ]
        };

      case 'library_exam_books':
        return {
          speaker: 'Tủ Sách Ôn Thi Lớp 10',
          lines: [
            'Tuyển tập đề thi tuyển sinh lớp 10 TP. Đà Nẵng các năm trước (Toán, Ngữ Văn, Tiếng Anh).',
            'Bạn đọc lướt qua một phương pháp giải nhanh bất đẳng thức rất hay!'
          ],
          effect: {
            setFlag: 'read_library_exam_book',
            addHocLuc: 2,
            toast: 'Đọc sách tham khảo tại Thư Viện (+2 Học lực)!'
          }
        };

      case 'library_mystery_note':
        if (state.flags.solved_librarian_note) {
          return {
            speaker: 'Kệ Sổ Lưu Niệm Cũ',
            lines: [
              'Quyển sổ lưu niệm của cô thủ thư cũ trường Nguyễn Huệ — hóa ra đằng sau lời đồn rùng rợn truyền miệng của học sinh lại là một kỷ niệm rất ấm áp về nghề giáo.'
            ]
          };
        }
        return {
          speaker: 'Kệ Sổ Lưu Niệm Cũ Trong Góc Thư Viện',
          lines: [
            'Tim bạn đập thình thịch khi mở cuốn sổ bìa da cũ kỹ nằm sâu trong góc kệ sách...',
            'Bên trong không hề có chuyện rùng rợn như lời đồn trên mạng, mà là dòng chữ nắn nót của một cô thủ thư đã về hưu kèm tấm thẻ thư viện mẫu:',
            '"Gửi học sinh nào đủ dũng cảm tìm tới góc kệ này: Đừng sợ những lời đồn thổi! Tri thức và lòng can đảm mới là thứ giúp các em vượt qua mọi kỳ thi lớn trong đời."',
            'Bạn nhận được thêm điểm Tinh thần và Học lực khi khám phá ra sự thật phía sau truyền thuyết Cô Thủ Thư!'
          ],
          effect: {
            setFlag: 'solved_librarian_note',
            addHocLuc: 3,
            addTinhThan: 10,
            toast: 'Hoàn thành nhiệm vụ phụ: Bí ẩn Thư viện Nguyễn Huệ (+3 Học lực, +10 Tinh thần)!'
          }
        };

      // ===== CÁC BIỂN BÁO TRÊN PHỐ =====
      case 'alley_house_plate':
        return {
          speaker: 'Cổng Nhà (16.074739, 108.217947)',
          lines: [
            'Tọa độ thực tế: 16.074739°N, 108.217947°E — Kiệt đường Nguyễn Thị Minh Khai, phường Hải Châu, TP. Đà Nẵng.'
          ]
        };

      case 'alley_board':
        return {
          speaker: 'Bảng Tin Tổ Dân Phố',
          lines: [
            'Thông báo: "Chào năm học mới — Đề nghị bà con giữ vệ sinh kiệt hẻm, nhắc nhở các cháu học sinh đi bộ qua Ngã tư Quang Trung – Nguyễn Thị Minh Khai đúng vạch sang đường."'
          ]
        };

      case 'sign_intersection':
        return {
          speaker: 'Ngã Tư Quang Trung – Nguyễn Thị Minh Khai',
          lines: [
            '← Rẽ phải (Hướng Tây đường Quang Trung): Trường THCS Nguyễn Huệ (134 Quang Trung) & Tiệm Photo 132 Quang Trung.',
            '→ Rẽ trái (Hướng Đông đường Quang Trung): Đường Bạch Đằng & Bờ Sông Hàn.',
            '↑ Hướng Bắc NTMK: Xôi Gà Bà Hoa (37A), Bún Đậu Cô Nhỏ (74A), Cửa Ngõ Café (102), XIU Café (128) & Kiệt nhà bạn.'
          ]
        };

      case 'sign_to_songhan':
        return {
          speaker: 'Hướng Đông Quang Trung → Bờ Sông Hàn',
          lines: [
            '→ Đi thẳng đường Quang Trung về phía Đông sẽ ra đường Bạch Đằng, Bờ Sông Hàn, Cầu Sông Hàn và Cầu Rồng (mở rộng ở Mốc 4).'
          ]
        };

      case 'sign_to_tranphu':
        return {
          speaker: 'Hướng Bắc Nguyễn Thị Minh Khai → Lê Thánh Tôn',
          lines: [
            '↑ Đi tiếp lên phía Bắc đường Nguyễn Thị Minh Khai sẽ cắt đường Lê Thánh Tôn — nơi có Trường THPT Trần Phú.'
          ]
        };

      default:
        return { speaker: 'Ghi chú', lines: ['Một góc phố nhộn nhịp của quận Hải Châu, Đà Nẵng.'] };
    }
  }
};
