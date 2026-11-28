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
          speaker: 'Cổng Trường THCS Nguyễn Huệ',
          lines: [
            'TRƯỜNG TRUNG HỌC CƠ SỞ NGUYỄN HUỆ — Địa chỉ: 134 Quang Trung, phường Thạch Thang, quận Hải Châu, TP. Đà Nẵng.',
            'Phía trong cổng là sân trường rợp bóng phượng vĩ, Tượng đài Quang Trung, dãy phòng học Lớp 9/1 và Thư Viện.'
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
      case 'npc_coha':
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
