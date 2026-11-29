// batch-2.js — Vở bài tập Toán 4 (Tập 1 - Kết nối tri thức với cuộc sống)
// Nội dung: Bài 9 (trang 33 - 35) đến Bài 17 (trang 57 - 59)

window.BATCH_2_DATA = [
  {
    id: "bai-9",
    week: "Tuần 5",
    title: "Bài 9. Luyện tập chung",
    pages: "33 - 35",
    sections: [
      {
        title: "Tiết 1",
        page: "33 - 34",
        questions: [
          {
            id: "b9-t1-c1",
            number: "Câu 1",
            page: 33,
            type: "matching",
            prompt: "Nối mỗi góc với số đo của góc đó.",
            svg: `<svg viewBox="0 0 420 115" class="w-full max-w-lg mx-auto">
              <line x1="35" y1="82" x2="115" y2="82" stroke="#1e293b" stroke-width="2.5"/>
              <line x1="35" y1="82" x2="35" y2="22" stroke="#1e293b" stroke-width="2.5"/>
              <path d="M 35 68 L 49 68 L 49 82" fill="none" stroke="#0284c7" stroke-width="2"/>
              <text x="65" y="102" font-size="12" fill="#334155">Góc 1</text>

              <line x1="145" y1="82" x2="225" y2="82" stroke="#1e293b" stroke-width="2.5"/>
              <line x1="145" y1="82" x2="185" y2="13" stroke="#1e293b" stroke-width="2.5"/>
              <path d="M 167 82 A 22 22 0 0 0 156 63" fill="none" stroke="#0284c7" stroke-width="2"/>
              <text x="172" y="102" font-size="12" fill="#334155">Góc 2</text>

              <line x1="255" y1="82" x2="335" y2="82" stroke="#1e293b" stroke-width="2.5"/>
              <line x1="255" y1="82" x2="215" y2="13" stroke="#1e293b" stroke-width="2.5"/>
              <path d="M 277 82 A 22 22 0 0 0 244 63" fill="none" stroke="#0284c7" stroke-width="2"/>
              <text x="275" y="102" font-size="12" fill="#334155">Góc 3</text>

              <line x1="350" y1="82" x2="410" y2="82" stroke="#1e293b" stroke-width="2.5"/>
              <line x1="350" y1="82" x2="290" y2="82" stroke="#0284c7" stroke-width="2.5"/>
              <circle cx="350" cy="82" r="3.5" fill="#0f172a"/>
              <text x="332" y="102" font-size="12" fill="#334155">Góc 4</text>
            </svg>`,
            pairs: [
              { left: "Góc 1 (vuông)", right: "90°" },
              { left: "Góc 2 (nhọn)", right: "60°" },
              { left: "Góc 3 (tù)", right: "120°" },
              { left: "Góc 4 (bẹt)", right: "180°" }
            ],
            answer: "Góc 1 - 90°; Góc 2 - 60°; Góc 3 - 120°; Góc 4 - 180°",
            solution: [
              "Bước 1: Đặt tâm thước đo góc trùng với đỉnh của góc, một cạnh trùng với vạch 0°.",
              "Bước 2: Đọc số đo trên thước ứng với cạnh còn lại và nối với số đo thích hợp: 90°, 60°, 120°, 180°."
            ]
          },
          {
            id: "b9-t1-c2",
            number: "Câu 2",
            page: 33,
            type: "fill",
            prompt: "Đo rồi viết số đo góc thích hợp vào chỗ chấm.",
            svg: `<svg viewBox="0 0 280 140" class="w-full max-w-sm mx-auto">
              <polygon points="55,112 225,112 140,22" fill="none" stroke="#1e293b" stroke-width="2.2"/>
              <line x1="140" y1="22" x2="140" y2="112" stroke="#475569" stroke-width="1.6" stroke-dasharray="4 3"/>
              <circle cx="140" cy="112" r="3.5" fill="#0284c7"/>
              <text x="42" y="126" font-size="13" font-weight="bold" fill="#0f172a">A</text>
              <text x="228" y="126" font-size="13" font-weight="bold" fill="#0f172a">B</text>
              <text x="135" y="16" font-size="13" font-weight="bold" fill="#0f172a">C</text>
              <text x="145" y="126" font-size="13" font-weight="bold" fill="#0f172a">D</text>
              <text x="125" y="102" font-size="12" font-weight="bold" fill="#0284c7">O</text>
            </svg>`,
            blanks: [
              { label: "Góc đỉnh O; cạnh OC, OD bằng", answer: "90°", suffix: "°" },
              { label: "Góc đỉnh A; cạnh AC, AD bằng", answer: "45°", suffix: "°" },
              { label: "Góc đỉnh B; cạnh BC, BD bằng", answer: "45°", suffix: "°" }
            ],
            answer: "90°; 45°; 45°",
            solution: [
              "Bước 1: Dùng thước đo góc đo lần lượt các góc đỉnh O, đỉnh A, đỉnh B.",
              "Bước 2: Ghi số đo: góc đỉnh O bằng 90°; góc đỉnh A bằng 45°; góc đỉnh B bằng 45°."
            ]
          },
          {
            id: "b9-t1-c3",
            number: "Câu 3",
            page: 33,
            type: "mcq",
            prompt: "Khoanh vào chữ đặt trước câu trả lời đúng. Mai dùng ê ke vẽ góc đỉnh O; cạnh OM, ON có số đo 90°, góc đỉnh O; cạnh ON, OP có số đo 30° và góc đỉnh O; cạnh OP, OQ có số đo 60°. Hỏi góc đỉnh O; cạnh OM, OQ là góc gì?",
            options: ["A. Góc nhọn", "B. Góc vuông", "C. Góc bẹt"],
            answer: "B. Góc vuông",
            solution: [
              "Bước 1: Góc đỉnh O, cạnh OM, ON có số đo 90°.",
              "Bước 2: Góc ON, OP bằng 30° và góc OP, OQ bằng 60° nên góc ON, OQ bằng 30° + 60° = 90°.",
              "Bước 3: Góc đỉnh O, cạnh OM, OQ có số đo 90° là góc vuông."
            ]
          },
          {
            id: "b9-t1-c4",
            number: "Câu 4",
            page: 34,
            type: "fill",
            prompt: "Viết tiếp vào chỗ chấm cho thích hợp. Mi cắt giấy màu các chữ cái tiếng Anh sau: A E F H | I L M N | T W Z.",
            blanks: [
              { label: "Chữ ... và ... có đúng hai góc nhọn", answer: "A, N" },
              { label: "Chữ ... và ... có nhiều góc vuông nhất", answer: "E, H" },
              { label: "Chữ ... có nhiều góc tù nhất", answer: "N" }
            ],
            answer: "A, N; E, H; N",
            solution: [
              "Bước 1: Kiểm tra các góc tạo bởi các đoạn thẳng ở từng chữ cái.",
              "Bước 2: Chữ A và N có đúng hai góc nhọn; chữ E và H có nhiều góc vuông nhất; chữ N có nhiều góc tù nhất."
            ]
          }
        ]
      },
      {
        title: "Tiết 2",
        page: "34 - 35",
        questions: [
          {
            id: "b9-t2-c1",
            number: "Câu 1",
            page: 34,
            type: "fill",
            prompt: "Nối ba điểm sau để được hai đoạn thẳng tạo thành một góc nhọn.",
            svg: `<svg viewBox="0 0 260 120" class="w-full max-w-xs mx-auto">
              <line x1="140" y1="30" x2="60" y2="90" stroke="#0284c7" stroke-width="2" stroke-dasharray="4 3"/>
              <line x1="140" y1="30" x2="210" y2="90" stroke="#0284c7" stroke-width="2" stroke-dasharray="4 3"/>
              <circle cx="60" cy="90" r="4" fill="#0f172a"/><text x="48" y="108" font-size="13" font-weight="bold">L</text>
              <circle cx="140" cy="30" r="4" fill="#0f172a"/><text x="135" y="20" font-size="13" font-weight="bold">A</text>
              <circle cx="210" cy="90" r="4" fill="#0f172a"/><text x="215" y="108" font-size="13" font-weight="bold">G</text>
            </svg>`,
            blanks: [
              { label: "Góc nhọn tạo thành là góc đỉnh ...; cạnh ..., ...", answer: "A; AL, AG" }
            ],
            answer: "Góc đỉnh A; cạnh AL, AG",
            solution: [
              "Bước 1: Nối điểm A với điểm L và điểm G ta được hai đoạn thẳng AL và AG.",
              "Bước 2: Góc đỉnh A, cạnh AL, AG bé hơn góc vuông nên là góc nhọn."
            ]
          },
          {
            id: "b9-t2-c2",
            number: "Câu 2",
            page: 35,
            type: "mcq",
            prompt: "Khoanh vào chữ đặt trước câu trả lời đúng. Hoàng Hậu hẹn Thỏ Trắng đến dự tiệc trà. Biết tiệc trà bắt đầu lúc kim giờ và kim phút tạo thành một góc bẹt. Hỏi trong các đồng hồ dưới đây, đồng hồ nào chỉ lúc tiệc trà bắt đầu?",
            options: ["A", "B", "C", "D"],
            answer: "D",
            solution: [
              "Bước 1: Góc bẹt có số đo 180°, hai kim nằm trên cùng một đường thẳng đi qua tâm đồng hồ.",
              "Bước 2: Đồng hồ D chỉ 6 giờ, kim phút chỉ số 12 và kim giờ chỉ số 6 tạo thành góc bẹt."
            ]
          },
          {
            id: "b9-t2-c3",
            number: "Câu 3",
            page: 35,
            type: "fill",
            prompt: "Viết số đo góc thích hợp vào chỗ chấm. Để đo chiều cao một cái cây, người ta xác định 3 điểm O, A và B như trong hình vẽ dưới đây.",
            svg: `<svg viewBox="0 0 320 150" class="w-full max-w-sm mx-auto">
              <line x1="20" y1="125" x2="300" y2="125" stroke="#1e293b" stroke-width="2.5"/>
              <text x="242" y="142" font-size="12" fill="#334155">Mặt đất</text>
              <line x1="210" y1="125" x2="210" y2="25" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>
              <line x1="120" y1="125" x2="210" y2="25" stroke="#1e293b" stroke-width="2"/>
              <text x="114" y="140" font-size="13" font-weight="bold">B</text>
              <text x="206" y="140" font-size="13" font-weight="bold">A</text>
              <text x="215" y="22" font-size="13" font-weight="bold">O</text>
            </svg>`,
            blanks: [
              { label: "Góc đỉnh B; cạnh BA, BO bằng", answer: "60°", suffix: "°" },
              { label: "Góc đỉnh A; cạnh AB, AO bằng", answer: "90°", suffix: "°" }
            ],
            answer: "60°; 90°",
            solution: [
              "Bước 1: Đo góc đỉnh B, cạnh BA, BO được 60°.",
              "Bước 2: Góc đỉnh A, cạnh AB, AO vuông góc với mặt đất nên bằng 90°."
            ]
          },
          {
            id: "b9-t2-c4",
            number: "Câu 4",
            page: 35,
            type: "fill",
            prompt: "Viết số thích hợp vào chỗ chấm. Trong hình ngôi sao ghép từ các hình tứ giác, hãy đếm số góc nhọn, góc vuông và góc tù.",
            svg: `<svg viewBox="0 0 200 180" class="w-full max-w-xs mx-auto">
              <polygon points="100,15 175,52 175,128 100,165 25,128 25,52" fill="none" stroke="#1e293b" stroke-width="2"/>
              <polygon points="100,50 135,72 135,108 100,130 65,108 65,72" fill="none" stroke="#1e293b" stroke-width="2"/>
            </svg>`,
            blanks: [
              { label: "Số góc nhọn", answer: "12" },
              { label: "Số góc vuông", answer: "0" },
              { label: "Số góc tù", answer: "12" }
            ],
            answer: "12 góc nhọn, 0 góc vuông, 12 góc tù",
            solution: [
              "Bước 1: Quan sát từng cánh tứ giác quanh ngôi sao.",
              "Bước 2: Đếm được 12 góc nhọn, 0 góc vuông và 12 góc tù."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "bai-10",
    week: "Tuần 5 - 6",
    title: "Bài 10. Số có sáu chữ số. Số 1 000 000",
    pages: "36 - 38",
    sections: [
      {
        title: "Tiết 1",
        page: "36 - 37",
        questions: [
          {
            id: "b10-t1-c1",
            number: "Câu 1",
            page: 36,
            type: "table",
            prompt: "Hoàn thành bảng sau.",
            headers: ["Hàng trăm nghìn", "Hàng chục nghìn", "Hàng nghìn", "Hàng trăm", "Hàng chục", "Hàng đơn vị", "Viết số"],
            rows: [
              ["1", "4", "0", "4", "2", "1", ""],
              ["", "", "", "", "", "", "370 280"],
              ["5", "0", "0", "0", "3", "0", ""],
              ["", "", "", "", "", "", "700 046"]
            ],
            answer: "140 421; 3 - 7 - 0 - 2 - 8 - 0; 500 030; 7 - 0 - 0 - 0 - 4 - 6",
            solution: [
              "Bước 1: Ghép các chữ số từ hàng trăm nghìn đến hàng đơn vị để viết số.",
              "Bước 2: Tách từng chữ số của số đã cho vào đúng cột hàng tương ứng."
            ]
          },
          {
            id: "b10-t1-c2",
            number: "Câu 2",
            page: 36,
            type: "fill",
            prompt: "Viết số tiền ở mỗi hình vào chỗ chấm.",
            blanks: [
              { label: "a) Số tiền", answer: "700 000", suffix: "đồng" },
              { label: "b) Số tiền", answer: "200 000", suffix: "đồng" },
              { label: "c) Số tiền", answer: "110 100", suffix: "đồng" }
            ],
            answer: "700 000 đồng; 200 000 đồng; 110 100 đồng",
            solution: [
              "Bước 1: Đọc mệnh giá các tờ tiền ở từng hình.",
              "Bước 2: Cộng giá trị các tờ tiền để tìm tổng số tiền."
            ]
          },
          {
            id: "b10-t1-c3",
            number: "Câu 3",
            page: 36,
            type: "fill",
            prompt: "Viết số thích hợp vào chỗ chấm.",
            blanks: [
              { label: "a) 384 200 = 300 000 + ... + 4 000 + 200", answer: "80 000" },
              { label: "b) 180 455 = ... + 80 000 + 400 + ... + ...", answer: "100 000; 50; 5" },
              { label: "c) 470 080 = 400 000 + ... + ...", answer: "70 000; 80" }
            ],
            answer: "80 000; 100 000, 50, 5; 70 000, 80",
            solution: [
              "Bước 1: Xác định giá trị của từng chữ số theo hàng.",
              "Bước 2: Điền số còn thiếu vào chỗ chấm."
            ]
          },
          {
            id: "b10-t1-c4",
            number: "Câu 4",
            page: 37,
            type: "matching",
            prompt: "Nối các bóng nói với thẻ giá thích hợp.",
            pairs: [
              { left: "Ba trăm nghìn đồng.", right: "300 000 đồng" },
              { left: "Một trăm chín mươi chín nghìn đồng.", right: "199 000 đồng" },
              { left: "Hai trăm bảy mươi lăm nghìn đồng.", right: "275 000 đồng" }
            ],
            answer: "Ba trăm nghìn đồng - 300 000 đồng; Một trăm chín mươi chín nghìn đồng - 199 000 đồng; Hai trăm bảy mươi lăm nghìn đồng - 275 000 đồng",
            solution: [
              "Bước 1: Đọc cách viết chữ của từng bóng nói.",
              "Bước 2: Nối với thẻ giá ghi số tương ứng."
            ]
          },
          {
            id: "b10-t1-c5",
            number: "Câu 5",
            page: 37,
            type: "fill",
            prompt: "Viết số thích hợp vào chỗ chấm. An viết 1 số có hai chữ số và 1 số có bốn chữ số cạnh nhau thì được 1 số có sáu chữ số là: 140 293. Vậy An đã viết số ... và ...",
            blanks: [
              { label: "Hai số An đã viết", answer: "14 và 0293" }
            ],
            answer: "14 và 0293 (hoặc 14 và 293)",
            solution: [
              "Bước 1: Tách 140 293 thành phần hai chữ số đầu là 14 và phần bốn chữ số sau là 0293.",
              "Bước 2: Khi viết cạnh nhau ta được số 140 293."
            ]
          }
        ]
      },
      {
        title: "Tiết 2",
        page: "37 - 38",
        questions: [
          {
            id: "b10-t2-c1",
            number: "Câu 1",
            page: 37,
            type: "fill",
            prompt: "Số ? a) Tia số: 99 999, ..., ..., 100 002, ..., ..., 100 005, ...; b) Tia số: 300 000, 350 000, ..., 450 000, 500 000, ..., 600 000, ...",
            blanks: [
              { label: "a) Các số còn thiếu trên tia số", answer: "100 000, 100 001, 100 003, 100 004, 100 006" },
              { label: "b) Các số còn thiếu trên tia số", answer: "400 000, 550 000, 650 000" }
            ],
            answer: "a) 100 000, 100 001, 100 003, 100 004, 100 006; b) 400 000, 550 000, 650 000",
            solution: [
              "Bước 1: Ở câu a, mỗi vạch tiếp theo tăng thêm 1 đơn vị.",
              "Bước 2: Ở câu b, mỗi vạch tiếp theo tăng thêm 50 000 đơn vị."
            ]
          },
          {
            id: "b10-t2-c2",
            number: "Câu 2",
            page: 37,
            type: "fill",
            prompt: "Số ? Viết số thích hợp với cách đọc.",
            blanks: [
              { label: "Chín trăm hai mươi ba nghìn bảy trăm", answer: "923 700" },
              { label: "Bảy trăm nghìn ba trăm hai mươi tư", answer: "700 324" },
              { label: "Một triệu", answer: "1 000 000" }
            ],
            answer: "923 700; 700 324; 1 000 000",
            solution: [
              "Bước 1: Xác định số nghìn và số đơn vị theo cách đọc.",
              "Bước 2: Viết số có sáu chữ số hoặc số 1 000 000."
            ]
          },
          {
            id: "b10-t2-c3",
            number: "Câu 3",
            page: 38,
            type: "fill",
            prompt: "Viết (theo mẫu: 738 930 = 700 000 + 30 000 + 8 000 + 900 + 30).",
            blanks: [
              { label: "a) 394 001 =", answer: "300 000 + 90 000 + 4 000 + 1" },
              { label: "b) 500 600 =", answer: "500 000 + 600" },
              { label: "c) 341 504 =", answer: "300 000 + 40 000 + 1 000 + 500 + 4" },
              { label: "d) 123 456 =", answer: "100 000 + 20 000 + 3 000 + 400 + 50 + 6" }
            ],
            answer: "300 000 + 90 000 + 4 000 + 1; 500 000 + 600; 300 000 + 40 000 + 1 000 + 500 + 4; 100 000 + 20 000 + 3 000 + 400 + 50 + 6",
            solution: [
              "Bước 1: Tách từng chữ số theo giá trị hàng của nó.",
              "Bước 2: Viết thành tổng (bỏ qua các hàng có giá trị 0)."
            ]
          },
          {
            id: "b10-t2-c4",
            number: "Câu 4",
            page: 38,
            type: "fill",
            prompt: "Viết số thích hợp ứng với mỗi cách đọc lên các tấm bìa.",
            blanks: [
              { label: "Hai trăm nghìn", answer: "200 000" },
              { label: "Một triệu", answer: "1 000 000" },
              { label: "Ba trăm hai mươi nghìn", answer: "320 000" },
              { label: "Một trăm mười bảy nghìn hai trăm mười một", answer: "117 211" }
            ],
            answer: "200 000; 1 000 000; 320 000; 117 211",
            solution: [
              "Bước 1: Đọc từng cụm từ chỉ lớp và hàng.",
              "Bước 2: Viết số tương ứng."
            ]
          },
          {
            id: "b10-t2-c5",
            number: "Câu 5",
            page: 38,
            type: "fill",
            prompt: "Viết tiếp vào chỗ chấm cho thích hợp. Dùng các tấm thẻ 36, 03, 45 có thể ghép được số có sáu chữ số.",
            blanks: [
              { label: "Các số có sáu chữ số có thể ghép được là", answer: "360 345, 364 503, 453 603, 450 336" }
            ],
            answer: "360 345, 364 503, 453 603, 450 336",
            solution: [
              "Bước 1: Ghép các tấm thẻ để tạo số có 6 chữ số (không để 0 ở đầu).",
              "Bước 2: Liệt kê các số ghép được."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "bai-11",
    week: "Tuần 6",
    title: "Bài 11. Hàng và lớp",
    pages: "39 - 42",
    sections: [
      {
        title: "Tiết 1",
        page: "39 - 40",
        questions: [
          {
            id: "b11-t1-c1",
            number: "Câu 1",
            page: 39,
            type: "table",
            prompt: "Số ? Hoàn thành bảng hàng và lớp.",
            headers: ["Viết số", "Trăm nghìn", "Chục nghìn", "Nghìn", "Trăm", "Chục", "Đơn vị"],
            rows: [
              ["373 181", "", "", "", "", "", ""],
              ["", "6", "8", "3", "7", "8", "0"],
              ["", "2", "7", "0", "0", "5", "5"],
              ["95 841", "", "", "", "", "", ""]
            ],
            answer: "3-7-3-1-8-1; 683 780; 270 055; 0-9-5-8-4-1",
            solution: [
              "Bước 1: Điền từng chữ số của số đã cho vào đúng cột hàng.",
              "Bước 2: Ghép các chữ số ở các cột hàng để viết số."
            ]
          },
          {
            id: "b11-t1-c2",
            number: "Câu 2",
            page: 39,
            type: "mcq",
            prompt: "Khoanh vào chữ đặt trước câu trả lời đúng. Trong các số 28 351, 476 383, 3 000, 333, số nào có chữ số 3 thuộc hàng nghìn?",
            options: ["A. 28 351", "B. 476 383", "C. 3 000", "D. 333"],
            answer: "C. 3 000",
            solution: [
              "Bước 1: Xác định hàng của chữ số 3 trong từng số.",
              "Bước 2: Ở số 3 000, chữ số 3 thuộc hàng nghìn."
            ]
          },
          {
            id: "b11-t1-c3",
            number: "Câu 3",
            page: 39,
            type: "fill",
            prompt: "Viết giá trị của chữ số được gạch chân trong mỗi số ở bảng sau (theo mẫu: 73 491 -> 90; các số: 376 155, 90 944, 884 325, 461 353).",
            blanks: [
              { label: "376 155 (chữ số 7)", answer: "70 000" },
              { label: "90 944 (chữ số 9 đầu)", answer: "90 000" },
              { label: "884 325 (chữ số 8 đầu)", answer: "800 000" },
              { label: "461 353 (chữ số 3 cuối)", answer: "3" }
            ],
            answer: "70 000; 90 000; 800 000; 3",
            solution: [
              "Bước 1: Xác định vị trí hàng của chữ số gạch chân.",
              "Bước 2: Viết giá trị tương ứng của chữ số đó."
            ]
          },
          {
            id: "b11-t1-c4",
            number: "Câu 4",
            page: 39,
            type: "fill",
            prompt: "Viết số thích hợp vào chỗ chấm.",
            blanks: [
              { label: "a) 736 831 = 700 000 + ... + 6 000 + ... + 30 + 1", answer: "30 000; 800" },
              { label: "b) 41 364 = ... + ... + 300 + 60 + ...", answer: "40 000; 1 000; 4" },
              { label: "c) 376 353 = ... + ... + 300 + ... + ...", answer: "300 000; 70 000; 50; 3" }
            ],
            answer: "a) 30 000, 800; b) 40 000, 1 000, 4; c) 300 000, 70 000, 50, 3",
            solution: [
              "Bước 1: Phân tích từng số theo giá trị các chữ số ở từng hàng.",
              "Bước 2: Điền số thích hợp vào chỗ chấm."
            ]
          },
          {
            id: "b11-t1-c5",
            number: "Câu 5",
            page: 40,
            type: "fill",
            prompt: "Viết số thích hợp vào chỗ chấm. Dùng các tấm thẻ 16, 45, 23 ghép được một số có sáu chữ số sao cho lớp nghìn không chứa chữ số 4 và lớp đơn vị không chứa chữ số 3.",
            blanks: [
              { label: "Số đó là", answer: "162 345" }
            ],
            answer: "162 345",
            solution: [
              "Bước 1: Lớp nghìn gồm 3 chữ số đầu không có chữ số 4; lớp đơn vị gồm 3 chữ số cuối không có chữ số 3.",
              "Bước 2: Ghép được số 162 345 thoả mãn điều kiện."
            ]
          }
        ]
      },
      {
        title: "Tiết 2",
        page: "40 - 41",
        questions: [
          {
            id: "b11-t2-c1",
            number: "Câu 1",
            page: 40,
            type: "fill",
            prompt: "Số ? a) 1 000 000, ..., ..., 4 000 000, 5 000 000; b) 100 000 000, ..., 300 000 000, 400 000 000.",
            blanks: [
              { label: "a) Các số còn thiếu", answer: "2 000 000, 3 000 000" },
              { label: "b) Số còn thiếu", answer: "200 000 000" }
            ],
            answer: "a) 2 000 000, 3 000 000; b) 200 000 000",
            solution: [
              "Bước 1: Câu a đếm thêm 1 000 000.",
              "Bước 2: Câu b đếm thêm 100 000 000."
            ]
          },
          {
            id: "b11-t2-c2",
            number: "Câu 2",
            page: 40,
            type: "fill",
            prompt: "Số ? Viết số thích hợp với cách đọc.",
            blanks: [
              { label: "Ba mươi hai triệu", answer: "32 000 000" },
              { label: "Bảy trăm mười sáu triệu", answer: "716 000 000" },
              { label: "Chín triệu", answer: "9 000 000" },
              { label: "Tám trăm linh tư triệu", answer: "804 000 000" }
            ],
            answer: "32 000 000; 716 000 000; 9 000 000; 804 000 000",
            solution: [
              "Bước 1: Viết phần số thuộc lớp triệu.",
              "Bước 2: Viết tiếp sáu chữ số 0 cho lớp nghìn và lớp đơn vị."
            ]
          },
          {
            id: "b11-t2-c3",
            number: "Câu 3",
            page: 41,
            type: "fill",
            prompt: "Viết số thích hợp vào chỗ trống (theo mẫu bàn tính cột: 300 000 000).",
            blanks: [
              { label: "Hình 2 (3 hạt ở hàng chục triệu)", answer: "30 000 000" },
              { label: "Hình 3 (3 hạt ở hàng trăm triệu, 2 hạt ở hàng triệu)", answer: "302 000 000" },
              { label: "Hình 4 (3 hạt ở hàng trăm triệu, 1 hạt ở hàng chục triệu, 4 hạt ở hàng triệu)", answer: "314 000 000" }
            ],
            answer: "30 000 000; 302 000 000; 314 000 000",
            solution: [
              "Bước 1: Đếm số hạt trên từng cột hàng.",
              "Bước 2: Ghép thành số có chín chữ số tương ứng."
            ]
          },
          {
            id: "b11-t2-c4",
            number: "Câu 4",
            page: 41,
            type: "mcq",
            prompt: "Khoanh vào chữ đặt trước câu trả lời đúng. Trong các số 235 038, 400 000 000, 2 000 000, 2 222, số nào có chữ số 2 thuộc lớp triệu?",
            options: ["A. 235 038", "B. 400 000 000", "C. 2 000 000", "D. 2 222"],
            answer: "C. 2 000 000",
            solution: [
              "Bước 1: Số 2 000 000 có chữ số 2 ở hàng triệu.",
              "Bước 2: Hàng triệu thuộc lớp triệu."
            ]
          }
        ]
      },
      {
        title: "Tiết 3",
        page: "41 - 42",
        questions: [
          {
            id: "b11-t3-c1",
            number: "Câu 1",
            page: 41,
            type: "fill",
            prompt: "Viết giá trị của chữ số được gạch chân trong mỗi số ở bảng sau: 473 183, 837 848, 7 000 000, 42 073.",
            blanks: [
              { label: "473 183", answer: "70 000" },
              { label: "837 848", answer: "800 000" },
              { label: "7 000 000", answer: "7 000 000" },
              { label: "42 073", answer: "70" }
            ],
            answer: "70 000; 800 000; 7 000 000; 70",
            solution: [
              "Bước 1: Xác định hàng của chữ số được gạch chân.",
              "Bước 2: Viết giá trị tương ứng của chữ số đó."
            ]
          },
          {
            id: "b11-t3-c2",
            number: "Câu 2",
            page: 42,
            type: "fill",
            prompt: "Viết số thích hợp vào ô trống.",
            blanks: [
              { label: "Ba trăm triệu", answer: "300 000 000" },
              { label: "Bảy trăm mười hai nghìn", answer: "712 000" },
              { label: "Một nghìn bảy trăm tám mươi ba", answer: "1 783" },
              { label: "Hai trăm mười một triệu", answer: "211 000 000" }
            ],
            answer: "300 000 000; 712 000; 1 783; 211 000 000",
            solution: [
              "Bước 1: Đọc từng cách viết số.",
              "Bước 2: Điền số chính xác vào ô trống."
            ]
          },
          {
            id: "b11-t3-c3",
            number: "Câu 3",
            page: 42,
            type: "mcq",
            prompt: "Khoanh vào chữ đặt trước câu trả lời đúng. Trong các số 333 222, 371 398, 993 377, 111 385, số nào có các chữ số thuộc lớp nghìn giống nhau và các chữ số thuộc lớp đơn vị khác nhau?",
            options: ["A. 333 222", "B. 371 398", "C. 993 377", "D. 111 385"],
            answer: "D. 111 385",
            solution: [
              "Bước 1: Kiểm tra lớp nghìn (3 chữ số giữa) và lớp đơn vị (3 chữ số cuối).",
              "Bước 2: Số 111 385 có lớp nghìn là 111 (giống nhau) và lớp đơn vị là 385 (khác nhau)."
            ]
          },
          {
            id: "b11-t3-c4",
            number: "Câu 4",
            page: 42,
            type: "fill",
            prompt: "Viết (theo mẫu: 461 523 = 400 000 + 60 000 + 1 000 + 500 + 20 + 3).",
            blanks: [
              { label: "a) 93 160 =", answer: "90 000 + 3 000 + 100 + 60" },
              { label: "b) 556 371 =", answer: "500 000 + 50 000 + 6 000 + 300 + 70 + 1" },
              { label: "c) 478 163 =", answer: "400 000 + 70 000 + 8 000 + 100 + 60 + 3" }
            ],
            answer: "90 000 + 3 000 + 100 + 60; 500 000 + 50 000 + 6 000 + 300 + 70 + 1; 400 000 + 70 000 + 8 000 + 100 + 60 + 3",
            solution: [
              "Bước 1: Phân tích từng số thành tổng giá trị các chữ số theo từng hàng.",
              "Bước 2: Viết biểu thức tổng."
            ]
          },
          {
            id: "b11-t3-c5",
            number: "Câu 5",
            page: 42,
            type: "fill",
            prompt: "Viết tiếp vào chỗ chấm cho thích hợp. Cho dãy các chữ số 8, 5, 7, 2, 5, 3, 1, 7. Xoá 2 chữ số trong dãy trên thu được số có sáu chữ số thoả mãn đồng thời: các chữ số khác nhau; chữ số 7 ở lớp đơn vị; chữ số 5 không ở hàng nghìn.",
            blanks: [
              { label: "Số đó là", answer: "852 317" }
            ],
            answer: "852 317",
            solution: [
              "Bước 1: Xoá bớt chữ số bị lặp và sắp xếp để có 6 chữ số khác nhau với chữ số 7 ở cuối.",
              "Bước 2: Số 852 317 có chữ số 5 ở hàng chục nghìn (không ở hàng nghìn) và chữ số 7 ở lớp đơn vị."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "bai-12",
    week: "Tuần 6 - 7",
    title: "Bài 12. Các số trong phạm vi lớp triệu",
    pages: "43 - 46",
    sections: [
      {
        title: "Tiết 1",
        page: "43 - 44",
        questions: [
          {
            id: "b12-t1-c1",
            number: "Câu 1",
            page: 43,
            type: "fill",
            prompt: "Viết tiếp vào chỗ chấm cho thích hợp. Nam quay vòng quay có các số: 1 000 000 000; 20 222 021; 200 000 000; 483 000 000; 14 021 993. Các sự kiện có thể xảy ra là: Nam quay vào vùng ghi số 1 000 000 000; ...",
            blanks: [
              { label: "Các sự kiện còn lại", answer: "20 222 021, 200 000 000, 483 000 000, 14 021 993" }
            ],
            answer: "20 222 021, 200 000 000, 483 000 000, 14 021 993",
            solution: [
              "Bước 1: Quan sát các vùng số trên vòng quay.",
              "Bước 2: Liệt kê đầy đủ các số còn lại có thể quay trúng."
            ]
          },
          {
            id: "b12-t1-c2",
            number: "Câu 2",
            page: 43,
            type: "fill",
            prompt: "Viết (theo mẫu: 63 710 030 = 60 000 000 + 3 000 000 + 700 000 + 10 000 + 30).",
            blanks: [
              { label: "a) 380 008 574 =", answer: "300 000 000 + 80 000 000 + 8 000 + 500 + 70 + 4" },
              { label: "b) 34 062 508 =", answer: "30 000 000 + 4 000 000 + 60 000 + 2 000 + 500 + 8" },
              { label: "c) 700 825 092 =", answer: "700 000 000 + 800 000 + 20 000 + 5 000 + 90 + 2" }
            ],
            answer: "300 000 000 + 80 000 000 + 8 000 + 500 + 70 + 4; 30 000 000 + 4 000 000 + 60 000 + 2 000 + 500 + 8; 700 000 000 + 800 000 + 20 000 + 5 000 + 90 + 2",
            solution: [
              "Bước 1: Xác định giá trị từng chữ số khác 0 của mỗi số.",
              "Bước 2: Viết dưới dạng tổng các giá trị đó."
            ]
          },
          {
            id: "b12-t1-c3",
            number: "Câu 3",
            page: 43,
            type: "fill",
            prompt: "Viết vào chỗ chấm cho thích hợp (theo mẫu: 874 716 177 -> hàng trăm nghìn, lớp nghìn). Xác định hàng và lớp của chữ số gạch chân trong: 58 319 911; 8 499 009; 516 800 153.",
            blanks: [
              { label: "58 319 911", answer: "hàng trăm, lớp đơn vị" },
              { label: "8 499 009", answer: "hàng trăm nghìn, lớp nghìn" },
              { label: "516 800 153", answer: "hàng trăm triệu, lớp triệu" }
            ],
            answer: "hàng trăm, lớp đơn vị; hàng trăm nghìn, lớp nghìn; hàng trăm triệu, lớp triệu",
            solution: [
              "Bước 1: Tách các lớp của từng số từ phải sang trái (lớp đơn vị, lớp nghìn, lớp triệu).",
              "Bước 2: Nêu đúng tên hàng và tên lớp."
            ]
          },
          {
            id: "b12-t1-c4",
            number: "Câu 4",
            page: 44,
            type: "fill",
            prompt: "Viết giá trị của chữ số được gạch chân trong mỗi số ở bảng sau: 847 177 389; 1 000 000 000; 48 177 038; 181 930 119.",
            blanks: [
              { label: "847 177 389", answer: "40 000 000" },
              { label: "1 000 000 000", answer: "1 000 000 000" },
              { label: "48 177 038", answer: "70 000" },
              { label: "181 930 119", answer: "80 000 000" }
            ],
            answer: "40 000 000; 1 000 000 000; 70 000; 80 000 000",
            solution: [
              "Bước 1: Xác định hàng của chữ số được gạch chân.",
              "Bước 2: Viết giá trị tương ứng."
            ]
          }
        ]
      },
      {
        title: "Tiết 2",
        page: "44 - 45",
        questions: [
          {
            id: "b12-t2-c1",
            number: "Câu 1",
            page: 44,
            type: "fill",
            prompt: "Đ, S ? Số 39 064 178 có:",
            blanks: [
              { label: "a) Chữ số 3 thuộc lớp triệu", answer: "Đ" },
              { label: "b) Chữ số 1 thuộc lớp đơn vị", answer: "Đ" },
              { label: "c) Chữ số 6 ở hàng nghìn", answer: "S" },
              { label: "d) Chữ số 9 ở hàng triệu", answer: "Đ" }
            ],
            answer: "a) Đ; b) Đ; c) S; d) Đ",
            solution: [
              "Bước 1: Số 39 064 178 có lớp triệu là 39 (3 ở chục triệu, 9 ở triệu).",
              "Bước 2: Lớp nghìn là 064 (6 ở chục nghìn, 4 ở nghìn); lớp đơn vị là 178 (1 ở trăm)."
            ]
          },
          {
            id: "b12-t2-c2",
            number: "Câu 2",
            page: 44,
            type: "table",
            prompt: "Số ? Điền các chữ số vào bảng hàng và lớp.",
            headers: ["Số", "Trăm triệu", "Chục triệu", "Triệu", "Trăm nghìn", "Chục nghìn", "Nghìn", "Trăm", "Chục", "Đơn vị"],
            rows: [
              ["18 387 983", "", "", "", "", "", "", "", "", ""],
              ["", "", "5", "8", "0", "0", "6", "6", "0", "8"],
              ["109 387 198", "", "", "", "", "", "", "", "", ""]
            ],
            answer: "18 387 983; 58 006 608; 109 387 198",
            solution: [
              "Bước 1: Điền từng chữ số vào đúng cột hàng từ phải sang trái.",
              "Bước 2: Ghép các chữ số ở hàng để đọc/viết số."
            ]
          },
          {
            id: "b12-t2-c3",
            number: "Câu 3",
            page: 44,
            type: "fill",
            prompt: "Số ? Dãy số: 300 000 000; 400 000 000; ...; 600 000 000; ...; 800 000 000; ...",
            blanks: [
              { label: "Các số còn thiếu", answer: "500 000 000, 700 000 000, 900 000 000" }
            ],
            answer: "500 000 000, 700 000 000, 900 000 000",
            solution: [
              "Bước 1: Mỗi số tiếp theo tăng thêm 100 000 000.",
              "Bước 2: Điền 500 000 000, 700 000 000, 900 000 000."
            ]
          },
          {
            id: "b12-t2-c4",
            number: "Câu 4",
            page: 45,
            type: "mcq",
            prompt: "Khoanh vào chữ đặt trước câu trả lời đúng. Trong các số 738 038 398, 7 488 000, 10 874 555, 8 000 000, số nào thoả mãn: chữ số 8 ở lớp triệu; lớp nghìn không chứa chữ số 3; các chữ số ở lớp đơn vị bằng nhau?",
            options: ["A. 738 038 398", "B. 7 488 000", "C. 10 874 555", "D. 8 000 000"],
            answer: "C. 10 874 555",
            solution: [
              "Bước 1: Kiểm tra điều kiện chữ số 8 ở lớp triệu (10 874 555 có 8 ở hàng triệu).",
              "Bước 2: Lớp nghìn là 874 (không chứa 3) và lớp đơn vị là 555 (ba chữ số bằng nhau)."
            ]
          },
          {
            id: "b12-t2-c5",
            number: "Câu 5",
            page: 45,
            type: "fill",
            prompt: "Viết tiếp vào chỗ chấm cho thích hợp.",
            blanks: [
              { label: "a) Số lớn nhất có sáu chữ số là", answer: "999 999" },
              { label: "b) Số liền sau của số 999 999 999 là", answer: "1 000 000 000" },
              { label: "c) Số bé nhất có chín chữ số là", answer: "100 000 000" }
            ],
            answer: "999 999; 1 000 000 000; 100 000 000",
            solution: [
              "Bước 1: Số lớn nhất có 6 chữ số gồm sáu chữ số 9.",
              "Bước 2: 999 999 999 + 1 = 1 000 000 000; số bé nhất có 9 chữ số là 100 000 000."
            ]
          }
        ]
      },
      {
        title: "Tiết 3",
        page: "45 - 46",
        questions: [
          {
            id: "b12-t3-c1",
            number: "Câu 1",
            page: 45,
            type: "fill",
            prompt: "Viết số thích hợp vào chỗ trống (theo mẫu: 372 100 425).",
            blanks: [
              { label: "Lớp triệu", answer: "372" },
              { label: "Lớp nghìn", answer: "100" },
              { label: "Lớp đơn vị", answer: "425" }
            ],
            answer: "372; 100; 425",
            solution: [
              "Bước 1: Tách số thành 3 nhóm chữ số từ phải sang trái.",
              "Bước 2: Viết lần lượt lớp triệu, lớp nghìn, lớp đơn vị."
            ]
          },
          {
            id: "b12-t3-c2",
            number: "Câu 2",
            page: 46,
            type: "fill",
            prompt: "Viết tiếp vào chỗ chấm cho thích hợp. Xác định hàng và lớp của chữ số gạch chân trong: 783 176 330; 83 177 334; 900 331 256; 117 381 088.",
            blanks: [
              { label: "783 176 330", answer: "hàng triệu, lớp triệu" },
              { label: "83 177 334", answer: "hàng nghìn, lớp nghìn" },
              { label: "900 331 256", answer: "hàng trăm nghìn, lớp nghìn" },
              { label: "117 381 088", answer: "hàng chục, lớp đơn vị" }
            ],
            answer: "hàng triệu, lớp triệu; hàng nghìn, lớp nghìn; hàng trăm nghìn, lớp nghìn; hàng chục, lớp đơn vị",
            solution: [
              "Bước 1: Xác định vị trí từng chữ số gạch chân.",
              "Bước 2: Ghi rõ tên hàng và tên lớp."
            ]
          },
          {
            id: "b12-t3-c3",
            number: "Câu 3",
            page: 46,
            type: "mcq",
            prompt: "Khoanh vào chữ đặt trước câu trả lời đúng. Trong các số 123 456 789, 1 234 567, 210 987 543, 987 654 321, số nào có các chữ số khác nhau; lớp triệu không chứa chữ số 9; lớp nghìn không chứa chữ số 5?",
            options: ["A. 123 456 789", "B. 1 234 567", "C. 210 987 543", "D. 987 654 321"],
            answer: "A. 123 456 789",
            solution: [
              "Bước 1: Số 123 456 789 có các chữ số khác nhau.",
              "Bước 2: Lớp triệu là 123 (không có 9), lớp nghìn là 456 (không có 5)."
            ]
          },
          {
            id: "b12-t3-c4",
            number: "Câu 4",
            page: 46,
            type: "fill",
            prompt: "Viết tiếp vào chỗ chấm cho thích hợp. Nam dùng các mảnh bìa 036, 720, 002 ghép được một số có chín chữ số.",
            blanks: [
              { label: "Số Nam ghép được có thể là", answer: "720 036 002" }
            ],
            answer: "720 036 002",
            solution: [
              "Bước 1: Đặt mảnh 720 ở đầu để có số chín chữ số.",
              "Bước 2: Ghép tiếp 036 và 002 được 720 036 002."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "bai-13",
    week: "Tuần 7",
    title: "Bài 13. Làm tròn số đến hàng trăm nghìn",
    pages: "47 - 48",
    sections: [
      {
        title: "Tiết 1",
        page: "47 - 48",
        questions: [
          {
            id: "b13-t1-c1",
            number: "Câu 1",
            page: 47,
            type: "fill",
            prompt: "Viết tiếp vào chỗ chấm cho thích hợp. a) Xác định hàng, lớp của chữ số gạch chân trong 761 387 448; 83 198 371; 757 176; b) Làm tròn các số đó đến hàng tương ứng.",
            blanks: [
              { label: "a) Hàng, lớp của chữ số gạch chân", answer: "hàng trăm nghìn, lớp nghìn" },
              { label: "b) Làm tròn 761 387 448", answer: "761 400 000" },
              { label: "b) Làm tròn 83 198 371", answer: "83 200 000" },
              { label: "b) Làm tròn 757 176", answer: "800 000" }
            ],
            answer: "a) hàng trăm nghìn, lớp nghìn; b) 761 400 000; 83 200 000; 800 000",
            solution: [
              "Bước 1: Các chữ số gạch chân đều thuộc hàng trăm nghìn, lớp nghìn.",
              "Bước 2: Xét chữ số hàng chục nghìn ngay sau nó (≥ 5 thì làm tròn lên, < 5 thì làm tròn xuống)."
            ]
          },
          {
            id: "b13-t1-c2",
            number: "Câu 2",
            page: 47,
            type: "mcq",
            prompt: "a) Khoanh vào chữ đặt trước câu trả lời đúng. Số 3 873 918 làm tròn đến hàng trăm nghìn thì được số nào dưới đây?",
            options: ["A. 3 800 000", "B. 4 000 000", "C. 3 900 000", "D. 3 700 000"],
            answer: "C. 3 900 000",
            solution: [
              "Bước 1: Chữ số hàng chục nghìn của 3 873 918 là 7 (lớn hơn 5).",
              "Bước 2: Làm tròn lên hàng trăm nghìn ta được 3 900 000."
            ]
          },
          {
            id: "b13-t1-c3",
            number: "Câu 3",
            page: 48,
            type: "mcq",
            prompt: "Khoanh vào chữ đặt trước câu trả lời đúng. Bác Ba làm tròn số tiền chi tiêu đến hàng trăm nghìn thì số tiền đó khoảng 700 000 đồng. Hỏi số tiền nào dưới đây có thể là số tiền bác Ba đã chi tiêu?",
            options: ["A. 1 000 000 đồng", "B. 625 000 đồng", "C. 799 000 đồng", "D. 740 000 đồng"],
            answer: "D. 740 000 đồng",
            solution: [
              "Bước 1: 740 000 có chữ số hàng chục nghìn là 4 (< 5).",
              "Bước 2: Làm tròn đến hàng trăm nghìn được 700 000 đồng."
            ]
          },
          {
            id: "b13-t1-c4",
            number: "Câu 4",
            page: 48,
            type: "fill",
            prompt: "Xác định vị trí tương đối của các số trên tia số: a) 1 716 000 (giữa 1 000 000 và 2 000 000); b) 4 399 000 (giữa 4 000 000 và 5 000 000).",
            svg: `<svg viewBox="0 0 380 110" class="w-full max-w-md mx-auto">
              <line x1="25" y1="35" x2="355" y2="35" stroke="#1e293b" stroke-width="2"/>
              <polygon points="355,35 347,30 347,40" fill="#1e293b"/>
              <text x="20" y="56" font-size="11" fill="#0f172a">1 000 000</text>
              <text x="315" y="56" font-size="11" fill="#0f172a">2 000 000</text>

              <line x1="25" y1="80" x2="355" y2="80" stroke="#1e293b" stroke-width="2"/>
              <polygon points="355,80 347,75 347,85" fill="#1e293b"/>
              <text x="20" y="101" font-size="11" fill="#0f172a">4 000 000</text>
              <text x="315" y="101" font-size="11" fill="#0f172a">5 000 000</text>
            </svg>`,
            blanks: [
              { label: "a) 1 716 000 gần số tròn trăm nghìn nào", answer: "1 700 000" },
              { label: "b) 4 399 000 gần số tròn trăm nghìn nào", answer: "4 400 000" }
            ],
            answer: "a) 1 700 000; b) 4 400 000",
            solution: [
              "Bước 1: Mỗi đoạn nhỏ trên tia số có giá trị 100 000.",
              "Bước 2: 1 716 000 nằm ngay sau vạch 1 700 000; 4 399 000 nằm ngay trước vạch 4 400 000."
            ]
          },
          {
            id: "b13-t1-c5",
            number: "Câu 5",
            page: 48,
            type: "table",
            prompt: "Viết số thích hợp vào ô trống. Làm tròn số dân của các huyện đến hàng trăm nghìn.",
            headers: ["Huyện", "A", "B", "C", "D"],
            rows: [
              ["Số dân (người)", "298 177", "400 298", "120 398", "170 092"],
              ["Làm tròn", "", "", "", ""]
            ],
            answer: "300 000; 400 000; 100 000; 200 000",
            solution: [
              "Bước 1: Làm tròn 298 177 -> 300 000; làm tròn 400 298 -> 400 000.",
              "Bước 2: Làm tròn 120 398 -> 100 000; làm tròn 170 092 -> 200 000."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "bai-14",
    week: "Tuần 7 - 8",
    title: "Bài 14. So sánh các số có nhiều chữ số",
    pages: "49 - 50",
    sections: [
      {
        title: "Tiết 1",
        page: "49",
        questions: [
          {
            id: "b14-t1-c1",
            number: "Câu 1",
            page: 49,
            type: "fill",
            prompt: "Đ, S ?",
            blanks: [
              { label: "a) 16 726 000 = 16 726", answer: "S" },
              { label: "b) 17 000 000 = 10 000 000 + 7 000 000", answer: "Đ" },
              { label: "c) 187 281 399 < 200 000 000", answer: "Đ" },
              { label: "d) 1 007 000 > 7 001 000", answer: "S" }
            ],
            answer: "a) S; b) Đ; c) Đ; d) S",
            solution: [
              "Bước 1: Đối chiếu giá trị hai vế của từng câu.",
              "Bước 2: Ghi Đ nếu đúng, S nếu sai."
            ]
          },
          {
            id: "b14-t1-c2",
            number: "Câu 2",
            page: 49,
            type: "fill",
            prompt: "Điền dấu >, <, = thích hợp.",
            blanks: [
              { label: "17 837 881 ... 17 937 881", answer: "<" },
              { label: "410 039 339 ... 399 999 999", answer: ">" },
              { label: "40 200 000 ... 40 + 200 000", answer: ">" },
              { label: "780 000 000 ... 700 000 000 + 80 000 000", answer: "=" }
            ],
            answer: "<; >; >; =",
            solution: [
              "Bước 1: So sánh các chữ số từ trái sang phải hoặc tính tổng ở vế phải.",
              "Bước 2: Điền dấu <, >, = chính xác."
            ]
          },
          {
            id: "b14-t1-c3",
            number: "Câu 3",
            page: 49,
            type: "fill",
            prompt: "Khoanh vào số lớn hơn trong mỗi cặp số sau.",
            blanks: [
              { label: "9 999 999 và 10 000 000", answer: "10 000 000" },
              { label: "999 999 990 và 99 999 999", answer: "999 999 990" },
              { label: "81 716 771 và 81 761 771", answer: "81 761 771" },
              { label: "376 727 119 và 187 177 918", answer: "376 727 119" }
            ],
            answer: "10 000 000; 999 999 990; 81 761 771; 376 727 119",
            solution: [
              "Bước 1: So sánh số chữ số hoặc từng hàng từ trái sang phải.",
              "Bước 2: Chọn số lớn hơn trong từng cặp."
            ]
          },
          {
            id: "b14-t1-c4",
            number: "Câu 4",
            page: 49,
            type: "word",
            prompt: "Công ty A cung cấp dịch vụ du lịch với giá 18 500 000 đồng. Công ty B cung cấp dịch vụ du lịch tương tự với giá 15 999 000 đồng. Hỏi giá dịch vụ du lịch của công ty nào rẻ hơn và rẻ hơn bao nhiêu tiền?",
            answer: "Công ty B rẻ hơn 2 501 000 đồng",
            solution: [
              "Bước 1: Vì 15 999 000 < 18 500 000 nên giá dịch vụ của công ty B rẻ hơn.",
              "Bước 2: Giá dịch vụ của công ty B rẻ hơn số tiền là: 18 500 000 - 15 999 000 = 2 501 000 (đồng)."
            ]
          }
        ]
      },
      {
        title: "Tiết 2",
        page: "50",
        questions: [
          {
            id: "b14-t2-c1",
            number: "Câu 1",
            page: 50,
            type: "fill",
            prompt: "Cho các số: 198 837 881, 983 918, 8 000 281, 80 000 281. Viết các số đã cho theo thứ tự:",
            blanks: [
              { label: "a) Từ lớn đến bé", answer: "198 837 881, 80 000 281, 8 000 281, 983 918" },
              { label: "b) Từ bé đến lớn", answer: "983 918, 8 000 281, 80 000 281, 198 837 881" }
            ],
            answer: "a) 198 837 881, 80 000 281, 8 000 281, 983 918; b) 983 918, 8 000 281, 80 000 281, 198 837 881",
            solution: [
              "Bước 1: Sắp xếp theo số chữ số: 983 918 (6 chữ số) < 8 000 281 (7 chữ số) < 80 000 281 (8 chữ số) < 198 837 881 (9 chữ số).",
              "Bước 2: Viết theo thứ tự yêu cầu ở câu a và câu b."
            ]
          },
          {
            id: "b14-t2-c2",
            number: "Câu 2",
            page: 50,
            type: "fill",
            prompt: "Viết tiếp vào chỗ chấm cho thích hợp. Số lượng bán trong một năm: Bút bi 387 038; Bút chì 1 038 762; Tẩy 209 387; Nhãn vở 8 278 119.",
            blanks: [
              { label: "a) ... bán được nhiều nhất", answer: "Nhãn vở" },
              { label: "b) ... bán được ít nhất", answer: "Tẩy" }
            ],
            answer: "a) Nhãn vở; b) Tẩy",
            solution: [
              "Bước 1: So sánh các số: 8 278 119 lớn nhất; 209 387 bé nhất.",
              "Bước 2: Kết luận Nhãn vở bán nhiều nhất, Tẩy bán ít nhất."
            ]
          },
          {
            id: "b14-t2-c3",
            number: "Câu 3",
            page: 50,
            type: "fill",
            prompt: "Viết số thích hợp vào chỗ chấm. Cho các tấm thẻ: 199, 041, 500. Số có chín chữ số lớn nhất có thể ghép được từ ba tấm thẻ bên là ...",
            blanks: [
              { label: "Số lớn nhất ghép được", answer: "500 199 041" }
            ],
            answer: "500 199 041",
            solution: [
              "Bước 1: Chọn thẻ lớn nhất (500) cho lớp triệu, tiếp theo là 199 cho lớp nghìn và 041 cho lớp đơn vị.",
              "Bước 2: Được số 500 199 041."
            ]
          },
          {
            id: "b14-t2-c4",
            number: "Câu 4",
            page: 50,
            type: "fill",
            prompt: "Viết số thích hợp vào chỗ chấm. Tờ giấy chứa số 534 293 378 cắt thành ba phần rồi ghép lại để được số có chín chữ số bé nhất có thể.",
            blanks: [
              { label: "Số bé nhất ghép được", answer: "293 378 534" }
            ],
            answer: "293 378 534",
            solution: [
              "Bước 1: Tách thành ba mảnh gồm 3 chữ số: 534, 293, 378.",
              "Bước 2: Đưa mảnh nhỏ nhất (293) lên đầu: 293 378 534."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "bai-15",
    week: "Tuần 8",
    title: "Bài 15. Làm quen với dãy số tự nhiên",
    pages: "51 - 52",
    sections: [
      {
        title: "Tiết 1",
        page: "51",
        questions: [
          {
            id: "b15-t1-c1",
            number: "Câu 1",
            page: 51,
            type: "fill",
            prompt: "Viết tiếp vào chỗ chấm cho thích hợp.",
            blanks: [
              { label: "a) Các số tự nhiên sắp xếp theo thứ tự ... tạo thành dãy số tự nhiên", answer: "từ bé đến lớn" },
              { label: "b) Số tự nhiên bé nhất là", answer: "0" },
              { label: "c) Hai số tự nhiên liên tiếp hơn kém nhau ... đơn vị", answer: "1" }
            ],
            answer: "a) từ bé đến lớn; b) 0; c) 1",
            solution: [
              "Bước 1: Dãy số tự nhiên bắt đầu từ 0, sắp xếp từ bé đến lớn.",
              "Bước 2: Hai số tự nhiên liên tiếp hơn kém nhau 1 đơn vị."
            ]
          },
          {
            id: "b15-t1-c2",
            number: "Câu 2",
            page: 51,
            type: "fill",
            prompt: "Viết số thích hợp vào chỗ chấm.",
            blanks: [
              { label: "a) 1 982, 1 983, 1 984, ..., 1 986", answer: "1 985" },
              { label: "b) 2 021, 2 022, ..., 2 024, 2 025, ...", answer: "2 023, 2 026" }
            ],
            answer: "a) 1 985; b) 2 023, 2 026",
            solution: [
              "Bước 1: Tìm số liền sau bằng cách cộng thêm 1.",
              "Bước 2: Điền số còn thiếu vào chỗ chấm."
            ]
          },
          {
            id: "b15-t1-c3",
            number: "Câu 3",
            page: 51,
            type: "fill",
            prompt: "Cho các số: 10 873; 818 000; 193 039; 19 381. Viết các số đã cho theo thứ tự từ lớn đến bé:",
            blanks: [
              { label: "Thứ tự từ lớn đến bé", answer: "818 000, 193 039, 19 381, 10 873" }
            ],
            answer: "818 000, 193 039, 19 381, 10 873",
            solution: [
              "Bước 1: So sánh các số đã cho.",
              "Bước 2: Viết theo thứ tự giảm dần: 818 000; 193 039; 19 381; 10 873."
            ]
          },
          {
            id: "b15-t1-c4",
            number: "Câu 4",
            page: 51,
            type: "fill",
            prompt: "Cho dãy số: 2, 12, 22, 32, 42, 52, 62, ...",
            blanks: [
              { label: "a) Mỗi số hơn số viết ngay trước nó ... đơn vị", answer: "10" },
              { label: "b) Số thứ 10 trong dãy là", answer: "92" }
            ],
            answer: "a) 10; b) 92",
            solution: [
              "Bước 1: Quy luật dãy số: mỗi số hơn số trước 10 đơn vị.",
              "Bước 2: Số thứ 7 là 62 -> số thứ 8 là 72 -> số thứ 9 là 82 -> số thứ 10 là 92."
            ]
          }
        ]
      },
      {
        title: "Tiết 2",
        page: "52",
        questions: [
          {
            id: "b15-t2-c1",
            number: "Câu 1",
            page: 52,
            type: "fill",
            prompt: "Viết số liền sau của mỗi số sau vào chỗ trống: 999 999; 299 000; 287 177.",
            blanks: [
              { label: "Số liền sau của 999 999", answer: "1 000 000" },
              { label: "Số liền sau của 299 000", answer: "299 001" },
              { label: "Số liền sau của 287 177", answer: "287 178" }
            ],
            answer: "1 000 000; 299 001; 287 178",
            solution: [
              "Bước 1: Lấy số đã cho cộng thêm 1 đơn vị.",
              "Bước 2: Viết kết quả vào chỗ trống."
            ]
          },
          {
            id: "b15-t2-c2",
            number: "Câu 2",
            page: 52,
            type: "fill",
            prompt: "Viết số thích hợp vào chỗ chấm.",
            blanks: [
              { label: "a) 2, 4, 6, 8, 10, 12, ...", answer: "14" },
              { label: "b) 9, 99, 999, 9 999, ...", answer: "99 999" },
              { label: "c) 12, 23, 34, 45, ...", answer: "56" }
            ],
            answer: "a) 14; b) 99 999; c) 56",
            solution: [
              "Bước 1: Xác định quy luật từng dãy số.",
              "Bước 2: Tính và điền số tiếp theo."
            ]
          },
          {
            id: "b15-t2-c3",
            number: "Câu 3",
            page: 52,
            type: "fill",
            prompt: "Việt viết số có bảy chữ số: 8 192 022. Xoá 2 chữ số để được số có năm chữ số.",
            blanks: [
              { label: "a) Số có năm chữ số lớn nhất có thể", answer: "92 022" },
              { label: "b) Số có năm chữ số bé nhất có thể", answer: "12 022" }
            ],
            answer: "a) 92 022; b) 12 022",
            solution: [
              "Bước 1: Xoá 8 và 1 để bắt đầu bằng 9 -> 92 022 (lớn nhất).",
              "Bước 2: Xoá 8 và 9 để bắt đầu bằng 1 -> 12 022 (bé nhất)."
            ]
          },
          {
            id: "b15-t2-c4",
            number: "Câu 4",
            page: 52,
            type: "fill",
            prompt: "Hai số trên bảng không phải hai số tự nhiên liên tiếp; nếu viết thêm số 1 000 lên bảng thì có ba số tự nhiên liên tiếp. Vậy hai số trên bảng là ... và ...",
            blanks: [
              { label: "Hai số trên bảng", answer: "999 và 1 001" }
            ],
            answer: "999 và 1 001",
            solution: [
              "Bước 1: Ba số tự nhiên liên tiếp gồm 999, 1 000, 1 001.",
              "Bước 2: Hai số ban đầu trên bảng là 999 và 1 001."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "bai-16",
    week: "Tuần 8 - 9",
    title: "Bài 16. Luyện tập chung",
    pages: "53 - 56",
    sections: [
      {
        title: "Tiết 1",
        page: "53",
        questions: [
          {
            id: "b16-t1-c1",
            number: "Câu 1",
            page: 53,
            type: "table",
            prompt: "Số ? Hoàn thành bảng hàng và lớp.",
            headers: ["Số", "Trăm triệu", "Chục triệu", "Triệu", "Trăm nghìn", "Chục nghìn", "Nghìn", "Trăm", "Chục", "Đơn vị"],
            rows: [
              ["136 590 998", "", "", "", "", "", "", "", "", ""],
              ["", "9", "8", "0", "2", "3", "5", "6", "7", "1"],
              ["", "", "6", "8", "0", "0", "2", "5", "3", "4"]
            ],
            answer: "136 590 998; 980 235 671; 68 002 534",
            solution: [
              "Bước 1: Điền từng chữ số vào đúng cột hàng.",
              "Bước 2: Ghép các chữ số ở các cột hàng thành số."
            ]
          },
          {
            id: "b16-t1-c2",
            number: "Câu 2",
            page: 53,
            type: "fill",
            prompt: "Viết giá trị của chữ số được gạch chân trong mỗi số ở bảng sau: 7 615 819; 881 271 883; 182 827; 85 471 267.",
            blanks: [
              { label: "7 615 819", answer: "600 000" },
              { label: "881 271 883", answer: "80 000 000" },
              { label: "182 827", answer: "80 000" },
              { label: "85 471 267", answer: "400 000" }
            ],
            answer: "600 000; 80 000 000; 80 000; 400 000",
            solution: [
              "Bước 1: Xác định hàng của chữ số gạch chân trong từng số.",
              "Bước 2: Viết giá trị tương ứng."
            ]
          },
          {
            id: "b16-t1-c3",
            number: "Câu 3",
            page: 53,
            type: "fill",
            prompt: "Viết chữ số thích hợp vào chỗ chấm.",
            blanks: [
              { label: "a) 85 178 663 < 85 17...662", answer: "8 hoặc 9" },
              { label: "b) 1 829 831 < 1 829...08 < 1...22 000", answer: "9 và 9" }
            ],
            answer: "a) 8 hoặc 9; b) 9 và 9",
            solution: [
              "Bước 1: So sánh các chữ số cùng hàng kể từ trái sang phải.",
              "Bước 2: Chọn chữ số thích hợp."
            ]
          },
          {
            id: "b16-t1-c4",
            number: "Câu 4",
            page: 53,
            type: "fill",
            prompt: "Viết số thích hợp vào chỗ chấm. Việt dùng ba tấm thẻ 092, 105, 075 ghép số có chín chữ số.",
            blanks: [
              { label: "Số có chín chữ số ghép được", answer: "105 092 075" }
            ],
            answer: "105 092 075",
            solution: [
              "Bước 1: Đặt thẻ 105 ở đầu để số có đủ chín chữ số.",
              "Bước 2: Ghép tiếp 092 và 075 được 105 092 075."
            ]
          },
          {
            id: "b16-t1-c5",
            number: "Câu 5",
            page: 53,
            type: "fill",
            prompt: "Viết số thích hợp vào chỗ chấm. Rô-bốt dùng các que tính xếp số 149 225. Việt di chuyển một que tính để được số lớn nhất có thể.",
            svg: `<svg viewBox="0 0 340 85" class="w-full max-w-md mx-auto">
              <!-- Số 1 -->
              <line x1="35" y1="20" x2="35" y2="65" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <!-- Số 4 -->
              <line x1="65" y1="20" x2="65" y2="43" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="95" y1="20" x2="95" y2="65" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="65" y1="43" x2="95" y2="43" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <!-- Số 9 -->
              <line x1="115" y1="20" x2="140" y2="20" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="115" y1="20" x2="115" y2="43" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="140" y1="20" x2="140" y2="65" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="115" y1="43" x2="140" y2="43" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="115" y1="65" x2="140" y2="65" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <!-- Số 2 -->
              <line x1="175" y1="20" x2="200" y2="20" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="200" y1="20" x2="200" y2="43" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="175" y1="43" x2="200" y2="43" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="175" y1="43" x2="175" y2="65" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="175" y1="65" x2="200" y2="65" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <!-- Số 2 -->
              <line x1="220" y1="20" x2="245" y2="20" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="245" y1="20" x2="245" y2="43" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="220" y1="43" x2="245" y2="43" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="220" y1="43" x2="220" y2="65" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="220" y1="65" x2="245" y2="65" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <!-- Số 5 -->
              <line x1="265" y1="20" x2="290" y2="20" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="265" y1="20" x2="265" y2="43" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="265" y1="43" x2="290" y2="43" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="290" y1="43" x2="290" y2="65" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
              <line x1="265" y1="65" x2="290" y2="65" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
            </svg>`,
            blanks: [
              { label: "Số lớn nhất có thể", answer: "949 225" }
            ],
            answer: "949 225",
            solution: [
              "Bước 1: Để được số lớn nhất, cần làm tăng chữ số hàng lớn nhất (hàng trăm nghìn).",
              "Bước 2: Chuyển que tính để biến chữ số hàng trăm nghìn thành 9, được số 949 225."
            ]
          }
        ]
      },
      {
        title: "Tiết 2",
        page: "54 - 55",
        questions: [
          {
            id: "b16-t2-c1",
            number: "Câu 1",
            page: 54,
            type: "fill",
            prompt: "Điền dấu >, <, = thích hợp.",
            blanks: [
              { label: "73 817 199 ... 83 716 190", answer: "<" },
              { label: "9 068 817 ... 9 100 000", answer: "<" },
              { label: "1 800 003 ... 1 000 000 + 800 000 + 3", answer: "=" },
              { label: "5 000 009 ... 9 000 000 + 5", answer: "<" }
            ],
            answer: "<; <; =; <",
            solution: [
              "Bước 1: Tính giá trị các biểu thức rồi so sánh từng cặp số.",
              "Bước 2: Điền dấu <, >, = đúng."
            ]
          },
          {
            id: "b16-t2-c2",
            number: "Câu 2",
            page: 54,
            type: "fill",
            prompt: "Viết số thích hợp vào chỗ chấm.",
            blanks: [
              { label: "a) 1 000 000; ...; 2 000 000; 2 500 000; ...; 3 500 000", answer: "1 500 000, 3 000 000" },
              { label: "b) 2 999 996; 2 999 997; ...; 2 999 999; ...; 3 000 001", answer: "2 999 998, 3 000 000" },
              { label: "c) 98 000 000; ...; ...; 101 000 000; 102 000 000", answer: "99 000 000, 100 000 000" }
            ],
            answer: "a) 1 500 000, 3 000 000; b) 2 999 998, 3 000 000; c) 99 000 000, 100 000 000",
            solution: [
              "Bước 1: Tìm quy luật tăng đều của từng dãy số.",
              "Bước 2: Điền số còn thiếu."
            ]
          },
          {
            id: "b16-t2-c3",
            number: "Câu 3",
            page: 54,
            type: "mcq",
            prompt: "Khoanh vào chữ đặt trước câu trả lời đúng. Số tiền chính xác là 485 000 đồng, bác Ba nói nhận được khoảng 500 000 đồng. Bác Ba đã làm tròn tiền công đến hàng nào?",
            options: ["A. Hàng trăm", "B. Hàng nghìn", "C. Hàng chục nghìn", "D. Hàng trăm nghìn"],
            answer: "D. Hàng trăm nghìn",
            solution: [
              "Bước 1: Số 485 000 có chữ số hàng chục nghìn là 8 (≥ 5).",
              "Bước 2: Làm tròn lên hàng trăm nghìn được 500 000 đồng."
            ]
          },
          {
            id: "b16-t2-c4",
            number: "Câu 4",
            page: 54,
            type: "fill",
            prompt: "Viết tiếp vào chỗ chấm cho thích hợp. Mi cắt bốn mảnh giấy ghi 4 số thành 8 mảnh nhỏ (các mảnh: 11 000, 125 000, 100 000, 110 521...). Các số ghi trên mỗi mảnh giấy ban đầu là:",
            blanks: [
              { label: "Các số ban đầu", answer: "11 000, 125 000, 100 000, 110 521" }
            ],
            answer: "11 000, 125 000, 100 000, 110 521",
            solution: [
              "Bước 1: Ghép các nửa mảnh giấy tương ứng trên hình.",
              "Bước 2: Liệt kê 4 số ban đầu."
            ]
          },
          {
            id: "b16-t2-c5",
            number: "Câu 5",
            page: 55,
            type: "fill",
            prompt: "Viết tiếp vào chỗ chấm cho thích hợp. Việt viết hai số tự nhiên liên tiếp cạnh nhau lên bảng thì được số có bảy chữ số. Vậy Việt đã viết hai số là ... và ...",
            blanks: [
              { label: "Hai số tự nhiên liên tiếp", answer: "999 và 1 000" }
            ],
            answer: "999 và 1 000",
            solution: [
              "Bước 1: Số 999 có 3 chữ số, số liền sau 1 000 có 4 chữ số.",
              "Bước 2: Viết cạnh nhau được số có 7 chữ số là 9 991 000."
            ]
          }
        ]
      },
      {
        title: "Tiết 3",
        page: "55 - 56",
        questions: [
          {
            id: "b16-t3-c1",
            number: "Câu 1",
            page: 55,
            type: "fill",
            prompt: "Viết số thích hợp vào chỗ chấm. Cho các số: 26 789 999, 1 372 695, 17 695, 354 107.",
            blanks: [
              { label: "Số chỉ có một chữ số ở lớp triệu là", answer: "1 372 695" },
              { label: "Số chỉ có hai chữ số ở lớp nghìn là", answer: "17 695" }
            ],
            answer: "1 372 695; 17 695",
            solution: [
              "Bước 1: 1 372 695 có lớp triệu là 1 (1 chữ số).",
              "Bước 2: 17 695 có lớp nghìn là 17 (2 chữ số)."
            ]
          },
          {
            id: "b16-t3-c2",
            number: "Câu 2",
            page: 55,
            type: "fill",
            prompt: "Viết tiếp vào chỗ chấm cho thích hợp. Số lít nước mỗi máy bay chở được: 146 150 l; 213 580 l; 24 900 l; 250 300 l. Sắp xếp theo thứ tự từ
