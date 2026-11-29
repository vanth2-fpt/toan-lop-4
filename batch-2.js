// batch-2.js - Vở bài tập Toán 4 (Tập 1 - Kết nối tri thức với cuộc sống)
// Rà soát đầy đủ Bài 9 (trang 33) đến Bài 17 (trang 59), giữ nguyên trạng thái ô trống theo sách.

window.MATH_BATCH_2 = [
  // =========================================================================
  // BÀI 9. LUYỆN TẬP CHUNG (Trang 33 - 35)
  // =========================================================================
  {
    id: "b9-t1-c1",
    bai: 9,
    baiTitle: "Bài 9. Luyện tập chung",
    tiet: "Tiết 1",
    page: 33,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Nối mỗi góc với số đo của góc đó (90°, 60°, 180°, 120° theo hình vẽ trang 33).",
    subQuestions: [
      { label: "Góc 1 (bên trái trên - 90°):", key: "g1", answer: ["90", "90°", "90 do"] },
      { label: "Góc 2 (bên trái dưới - 180°):", key: "g2", answer: ["180", "180°", "180 do"] },
      { label: "Góc 3 (bên phải - 60°):", key: "g3", answer: ["60", "60°", "60 do"] }
    ],
    solutionSteps: [
      "Quan sát thước đo góc ở từng hình: góc thứ nhất có số đo 90°.",
      "Góc thứ hai (góc bẹt) có số đo 180°.",
      "Góc thứ ba có số đo 60°."
    ],
    finalAnswer: "90°; 180°; 60°"
  },
  {
    id: "b9-t1-c2",
    bai: 9,
    baiTitle: "Bài 9. Luyện tập chung",
    tiet: "Tiết 1",
    page: 33,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Đo rồi viết số đo góc thích hợp vào chỗ chấm (hình tứ giác ABCD trang 33).",
    subQuestions: [
      { label: "Góc đỉnh O; cạnh OC, OD bằng:", key: "goc_o", answer: ["60", "60°", "60 do"] },
      { label: "Góc đỉnh A; cạnh AC, AD bằng:", key: "goc_a", answer: ["120", "120°", "120 do"] },
      { label: "Góc đỉnh B; cạnh BC, BD bằng:", key: "goc_b", answer: ["90", "90°", "90 do"] }
    ],
    solutionSteps: [
      "Dùng thước đo góc đo trực tiếp trên hình vẽ trang 33:",
      "Góc đỉnh O; cạnh OC, OD bằng 60°.",
      "Góc đỉnh A; cạnh AC, AD bằng 120°.",
      "Góc đỉnh B; cạnh BC, BD bằng 90°."
    ],
    finalAnswer: "60°; 120°; 90°"
  },
  {
    id: "b9-t1-c3",
    bai: 9,
    baiTitle: "Bài 9. Luyện tập chung",
    tiet: "Tiết 1",
    page: 33,
    soCau: "Câu 3",
    type: "mcq",
    prompt: "3. Khoanh vào chữ đặt trước câu trả lời đúng. Mai dùng ê ke vẽ góc đỉnh O; cạnh OM, ON có số đo 90°, góc đỉnh O; cạnh ON, OP có số đo 30° và góc đỉnh O; cạnh OP, OQ có số đo 60°. Hỏi góc đỉnh O; cạnh OM, OQ là góc gì?",
    options: ["A. Góc nhọn", "B. Góc vuông", "C. Góc bẹt"],
    answer: "B",
    solutionSteps: [
      "Góc đỉnh O; cạnh ON, OP là 30° và góc đỉnh O; cạnh OP, OQ là 60°, tổng là 30° + 60° = 90°.",
      "Góc đỉnh O; cạnh OM, ON cũng bằng 90°, nên góc đỉnh O; cạnh OM, OQ là góc vuông (90°)."
    ],
    finalAnswer: "B. Góc vuông"
  },
  {
    id: "b9-t1-c4",
    bai: 9,
    baiTitle: "Bài 9. Luyện tập chung",
    tiet: "Tiết 1",
    page: 34,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Viết tiếp vào chỗ chấm cho thích hợp. Mi cắt giấy màu các chữ cái tiếng Anh sau: A E F H, I L M N, T W Z.",
    subQuestions: [
      { label: "Chữ ... và ... có đúng hai góc nhọn:", key: "hai_nhon", answer: ["A, Z", "Z, A", "A và Z", "Z và A", "A Z", "Z A"] },
      { label: "Chữ ... và ... có nhiều góc vuông nhất:", key: "nhieu_vuong", answer: ["E, H", "H, E", "E và H", "H và E", "E H", "H E"] },
      { label: "Chữ ... có nhiều góc tù nhất:", key: "nhieu_tu", answer: ["M", "m"] }
    ],
    solutionSteps: [
      "Chữ A và chữ Z có đúng 2 góc nhọn.",
      "Chữ E và chữ H có nhiều góc vuông nhất (mỗi chữ có 4 góc vuông).",
      "Chữ M có nhiều góc tù nhất (2 góc tù ở hai đỉnh trên)."
    ],
    finalAnswer: "A và Z; E và H; M"
  },
  {
    id: "b9-t2-c1",
    bai: 9,
    baiTitle: "Bài 9. Luyện tập chung",
    tiet: "Tiết 2",
    page: 34,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Nối ba điểm L, A, G trên hình (trang 34) để được hai đoạn thẳng tạo thành một góc nhọn. Viết tên góc nhọn tạo thành (ví dụ: góc đỉnh A; cạnh AL, AG).",
    subQuestions: [
      { label: "Góc nhọn tạo thành (đỉnh, hai cạnh):", key: "goc_nhon", answer: ["dinh A; canh AL, AG", "A; AL, AG", "goc dinh A, canh AL, AG", "dinh A, canh AL, AG"] }
    ],
    solutionSteps: [
      "Nối điểm A với điểm L và điểm A với điểm G ta được hai đoạn thẳng AL và AG tạo thành góc nhọn đỉnh A; cạnh AL, AG."
    ],
    finalAnswer: "Góc đỉnh A; cạnh AL, AG"
  },
  {
    id: "b9-t2-c2",
    bai: 9,
    baiTitle: "Bài 9. Luyện tập chung",
    tiet: "Tiết 2",
    page: 35,
    soCau: "Câu 2",
    type: "mcq",
    prompt: "2. Khoanh vào chữ đặt trước câu trả lời đúng. Hoàng Hậu hẹn Thỏ Trắng đến dự tiệc trà. Biết tiệc trà bắt đầu lúc kim giờ và kim phút tạo thành một góc bẹt. Hỏi trong các đồng hồ dưới đây, đồng hồ nào chỉ lúc tiệc trà bắt đầu?",
    options: ["A. Đồng hồ A (5 giờ)", "B. Đồng hồ B (7 giờ 10 phút)", "C. Đồng hồ C (6 giờ)", "D. Đồng hồ D (8 giờ)"],
    answer: "C",
    solutionSteps: [
      "Góc bẹt có số đo 180°, hai kim tạo thành một đường thẳng qua tâm.",
      "Lúc 6 giờ (đồng hồ C), kim phút chỉ số 12 và kim giờ chỉ số 6 tạo thành góc bẹt."
    ],
    finalAnswer: "C"
  },
  {
    id: "b9-t2-c3",
    bai: 9,
    baiTitle: "Bài 9. Luyện tập chung",
    tiet: "Tiết 2",
    page: 35,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Viết số đo góc thích hợp vào chỗ chấm. Để đo chiều cao một cái cây, người ta xác định 3 điểm O, A và B như trong hình vẽ dưới đây (trang 35).",
    subQuestions: [
      { label: "Góc đỉnh B; cạnh BA, BO bằng:", key: "goc_b", answer: ["60", "60°", "60 do"] },
      { label: "Góc đỉnh A; cạnh AB, AO bằng:", key: "goc_a", answer: ["90", "90°", "90 do"] }
    ],
    solutionSteps: [
      "Quan sát hình tam giác vuông OAB (vuông tại A): góc đỉnh A; cạnh AB, AO bằng 90°.",
      "Góc đỉnh B; cạnh BA, BO bằng 60°."
    ],
    finalAnswer: "60°; 90°"
  },
  {
    id: "b9-t2-c4",
    bai: 9,
    baiTitle: "Bài 9. Luyện tập chung",
    tiet: "Tiết 2",
    page: 35,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Viết số thích hợp vào chỗ chấm. Trong hình ngôi sao/bông hoa trang trí ở Câu 4 (trang 35) có bao nhiêu góc nhọn, góc vuông và góc tù?",
    subQuestions: [
      { label: "Số góc nhọn:", key: "nhon", answer: ["6"] },
      { label: "Số góc vuông:", key: "vuong", answer: ["24"] },
      { label: "Số góc tù:", key: "tu", answer: ["6"] }
    ],
    solutionSteps: [
      "Hình gồm 6 hình vuông (mỗi hình vuông có 4 góc vuông -> 6 × 4 = 24 góc vuông), 6 góc nhọn và 6 góc tù."
    ],
    finalAnswer: "6 góc nhọn; 24 góc vuông; 6 góc tù"
  },

  // =========================================================================
  // BÀI 10. SỐ CÓ SÁU CHỮ SỐ. SỐ 1 000 000 (Trang 36 - 38)
  // =========================================================================
  {
    id: "b10-t1-c1",
    bai: 10,
    baiTitle: "Bài 10. Số có sáu chữ số. Số 1 000 000",
    tiet: "Tiết 1",
    page: 36,
    soCau: "Câu 1",
    type: "table_fill",
    prompt: "1. Hoàn thành bảng sau.",
    tableSpec: {
      headers: ["Hàng trăm nghìn", "Hàng chục nghìn", "Hàng nghìn", "Hàng trăm", "Hàng chục", "Hàng đơn vị", "Viết số"],
      rows: [
        { fixed: ["1", "4", "0", "4", "2", "1", null], inputs: [{ col: 6, key: "r1_viet", placeholder: "" }] },
        { fixed: [null, null, null, null, null, null, "370 280"], inputs: [
          { col: 0, key: "r2_htn", placeholder: "" },
          { col: 1, key: "r2_hcn", placeholder: "" },
          { col: 2, key: "r2_hn", placeholder: "" },
          { col: 3, key: "r2_ht", placeholder: "" },
          { col: 4, key: "r2_hc", placeholder: "" },
          { col: 5, key: "r2_hdv", placeholder: "" }
        ]},
        { fixed: ["5", "0", "0", "0", "3", "0", null], inputs: [{ col: 6, key: "r3_viet", placeholder: "" }] },
        { fixed: [null, null, null, null, null, null, "700 046"], inputs: [
          { col: 0, key: "r4_htn", placeholder: "" },
          { col: 1, key: "r4_hcn", placeholder: "" },
          { col: 2, key: "r4_hn", placeholder: "" },
          { col: 3, key: "r4_ht", placeholder: "" },
          { col: 4, key: "r4_hc", placeholder: "" },
          { col: 5, key: "r4_hdv", placeholder: "" }
        ]}
      ]
    },
    answers: {
      r1_viet: ["140 421", "140421"],
      r2_htn: ["3"], r2_hcn: ["7"], r2_hn: ["0"], r2_ht: ["2"], r2_hc: ["8"], r2_hdv: ["0"],
      r3_viet: ["500 030", "500030"],
      r4_htn: ["7"], r4_hcn: ["0"], r4_hn: ["0"], r4_ht: ["0"], r4_hc: ["4"], r4_hdv: ["6"]
    },
    solutionSteps: [
      "Hàng 1: 140 421.",
      "Hàng 2: 370 280 gồm 3 trăm nghìn, 7 chục nghìn, 0 nghìn, 2 trăm, 8 chục, 0 đơn vị.",
      "Hàng 3: 500 030.",
      "Hàng 4: 700 046 gồm 7 trăm nghìn, 0 chục nghìn, 0 nghìn, 0 trăm, 4 chục, 6 đơn vị."
    ],
    finalAnswer: "140 421; (3,7,0,2,8,0); 500 030; (7,0,0,0,4,6)"
  },
  {
    id: "b10-t1-c2",
    bai: 10,
    baiTitle: "Bài 10. Số có sáu chữ số. Số 1 000 000",
    tiet: "Tiết 1",
    page: 36,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Viết số tiền ở mỗi hình vào chỗ chấm (hình a, b, c trang 36).",
    subQuestions: [
      { label: "a) Số tiền (đồng):", key: "a", answer: ["150 000", "150000"] },
      { label: "b) Số tiền (đồng):", key: "b", answer: ["200 000", "200000"] },
      { label: "c) Số tiền (đồng):", key: "c", answer: ["110 000", "110000"] }
    ],
    solutionSteps: [
      "a) 100 000 + 50 000 = 150 000 đồng.",
      "b) 100 000 + 100 000 = 200 000 đồng.",
      "c) 100 000 + 10 000 = 110 000 đồng."
    ],
    finalAnswer: "150 000 đồng; 200 000 đồng; 110 000 đồng"
  },
  {
    id: "b10-t1-c3",
    bai: 10,
    baiTitle: "Bài 10. Số có sáu chữ số. Số 1 000 000",
    tiet: "Tiết 1",
    page: 36,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Viết số thích hợp vào chỗ chấm.",
    subQuestions: [
      { label: "a) 384 200 = 300 000 + ... + 4 000 + 200:", key: "a", answer: ["80 000", "80000"] },
      { label: "b) 180 455 = ... + 80 000 + 400 + ... + ...:", key: "b1", answer: ["100 000", "100000"] },
      { label: "b) phần chục:", key: "b2", answer: ["50"] },
      { label: "b) phần đơn vị:", key: "b3", answer: ["5"] },
      { label: "c) 470 080 = 400 000 + ... + ...:", key: "c1", answer: ["70 000", "70000"] },
      { label: "c) phần chục:", key: "c2", answer: ["80"] }
    ],
    solutionSteps: [
      "a) 384 200 = 300 000 + 80 000 + 4 000 + 200.",
      "b) 180 455 = 100 000 + 80 000 + 400 + 50 + 5.",
      "c) 470 080 = 400 000 + 70 000 + 80."
    ],
    finalAnswer: "a) 80 000; b) 100 000; 50; 5; c) 70 000; 80"
  },
  {
    id: "b10-t1-c4",
    bai: 10,
    baiTitle: "Bài 10. Số có sáu chữ số. Số 1 000 000",
    tiet: "Tiết 1",
    page: 37,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Nối các bóng nói với thẻ giá thích hợp (trang 37): 'Ba trăm nghìn đồng', 'Một trăm chín mươi chín nghìn đồng', 'Hai trăm bảy mươi lăm nghìn đồng' với các thẻ 199 000 đồng, 300 000 đồng, 275 000 đồng.",
    subQuestions: [
      { label: "Ba trăm nghìn đồng:", key: "s1", answer: ["300 000", "300000"] },
      { label: "Một trăm chín mươi chín nghìn đồng:", key: "s2", answer: ["199 000", "199000"] },
      { label: "Hai trăm bảy mươi lăm nghìn đồng:", key: "s3", answer: ["275 000", "275000"] }
    ],
    solutionSteps: [
      "Ba trăm nghìn đồng -> 300 000 đồng.",
      "Một trăm chín mươi chín nghìn đồng -> 199 000 đồng.",
      "Hai trăm bảy mươi lăm nghìn đồng -> 275 000 đồng."
    ],
    finalAnswer: "300 000 đồng; 199 000 đồng; 275 000 đồng"
  },
  {
    id: "b10-t1-c5",
    bai: 10,
    baiTitle: "Bài 10. Số có sáu chữ số. Số 1 000 000",
    tiet: "Tiết 1",
    page: 37,
    soCau: "Câu 5",
    type: "fill_list",
    prompt: "5. Viết số thích hợp vào chỗ chấm. An viết 1 số có hai chữ số và 1 số có bốn chữ số cạnh nhau thì được 1 số có sáu chữ số là: 140 293. Vậy An đã viết số ... và số ...",
    subQuestions: [
      { label: "Số có hai chữ số:", key: "so2", answer: ["14"] },
      { label: "Số có bốn chữ số:", key: "so4", answer: ["0293", "293"] }
    ],
    solutionSteps: [
      "Tách số 140 293 thành hai phần: hai chữ số đầu là 14 và bốn chữ số sau là 0293."
    ],
    finalAnswer: "14 và 0293"
  },
  {
    id: "b10-t2-c1",
    bai: 10,
    baiTitle: "Bài 10. Số có sáu chữ số. Số 1 000 000",
    tiet: "Tiết 2",
    page: 37,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Số ? (Điền số vào các ô trống trên tia số trang 37).",
    subQuestions: [
      { label: "a) Sau 99 999 (ô 1):", key: "a1", answer: ["100 000", "100000"] },
      { label: "a) Tiếp theo (ô 2):", key: "a2", answer: ["100 001", "100001"] },
      { label: "a) Sau 100 002 (ô 3):", key: "a3", answer: ["100 003", "100003"] },
      { label: "a) Tiếp theo (ô 4):", key: "a4", answer: ["100 004", "100004"] },
      { label: "a) Sau 100 005 (ô 5):", key: "a5", answer: ["100 006", "100006"] },
      { label: "b) Sau 350 000:", key: "b1", answer: ["400 000", "400000"] },
      { label: "b) Sau 500 000:", key: "b2", answer: ["550 000", "550000"] },
      { label: "b) Sau 600 000:", key: "b3", answer: ["650 000", "650000"] }
    ],
    solutionSteps: [
      "a) Tia số đếm thêm 1: 99 999; 100 000; 100 001; 100 002; 100 003; 100 004; 100 005; 100 006.",
      "b) Tia số đếm thêm 50 000: 300 000; 350 000; 400 000; 450 000; 500 000; 550 000; 600 000; 650 000."
    ],
    finalAnswer: "a) 100 000; 100 001; 100 003; 100 004; 100 006; b) 400 000; 550 000; 650 000"
  },
  {
    id: "b10-t2-c2",
    bai: 10,
    baiTitle: "Bài 10. Số có sáu chữ số. Số 1 000 000",
    tiet: "Tiết 2",
    page: 37,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Số ? Viết số thích hợp vào ô bên cạnh mỗi cách đọc (trang 37).",
    subQuestions: [
      { label: "Chín trăm hai mươi ba nghìn bảy trăm (theo đề trang 37):", key: "s1", answer: ["923 700", "923700"] },
      { label: "Bảy trăm nghìn ba trăm hai mươi tư:", key: "s2", answer: ["700 324", "700324"] },
      { label: "Một triệu:", key: "s3", answer: ["1 000 000", "1000000"] }
    ],
    solutionSteps: [
      "923 700; 700 324; 1 000 000."
    ],
    finalAnswer: "923 700; 700 324; 1 000 000"
  },
  {
    id: "b10-t2-c3",
    bai: 10,
    baiTitle: "Bài 10. Số có sáu chữ số. Số 1 000 000",
    tiet: "Tiết 2",
    page: 38,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Viết (theo mẫu).",
    subQuestions: [
      { label: "a) 394 001 =", key: "a", answer: ["300 000 + 90 000 + 4 000 + 1", "300000+90000+4000+1"] },
      { label: "b) 500 600 =", key: "b", answer: ["500 000 + 600", "500000+600"] },
      { label: "c) 341 504 =", key: "c", answer: ["300 000 + 40 000 + 1 000 + 500 + 4", "300000+40000+1000+500+4"] },
      { label: "d) 123 456 =", key: "d", answer: ["100 000 + 20 000 + 3 000 + 400 + 50 + 6", "100000+20000+3000+400+50+6"] }
    ],
    solutionSteps: [
      "a) 394 001 = 300 000 + 90 000 + 4 000 + 1.",
      "b) 500 600 = 500 000 + 600.",
      "c) 341 504 = 300 000 + 40 000 + 1 000 + 500 + 4.",
      "d) 123 456 = 100 000 + 20 000 + 3 000 + 400 + 50 + 6."
    ],
    finalAnswer: "a) 300 000 + 90 000 + 4 000 + 1; b) 500 000 + 600; c) 300 000 + 40 000 + 1 000 + 500 + 4; d) 100 000 + 20 000 + 3 000 + 400 + 50 + 6"
  },
  {
    id: "b10-t2-c4",
    bai: 10,
    baiTitle: "Bài 10. Số có sáu chữ số. Số 1 000 000",
    tiet: "Tiết 2",
    page: 38,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Viết số thích hợp ứng với mỗi cách đọc lên các tấm bìa.",
    subQuestions: [
      { label: "Hai trăm nghìn:", key: "s1", answer: ["200 000", "200000"] },
      { label: "Một triệu:", key: "s2", answer: ["1 000 000", "1000000"] },
      { label: "Ba trăm hai mươi nghìn:", key: "s3", answer: ["320 000", "320000"] },
      { label: "Một trăm mười bảy nghìn hai trăm mười một:", key: "s4", answer: ["117 211", "117211"] }
    ],
    solutionSteps: [
      "200 000; 1 000 000; 320 000; 117 211."
    ],
    finalAnswer: "200 000; 1 000 000; 320 000; 117 211"
  },
  {
    id: "b10-t2-c5",
    bai: 10,
    baiTitle: "Bài 10. Số có sáu chữ số. Số 1 000 000",
    tiet: "Tiết 2",
    page: 38,
    soCau: "Câu 5",
    type: "fill_list",
    prompt: "5. Viết tiếp vào chỗ chấm cho thích hợp. Dùng các tấm thẻ sau (36, 03, 45) có thể ghép được số có sáu chữ số. Các số có sáu chữ số có thể ghép được là:",
    subQuestions: [
      { label: "Số thứ nhất:", key: "g1", answer: ["360 345", "360345", "364 503", "364503"] },
      { label: "Số thứ hai:", key: "g2", answer: ["453 603", "453603", "450 336", "450336"] }
    ],
    solutionSteps: [
      "Ghép các tấm thẻ 36, 03, 45 thành số có 6 chữ số (không đứng đầu bằng 03), ví dụ: 360 345, 364 503, 453 603, 450 336."
    ],
    finalAnswer: "360 345; 364 503; 453 603; 450 336"
  },

  // =========================================================================
  // BÀI 11. HÀNG VÀ LỚP (Trang 39 - 42)
  // =========================================================================
  {
    id: "b11-t1-c1",
    bai: 11,
    baiTitle: "Bài 11. Hàng và lớp",
    tiet: "Tiết 1",
    page: 39,
    soCau: "Câu 1",
    type: "table_fill",
    prompt: "1. Số ? Hoàn thành bảng hàng và lớp (trang 39).",
    tableSpec: {
      headers: ["Viết số", "Hàng trăm nghìn", "Hàng chục nghìn", "Hàng nghìn", "Hàng trăm", "Hàng chục", "Hàng đơn vị"],
      rows: [
        { fixed: ["373 181", null, null, null, null, null, null], inputs: [
          { col: 1, key: "r1_1", placeholder: "" }, { col: 2, key: "r1_2", placeholder: "" }, { col: 3, key: "r1_3", placeholder: "" },
          { col: 4, key: "r1_4", placeholder: "" }, { col: 5, key: "r1_5", placeholder: "" }, { col: 6, key: "r1_6", placeholder: "" }
        ]},
        { fixed: [null, "6", "8", "3", "7", "8", "0"], inputs: [{ col: 0, key: "r2_viet", placeholder: "" }] },
        { fixed: [null, "2", "7", "0", "0", "5", "5"], inputs: [{ col: 0, key: "r3_viet", placeholder: "" }] },
        { fixed: ["95 841", null, null, null, null, null, null], inputs: [
          { col: 1, key: "r4_1", placeholder: "" }, { col: 2, key: "r4_2", placeholder: "" }, { col: 3, key: "r4_3", placeholder: "" },
          { col: 4, key: "r4_4", placeholder: "" }, { col: 5, key: "r4_5", placeholder: "" }, { col: 6, key: "r4_6", placeholder: "" }
        ]}
      ]
    },
    answers: {
      r1_1: ["3"], r1_2: ["7"], r1_3: ["3"], r1_4: ["1"], r1_5: ["8"], r1_6: ["1"],
      r2_viet: ["683 780", "683780"],
      r3_viet: ["270 055", "270055"],
      r4_1: ["", "-", "0"], r4_2: ["9"], r4_3: ["5"], r4_4: ["8"], r4_5: ["4"], r4_6: ["1"]
    },
    solutionSteps: [
      "373 181: hàng trăm nghìn 3, chục nghìn 7, nghìn 3, trăm 1, chục 8, đơn vị 1.",
      "683 780; 270 055.",
      "95 841: hàng trăm nghìn để trống, chục nghìn 9, nghìn 5, trăm 8, chục 4, đơn vị 1."
    ],
    finalAnswer: "373 181; 683 780; 270 055; 95 841"
  },
  {
    id: "b11-t1-c2",
    bai: 11,
    baiTitle: "Bài 11. Hàng và lớp",
    tiet: "Tiết 1",
    page: 39,
    soCau: "Câu 2",
    type: "mcq",
    prompt: "2. Khoanh vào chữ đặt trước câu trả lời đúng. Trong các số 28 351, 476 383, 3 000, 333, số nào có chữ số 3 thuộc lớp nghìn?",
    options: ["A. 28 351", "B. 476 383", "C. 3 000", "D. 333"],
    answer: "C",
    solutionSteps: [
      "Số 3 000 có chữ số 3 ở hàng nghìn (thuộc lớp nghìn)."
    ],
    finalAnswer: "C. 3 000"
  },
  {
    id: "b11-t1-c3",
    bai: 11,
    baiTitle: "Bài 11. Hàng và lớp",
    tiet: "Tiết 1",
    page: 39,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Viết giá trị của chữ số được gạch chân trong mỗi số ở bảng sau (theo mẫu: 90 944 -> 90; các số còn lại trên trang 39: 73 491, 376 155, 884 325, 461 353).",
    subQuestions: [
      { label: "73 491 (chữ số 3):", key: "v1", answer: ["3 000", "3000"] },
      { label: "376 155 (chữ số 3):", key: "v2", answer: ["300 000", "300000"] },
      { label: "884 325 (chữ số 3):", key: "v3", answer: ["300"] },
      { label: "461 353 (chữ số 3 cuối):", key: "v4", answer: ["3"] }
    ],
    solutionSteps: [
      "Giá trị theo từng hàng: 3 000; 300 000; 300; 3."
    ],
    finalAnswer: "3 000; 300 000; 300; 3"
  },
  {
    id: "b11-t1-c4",
    bai: 11,
    baiTitle: "Bài 11. Hàng và lớp",
    tiet: "Tiết 1",
    page: 39,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Viết số thích hợp vào chỗ chấm.",
    subQuestions: [
      { label: "a) 736 831 = 700 000 + ... + 6 000 + ... + 30 + 1 (chục nghìn):", key: "a1", answer: ["30 000", "30000"] },
      { label: "a) phần trăm:", key: "a2", answer: ["800"] },
      { label: "b) 41 364 = ... + ... + 300 + 60 + ... (chục nghìn):", key: "b1", answer: ["40 000", "40000"] },
      { label: "b) phần nghìn:", key: "b2", answer: ["1 000", "1000"] },
      { label: "b) phần đơn vị:", key: "b3", answer: ["4"] },
      { label: "c) 376 353 = ... + ... + 300 + ... + ... (trăm nghìn):", key: "c1", answer: ["300 000", "300000"] },
      { label: "c) phần chục nghìn:", key: "c2", answer: ["70 000", "70000"] },
      { label: "c) phần nghìn:", key: "c3", answer: ["6 000", "6000"] },
      { label: "c) phần chục:", key: "c4", answer: ["50"] },
      { label: "c) phần đơn vị:", key: "c5", answer: ["3"] }
    ],
    solutionSteps: [
      "a) 30 000 và 800.",
      "b) 40 000; 1 000 và 4.",
      "c) 300 000; 70 000; 6 000; 50 và 3."
    ],
    finalAnswer: "a) 30 000; 800; b) 40 000; 1 000; 4; c) 300 000; 70 000; 6 000; 50; 3"
  },
  {
    id: "b11-t1-c5",
    bai: 11,
    baiTitle: "Bài 11. Hàng và lớp",
    tiet: "Tiết 1",
    page: 40,
    soCau: "Câu 5",
    type: "fill_list",
    prompt: "5. Viết số thích hợp vào chỗ chấm. Dùng các tấm thẻ (16, 45, 23), ghép được một số có sáu chữ số sao cho lớp nghìn không chứa chữ số 4 và lớp đơn vị không chứa chữ số 3. Số đó là ...",
    subQuestions: [
      { label: "Số ghép được:", key: "ans", answer: ["162 345", "162345"] }
    ],
    solutionSteps: [
      "Lớp nghìn không chứa chữ số 4 (không dùng thẻ 45 làm lớp nghìn) và lớp đơn vị không chứa chữ số 3 (không dùng thẻ 23 làm lớp đơn vị): ghép thẻ 16 (hoặc 23) ở lớp nghìn và thẻ 45 (hoặc 16) ở lớp đơn vị, ví dụ 162 345."
    ],
    finalAnswer: "162 345"
  },
  {
    id: "b11-t2-c1",
    bai: 11,
    baiTitle: "Bài 11. Hàng và lớp",
    tiet: "Tiết 2",
    page: 40,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Số ? (Điền số vào chỗ chấm a, b trang 40).",
    subQuestions: [
      { label: "a) Sau 1 000 000 (10 triệu):", key: "a", answer: ["10 000 000", "10000000"] },
      { label: "b) Sau 100 000 000 (200 triệu):", key: "b", answer: ["200 000 000", "200000000"] }
    ],
    solutionSteps: [
      "a) 10 000 000; b) 200 000 000."
    ],
    finalAnswer: "10 000 000; 200 000 000"
  },
  {
    id: "b11-t2-c2",
    bai: 11,
    baiTitle: "Bài 11. Hàng và lớp",
    tiet: "Tiết 2",
    page: 40,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Số ? Viết số thích hợp bên cạnh cách đọc (trang 40).",
    subQuestions: [
      { label: "Bảy trăm mười sáu triệu:", key: "s1", answer: ["716 000 000", "716000000"] },
      { label: "Chín triệu:", key: "s2", answer: ["9 000 000", "9000000"] },
      { label: "Tám trăm linh tư triệu:", key: "s3", answer: ["804 000 000", "804000000"] }
    ],
    solutionSteps: [
      "716 000 000; 9 000 000; 804 000 000."
    ],
    finalAnswer: "716 000 000; 9 000 000; 804 000 000"
  },
  {
    id: "b11-t2-c3",
    bai: 11,
    baiTitle: "Bài 11. Hàng và lớp",
    tiet: "Tiết 2",
    page: 41,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Viết số thích hợp vào chỗ trống (theo mẫu trên bàn tính trang 41: hình 1 là 300 000 000).",
    subQuestions: [
      { label: "Hình 2 (3 hạt ở hàng chục triệu):", key: "h2", answer: ["30 000 000", "30000000"] },
      { label: "Hình 3 (4 hạt ở hàng trăm triệu, 2 hạt ở hàng triệu):", key: "h3", answer: ["402 000 000", "402000000"] },
      { label: "Hình 4 (3 hạt ở hàng trăm triệu, 1 hạt ở hàng chục triệu, 4 hạt ở hàng triệu):", key: "h4", answer: ["314 000 000", "314000000"] }
    ],
    solutionSteps: [
      "Hình 2: 30 000 000; Hình 3: 402 000 000; Hình 4: 314 000 000."
    ],
    finalAnswer: "30 000 000; 402 000 000; 314 000 000"
  },
  {
    id: "b11-t2-c4",
    bai: 11,
    baiTitle: "Bài 11. Hàng và lớp",
    tiet: "Tiết 2",
    page: 41,
    soCau: "Câu 4",
    type: "mcq",
    prompt: "4. Khoanh vào chữ đặt trước câu trả lời đúng. Trong các số 235 038, 400 000 000, 2 000 000, 2 222, số nào có chữ số 2 thuộc lớp triệu?",
    options: ["A. 235 038", "B. 400 000 000", "C. 2 000 000", "D. 2 222"],
    answer: "C",
    solutionSteps: [
      "Số 2 000 000 có chữ số 2 ở hàng triệu (thuộc lớp triệu)."
    ],
    finalAnswer: "C. 2 000 000"
  },
  {
    id: "b11-t3-c1",
    bai: 11,
    baiTitle: "Bài 11. Hàng và lớp",
    tiet: "Tiết 3",
    page: 41,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Viết giá trị của chữ số được gạch chân trong mỗi số ở bảng sau (trang 41: 473 183, 837 848, 7 000 000, 42 073).",
    subQuestions: [
      { label: "473 183 (chữ số 3):", key: "v1", answer: ["3 000", "3000"] },
      { label: "837 848 (chữ số 3):", key: "v2", answer: ["30 000 000", "30000000"] },
      { label: "7 000 000 (chữ số 7):", key: "v3", answer: ["7 000 000", "7000000"] },
      { label: "42 073 (chữ số 7):", key: "v4", answer: ["70"] }
    ],
    solutionSteps: [
      "3 000; 30 000 000; 7 000 000; 70."
    ],
    finalAnswer: "3 000; 30 000 000; 7 000 000; 70"
  },
  {
    id: "b11-t3-c2",
    bai: 11,
    baiTitle: "Bài 11. Hàng và lớp",
    tiet: "Tiết 3",
    page: 42,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Viết số thích hợp vào ô trống (trang 42).",
    subQuestions: [
      { label: "Ba trăm triệu:", key: "s1", answer: ["300 000 000", "300000000"] },
      { label: "Bảy trăm mười hai nghìn:", key: "s2", answer: ["712 000", "712000"] },
      { label: "Một nghìn bảy trăm tám mươi ba:", key: "s3", answer: ["1 783", "1783"] },
      { label: "Hai trăm mười một triệu:", key: "s4", answer: ["211 000 000", "211000000"] }
    ],
    solutionSteps: [
      "300 000 000; 712 000; 1 783; 211 000 000."
    ],
    finalAnswer: "300 000 000; 712 000; 1 783; 211 000 000"
  },
  {
    id: "b11-t3-c3",
    bai: 11,
    baiTitle: "Bài 11. Hàng và lớp",
    tiet: "Tiết 3",
    page: 42,
    soCau: "Câu 3",
    type: "mcq",
    prompt: "3. Khoanh vào chữ đặt trước câu trả lời đúng. Trong các số 333 222, 371 398, 993 377, 111 385, số nào có các chữ số thuộc lớp nghìn giống nhau và các chữ số thuộc lớp đơn vị khác nhau?",
    options: ["A. 333 222", "B. 371 398", "C. 993 377", "D. 111 385"],
    answer: "D",
    solutionSteps: [
      "Số 111 385 có lớp nghìn là 111 (các chữ số 1 giống nhau) và lớp đơn vị là 385 (các chữ số 3, 8, 5 khác nhau)."
    ],
    finalAnswer: "D. 111 385"
  },
  {
    id: "b11-t3-c4",
    bai: 11,
    baiTitle: "Bài 11. Hàng và lớp",
    tiet: "Tiết 3",
    page: 42,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Viết (theo mẫu).",
    subQuestions: [
      { label: "a) 93 160 =", key: "a", answer: ["90 000 + 3 000 + 100 + 60", "90000+3000+100+60"] },
      { label: "b) 556 371 =", key: "b", answer: ["500 000 + 50 000 + 6 000 + 300 + 70 + 1", "500000+50000+6000+300+70+1"] },
      { label: "c) 478 163 =", key: "c", answer: ["400 000 + 70 000 + 8 000 + 100 + 60 + 3", "400000+70000+8000+100+60+3"] }
    ],
    solutionSteps: [
      "a) 90 000 + 3 000 + 100 + 60.",
      "b) 500 000 + 50 000 + 6 000 + 300 + 70 + 1.",
      "c) 400 000 + 70 000 + 8 000 + 100 + 60 + 3."
    ],
    finalAnswer: "a) 90 000 + 3 000 + 100 + 60; b) 500 000 + 50 000 + 6 000 + 300 + 70 + 1; c) 400 000 + 70 000 + 8 000 + 100 + 60 + 3"
  },
  {
    id: "b11-t3-c5",
    bai: 11,
    baiTitle: "Bài 11. Hàng và lớp",
    tiet: "Tiết 3",
    page: 42,
    soCau: "Câu 5",
    type: "fill_list",
    prompt: "5. Viết tiếp vào chỗ chấm cho thích hợp. Cho dãy các chữ số 8 5 7 2 5 3 1 7. Xoá 2 chữ số trong dãy trên thu được số có sáu chữ số thoả mãn đồng thời các điều kiện: Các chữ số khác nhau; Chữ số 7 ở lớp đơn vị; Chữ số 5 không ở hàng nghìn. Vậy số đó là:",
    subQuestions: [
      { label: "Số có sáu chữ số:", key: "ans", answer: ["852 317", "852317"] }
    ],
    solutionSteps: [
      "Xoá một chữ số 5 và một chữ số 7 (ở lớp nghìn), giữ lại 8 5 2 3 1 7: các chữ số 8, 5, 2, 3, 1, 7 khác nhau; chữ số 7 ở lớp đơn vị; chữ số 5 ở hàng chục nghìn (không ở hàng nghìn)."
    ],
    finalAnswer: "852 317"
  },

  // =========================================================================
  // BÀI 12. CÁC SỐ TRONG PHẠM VI LỚP TRIỆU (Trang 43 - 46)
  // =========================================================================
  {
    id: "b12-t1-c1",
    bai: 12,
    baiTitle: "Bài 12. Các số trong phạm vi lớp triệu",
    tiet: "Tiết 1",
    page: 43,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Viết tiếp vào chỗ chấm cho thích hợp. Nam quay vòng quay (trang 43: 14 021 993, 1 000 000 000, 20 222 021, 200 000 000, 483 000 000). Các sự kiện có thể xảy ra là: Nam quay vào vùng ghi số 1 000 000 000; và các số còn lại trên vòng quay.",
    subQuestions: [
      { label: "Số thứ hai trên vòng quay (theo chiều kim đồng hồ):", key: "s2", answer: ["20 222 021", "20222021"] },
      { label: "Số thứ ba trên vòng quay:", key: "s3", answer: ["200 000 000", "200000000"] },
      { label: "Số thứ tư trên vòng quay:", key: "s4", answer: ["483 000 000", "483000000"] },
      { label: "Số thứ năm trên vòng quay:", key: "s5", answer: ["14 021 993", "14021993"] }
    ],
    solutionSteps: [
      "Các vùng ghi số trên vòng quay gồm: 1 000 000 000; 20 222 021; 200 000 000; 483 000 000; 14 021 993."
    ],
    finalAnswer: "20 222 021; 200 000 000; 483 000 000; 14 021 993"
  },
  {
    id: "b12-t1-c2",
    bai: 12,
    baiTitle: "Bài 12. Các số trong phạm vi lớp triệu",
    tiet: "Tiết 1",
    page: 43,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Viết (theo mẫu).",
    subQuestions: [
      { label: "a) 380 008 574 =", key: "a", answer: ["300 000 000 + 80 000 000 + 8 000 + 500 + 70 + 4", "300000000+80000000+8000+500+70+4"] },
      { label: "b) 34 062 508 =", key: "b", answer: ["30 000 000 + 4 000 000 + 60 000 + 2 000 + 500 + 8", "30000000+4000000+60000+2000+500+8"] },
      { label: "c) 700 825 092 =", key: "c", answer: ["700 000 000 + 800 000 + 20 000 + 5 000 + 90 + 2", "700000000+800000+20000+5000+90+2"] }
    ],
    solutionSteps: [
      "a) 300 000 000 + 80 000 000 + 8 000 + 500 + 70 + 4.",
      "b) 30 000 000 + 4 000 000 + 60 000 + 2 000 + 500 + 8.",
      "c) 700 000 000 + 800 000 + 20 000 + 5 000 + 90 + 2."
    ],
    finalAnswer: "a) 300 000 000 + 80 000 000 + 8 000 + 500 + 70 + 4; b) 30 000 000 + 4 000 000 + 60 000 + 2 000 + 500 + 8; c) 700 000 000 + 800 000 + 20 000 + 5 000 + 90 + 2"
  },
  {
    id: "b12-t1-c3",
    bai: 12,
    baiTitle: "Bài 12. Các số trong phạm vi lớp triệu",
    tiet: "Tiết 1",
    page: 43,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Viết vào chỗ chấm cho thích hợp (theo mẫu trên trang 43: 58 319 911; 8 499 009; 516 800 153).",
    subQuestions: [
      { label: "58 319 911 (hàng và lớp):", key: "s1", answer: ["hang trieu, lop trieu", "triệu, lớp triệu", "hang trieu lop trieu"] },
      { label: "8 499 009 (hàng và lớp):", key: "s2", answer: ["hang chuc nghin, lop nghin", "chục nghìn, lớp nghìn", "hang chuc nghin lop nghin"] },
      { label: "516 800 153 (hàng và lớp):", key: "s3", answer: ["hang tram nghin, lop nghin", "trăm nghìn, lớp nghìn", "hang tram nghin lop nghin"] }
    ],
    solutionSteps: [
      "58 319 911: hàng triệu, lớp triệu.",
      "8 499 009: hàng chục nghìn, lớp nghìn.",
      "516 800 153: hàng trăm nghìn, lớp nghìn."
    ],
    finalAnswer: "hàng triệu, lớp triệu; hàng chục nghìn, lớp nghìn; hàng trăm nghìn, lớp nghìn"
  },
  {
    id: "b12-t1-c4",
    bai: 12,
    baiTitle: "Bài 12. Các số trong phạm vi lớp triệu",
    tiet: "Tiết 1",
    page: 44,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Viết giá trị của chữ số được gạch chân trong mỗi số ở bảng sau (trang 44).",
    subQuestions: [
      { label: "847 177 389:", key: "v1", answer: ["7 000 000", "7000000"] },
      { label: "1 000 000 000:", key: "v2", answer: ["1 000 000 000", "1000000000"] },
      { label: "48 177 038:", key: "v3", answer: ["70 000", "70000"] },
      { label: "181 930 119:", key: "v4", answer: ["900 000", "900000"] }
    ],
    solutionSteps: [
      "7 000 000; 1 000 000 000; 70 000; 900 000."
    ],
    finalAnswer: "7 000 000; 1 000 000 000; 70 000; 900 000"
  },
  {
    id: "b12-t2-c1",
    bai: 12,
    baiTitle: "Bài 12. Các số trong phạm vi lớp triệu",
    tiet: "Tiết 2",
    page: 44,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Đ, S? Số 39 064 178 có:",
    subQuestions: [
      { label: "a) Chữ số 3 thuộc lớp triệu (Đ/S):", key: "a", answer: ["D", "Đ", "dung"] },
      { label: "b) Chữ số 1 thuộc lớp đơn vị (Đ/S):", key: "b", answer: ["D", "Đ", "dung"] },
      { label: "c) Chữ số 6 ở hàng nghìn (Đ/S):", key: "c", answer: ["S", "sai"] },
      { label: "d) Chữ số 9 ở hàng triệu (Đ/S):", key: "d", answer: ["D", "Đ", "dung"] }
    ],
    solutionSteps: [
      "a) Đ; b) Đ; c) S (chữ số 6 ở hàng chục nghìn); d) Đ."
    ],
    finalAnswer: "a) Đ; b) Đ; c) S; d) Đ"
  },
  {
    id: "b12-t2-c2",
    bai: 12,
    baiTitle: "Bài 12. Các số trong phạm vi lớp triệu",
    tiet: "Tiết 2",
    page: 44,
    soCau: "Câu 2",
    type: "table_fill",
    prompt: "2. Số ? Hoàn thành bảng hàng và lớp (trang 44).",
    tableSpec: {
      headers: ["Số", "Hàng trăm triệu", "Hàng chục triệu", "Hàng triệu", "Hàng trăm nghìn", "Hàng chục nghìn", "Hàng nghìn", "Hàng trăm", "Hàng chục", "Hàng đơn vị"],
      rows: [
        { fixed: ["18 387 983", null, null, null, null, null, null, null, null, null], inputs: [
          { col: 1, key: "r1_1", placeholder: "" }, { col: 2, key: "r1_2", placeholder: "" }, { col: 3, key: "r1_3", placeholder: "" },
          { col: 4, key: "r1_4", placeholder: "" }, { col: 5, key: "r1_5", placeholder: "" }, { col: 6, key: "r1_6", placeholder: "" },
          { col: 7, key: "r1_7", placeholder: "" }, { col: 8, key: "r1_8", placeholder: "" }, { col: 9, key: "r1_9", placeholder: "" }
        ]},
        { fixed: [null, null, "5", "8", "0", "0", "6", "6", "0", "8"], inputs: [{ col: 0, key: "r2_so", placeholder: "" }] },
        { fixed: ["109 387 198", null, null, null, null, null, null, null, null, null], inputs: [
          { col: 1, key: "r3_1", placeholder: "" }, { col: 2, key: "r3_2", placeholder: "" }, { col: 3, key: "r3_3", placeholder: "" },
          { col: 4, key: "r3_4", placeholder: "" }, { col: 5, key: "r3_5", placeholder: "" }, { col: 6, key: "r3_6", placeholder: "" },
          { col: 7, key: "r3_7", placeholder: "" }, { col: 8, key: "r3_8", placeholder: "" }, { col: 9, key: "r3_9", placeholder: "" }
        ]},
        { fixed: [null, "8", "0", "0", "0", "5", "8", "1", "1", "7"], inputs: [{ col: 0, key: "r4_so", placeholder: "" }] }
      ]
    },
    answers: {
      r1_1: ["", "-", "0"], r1_2: ["1"], r1_3: ["8"], r1_4: ["3"], r1_5: ["8"], r1_6: ["7"], r1_7: ["9"], r1_8: ["8"], r1_9: ["3"],
      r2_so: ["58 006 608", "58006608"],
      r3_1: ["1"], r3_2: ["0"], r3_3: ["9"], r3_4: ["3"], r3_5: ["8"], r3_6: ["7"], r3_7: ["1"], r3_8: ["9"], r3_9: ["8"],
      r4_so: ["800 058 117", "800058117"]
    },
    solutionSteps: [
      "18 387 983; 58 006 608; 109 387 198; 800 058 117."
    ],
    finalAnswer: "18 387 983; 58 006 608; 109 387 198; 800 058 117"
  },
  {
    id: "b12-t2-c3",
    bai: 12,
    baiTitle: "Bài 12. Các số trong phạm vi lớp triệu",
    tiet: "Tiết 2",
    page: 44,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Số ? (Dãy số trang 44: 300 000 000; 400 000 000; ...; 600 000 000; ...; 800 000 000; 900 000 000).",
    subQuestions: [
      { label: "Số sau 400 000 000:", key: "s1", answer: ["500 000 000", "500000000"] },
      { label: "Số sau 600 000 000:", key: "s2", answer: ["700 000 000", "700000000"] }
    ],
    solutionSteps: [
      "Đếm thêm 100 000 000: 500 000 000 và 700 000 000."
    ],
    finalAnswer: "500 000 000; 700 000 000"
  },
  {
    id: "b12-t2-c4",
    bai: 12,
    baiTitle: "Bài 12. Các số trong phạm vi lớp triệu",
    tiet: "Tiết 2",
    page: 45,
    soCau: "Câu 4",
    type: "mcq",
    prompt: "4. Khoanh vào chữ đặt trước câu trả lời đúng. Trong các số 738 038 398, 7 488 000, 10 874 555, 8 000 000, số nào thoả mãn đồng thời các điều kiện: Chữ số 8 ở lớp triệu; Lớp nghìn không chứa chữ số 3; Các chữ số ở lớp đơn vị bằng nhau?",
    options: ["A. 738 038 398", "B. 7 488 000", "C. 10 874 555", "D. 8 000 000"],
    answer: "C",
    solutionSteps: [
      "Số 10 874 555 có chữ số 8 ở lớp triệu, lớp nghìn là 874 (không chứa chữ số 3) và lớp đơn vị là 555 (các chữ số bằng nhau)."
    ],
    finalAnswer: "C. 10 874 555"
  },
  {
    id: "b12-t2-c5",
    bai: 12,
    baiTitle: "Bài 12. Các số trong phạm vi lớp triệu",
    tiet: "Tiết 2",
    page: 45,
    soCau: "Câu 5",
    type: "fill_list",
    prompt: "5. Viết tiếp vào chỗ chấm cho thích hợp.",
    subQuestions: [
      { label: "a) Số lớn nhất có sáu chữ số là:", key: "a", answer: ["999 999", "999999"] },
      { label: "b) Số liền sau của số 999 999 999 là:", key: "b", answer: ["1 000 000 000", "1000000000"] },
      { label: "c) Số bé nhất có chín chữ số là:", key: "c", answer: ["100 000 000", "100000000"] }
    ],
    solutionSteps: [
      "a) 999 999; b) 1 000 000 000; c) 100 000 000."
    ],
    finalAnswer: "a) 999 999; b) 1 000 000 000; c) 100 000 000"
  },
  {
    id: "b12-t3-c1",
    bai: 12,
    baiTitle: "Bài 12. Các số trong phạm vi lớp triệu",
    tiet: "Tiết 3",
    page: 45,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Viết số thích hợp vào chỗ trống (theo mẫu trên trang 45: 372 100 425; và 3 hình biểu diễn lớp triệu, lớp nghìn, lớp đơn vị).",
    subQuestions: [
      { label: "Hình 1 (lớp triệu: 4; lớp nghìn: 444; lớp đơn vị: 532):", key: "h1", answer: ["4 444 532", "4444532"] },
      { label: "Hình 2 (lớp triệu: 900; lớp nghìn: 000; lớp đơn vị: 000):", key: "h2", answer: ["900 000 000", "900000000"] },
      { label: "Hình 3 (lớp triệu: 356; lớp nghìn: 231; lớp đơn vị: 000):", key: "h3", answer: ["356 231 000", "356231000"] }
    ],
    solutionSteps: [
      "Hình 1: 4 444 532; Hình 2: 900 000 000; Hình 3: 356 231 000."
    ],
    finalAnswer: "4 444 532; 900 000 000; 356 231 000"
  },
  {
    id: "b12-t3-c2",
    bai: 12,
    baiTitle: "Bài 12. Các số trong phạm vi lớp triệu",
    tiet: "Tiết 3",
    page: 46,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Viết tiếp vào chỗ chấm cho thích hợp. Mỗi chữ số được gạch chân dưới đây thuộc hàng nào, lớp nào? (783 176 330; 83 177 334; 900 331 256; 117 381 088).",
    subQuestions: [
      { label: "783 176 330:", key: "s1", answer: ["hang trieu, lop trieu", "triệu, lớp triệu"] },
      { label: "83 177 334:", key: "s2", answer: ["hang nghin, lop nghin", "nghìn, lớp nghìn"] },
      { label: "900 331 256:", key: "s3", answer: ["hang tram nghin, lop nghin", "trăm nghìn, lớp nghìn"] },
      { label: "117 381 088:", key: "s4", answer: ["hang chuc, lop don vi", "chục, lớp đơn vị"] }
    ],
    solutionSteps: [
      "783 176 330: hàng triệu, lớp triệu; 83 177 334: hàng nghìn, lớp nghìn; 900 331 256: hàng trăm nghìn, lớp nghìn; 117 381 088: hàng chục, lớp đơn vị."
    ],
    finalAnswer: "hàng triệu, lớp triệu; hàng nghìn, lớp nghìn; hàng trăm nghìn, lớp nghìn; hàng chục, lớp đơn vị"
  },
  {
    id: "b12-t3-c3",
    bai: 12,
    baiTitle: "Bài 12. Các số trong phạm vi lớp triệu",
    tiet: "Tiết 3",
    page: 46,
    soCau: "Câu 3",
    type: "mcq",
    prompt: "3. Khoanh vào chữ đặt trước câu trả lời đúng. Trong các số 123 456 789, 1 234 567, 210 987 543, 987 654 321, số nào thoả mãn đồng thời các điều kiện: Có các chữ số khác nhau; Lớp triệu không chứa chữ số 9; Lớp nghìn không chứa chữ số 5?",
    options: ["A. 123 456 789", "B. 1 234 567", "C. 210 987 543", "D. 987 654 321"],
    answer: "A",
    solutionSteps: [
      "Số 123 456 789 có các chữ số khác nhau, lớp triệu là 123 (không chứa 9) và lớp nghìn là 456 (không chứa 5)."
    ],
    finalAnswer: "A. 123 456 789"
  },
  {
    id: "b12-t3-c4",
    bai: 12,
    baiTitle: "Bài 12. Các số trong phạm vi lớp triệu",
    tiet: "Tiết 3",
    page: 46,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Viết tiếp vào chỗ chấm cho thích hợp. Nam dùng các mảnh bìa (036, 720, 002) ghép được một số có chín chữ số. Vậy số Nam ghép được có thể là:",
    subQuestions: [
      { label: "Số có chín chữ số ghép được:", key: "ans", answer: ["720 036 002", "720036002", "720 002 036", "720002036"] }
    ],
    solutionSteps: [
      "Mảnh bìa đứng đầu lớp triệu không thể là 036 hay 002, nên bắt đầu bằng 720, ghép tiếp các mảnh còn lại được 720 036 002 (hoặc 720 002 036)."
    ],
    finalAnswer: "720 036 002"
  },

  // =========================================================================
  // BÀI 13. LÀM TRÒN SỐ ĐẾN HÀNG TRĂM NGHÌN (Trang 47 - 48)
  // =========================================================================
  {
    id: "b13-t1-c1",
    bai: 13,
    baiTitle: "Bài 13. Làm tròn số đến hàng trăm nghìn",
    tiet: "Tiết 1",
    page: 47,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Viết tiếp vào chỗ chấm cho thích hợp. Cho các số: 761 387 448; 83 198 371; 757 176 (trang 47).",
    subQuestions: [
      { label: "a) 761 387 448 (hàng và lớp):", key: "a1", answer: ["hang tram nghin, lop nghin", "trăm nghìn, lớp nghìn"] },
      { label: "a) 83 198 371 (hàng và lớp):", key: "a2", answer: ["hang chuc nghin, lop nghin", "chục nghìn, lớp nghìn"] },
      { label: "a) 757 176 (hàng và lớp):", key: "a3", answer: ["hang chuc nghin, lop nghin", "chục nghìn, lớp nghìn"] },
      { label: "b) Làm tròn 761 387 448 đến hàng trăm nghìn:", key: "b1", answer: ["761 400 000", "761400000"] },
      { label: "b) Làm tròn 83 198 371 đến hàng chục nghìn:", key: "b2", answer: ["83 200 000", "83200000"] },
      { label: "b) Làm tròn 757 176 đến hàng chục nghìn:", key: "b3", answer: ["760 000", "760000"] }
    ],
    solutionSteps: [
      "a) 761 387 448: hàng trăm nghìn, lớp nghìn; 83 198 371: hàng chục nghìn, lớp nghìn; 757 176: hàng chục nghìn, lớp nghìn.",
      "b) 761 400 000; 83 200 000; 760 000."
    ],
    finalAnswer: "a) hàng trăm nghìn, lớp nghìn; hàng chục nghìn, lớp nghìn; hàng chục nghìn, lớp nghìn; b) 761 400 000; 83 200 000; 760 000"
  },
  {
    id: "b13-t1-c2",
    bai: 13,
    baiTitle: "Bài 13. Làm tròn số đến hàng trăm nghìn",
    tiet: "Tiết 1",
    page: 47,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. a) Số 3 873 918 làm tròn đến hàng trăm nghìn thì được số nào? b) Nối số với số đó đã được làm tròn đến hàng trăm nghìn: 32 480 000; 32 610 000; 32 960 000 với 32 600 000; 33 000 000; 32 500 000.",
    subQuestions: [
      { label: "a) Làm tròn 3 873 918 đến hàng trăm nghìn:", key: "a", answer: ["3 900 000", "3900000", "C"] },
      { label: "b) 32 480 000 làm tròn đến hàng trăm nghìn:", key: "b1", answer: ["32 500 000", "32500000"] },
      { label: "b) 32 610 000 làm tròn đến hàng trăm nghìn:", key: "b2", answer: ["32 600 000", "32600000"] },
      { label: "b) 32 960 000 làm tròn đến hàng trăm nghìn:", key: "b3", answer: ["33 000 000", "33000000"] }
    ],
    solutionSteps: [
      "a) 3 873 918 có chữ số hàng chục nghìn là 7 ≥ 5 nên làm tròn thành 3 900 000.",
      "b) 32 480 000 -> 32 500 000; 32 610 000 -> 32 600 000; 32 960 000 -> 33 000 000."
    ],
    finalAnswer: "a) 3 900 000; b) 32 500 000; 32 600 000; 33 000 000"
  },
  {
    id: "b13-t1-c3",
    bai: 13,
    baiTitle: "Bài 13. Làm tròn số đến hàng trăm nghìn",
    tiet: "Tiết 1",
    page: 48,
    soCau: "Câu 3",
    type: "mcq",
    prompt: "3. Khoanh vào chữ đặt trước câu trả lời đúng. Bác Ba đi siêu thị mua đồ. Bác đã làm tròn số tiền chi tiêu đến hàng trăm nghìn thì số tiền đó khoảng 700 000 đồng. Hỏi số tiền nào dưới đây có thể là số tiền mà bác Ba đã chi tiêu?",
    options: ["A. 1 000 000 đồng", "B. 625 000 đồng", "C. 799 000 đồng", "D. 740 000 đồng"],
    answer: "D",
    solutionSteps: [
      "Số 740 000 có chữ số hàng chục nghìn là 4 < 5 nên khi làm tròn đến hàng trăm nghìn được 700 000 đồng."
    ],
    finalAnswer: "D. 740 000 đồng"
  },
  {
    id: "b13-t1-c4",
    bai: 13,
    baiTitle: "Bài 13. Làm tròn số đến hàng trăm nghìn",
    tiet: "Tiết 1",
    page: 48,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Xác định vị trí tương đối của các số trên tia số cho trước (mỗi vạch chia cách nhau 100 000, trang 48). Cho biết mỗi số nằm gần số tròn trăm nghìn nào hơn?",
    subQuestions: [
      { label: "a) 1 716 000 gần số tròn trăm nghìn nào hơn:", key: "a", answer: ["1 700 000", "1700000"] },
      { label: "b) 4 399 000 gần số tròn trăm nghìn nào hơn:", key: "b", answer: ["4 400 000", "4400000"] }
    ],
    solutionSteps: [
      "a) 1 716 000 nằm giữa 1 700 000 và 1 800 000, gần 1 700 000 hơn.",
      "b) 4 399 000 nằm giữa 4 300 000 và 4 400 000, gần 4 400 000 hơn."
    ],
    finalAnswer: "a) 1 700 000; b) 4 400 000"
  },
  {
    id: "b13-t1-c5",
    bai: 13,
    baiTitle: "Bài 13. Làm tròn số đến hàng trăm nghìn",
    tiet: "Tiết 1",
    page: 48,
    soCau: "Câu 5",
    type: "table_fill",
    prompt: "5. Viết số thích hợp vào ô trống. Làm tròn số dân của các huyện trong một tỉnh đến hàng trăm nghìn (trang 48).",
    tableSpec: {
      headers: ["Huyện", "A", "B", "C", "D"],
      rows: [
        { fixed: ["Số dân (người)", "298 177", "400 298", "120 398", "170 092"], inputs: [] },
        { fixed: ["Làm tròn", null, null, null, null], inputs: [
          { col: 1, key: "a", placeholder: "" },
          { col: 2, key: "b", placeholder: "" },
          { col: 3, key: "c", placeholder: "" },
          { col: 4, key: "d", placeholder: "" }
        ]}
      ]
    },
    answers: {
      a: ["300 000", "300000"],
      b: ["400 000", "400000"],
      c: ["100 000", "100000"],
      d: ["200 000", "200000"]
    },
    solutionSteps: [
      "298 177 -> 300 000; 400 298 -> 400 000; 120 398 -> 100 000; 170 092 -> 200 000."
    ],
    finalAnswer: "300 000; 400 000; 100 000; 200 000"
  },

  // =========================================================================
  // BÀI 14. SO SÁNH CÁC SỐ CÓ NHIỀU CHỮ SỐ (Trang 49 - 50)
  // =========================================================================
  {
    id: "b14-t1-c1",
    bai: 14,
    baiTitle: "Bài 14. So sánh các số có nhiều chữ số",
    tiet: "Tiết 1",
    page: 49,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Đ, S?",
    subQuestions: [
      { label: "a) 16 726 000 = 16 726 (Đ/S):", key: "a", answer: ["S", "sai"] },
      { label: "b) 17 000 000 = 10 000 000 + 7 000 000 (Đ/S):", key: "b", answer: ["D", "Đ", "dung"] },
      { label: "c) 187 281 399 < 200 000 000 (Đ/S):", key: "c", answer: ["D", "Đ", "dung"] },
      { label: "d) 1 007 000 > 7 001 000 (Đ/S):", key: "d", answer: ["S", "sai"] }
    ],
    solutionSteps: [
      "a) S; b) Đ; c) Đ; d) S."
    ],
    finalAnswer: "a) S; b) Đ; c) Đ; d) S"
  },
  {
    id: "b14-t1-c2",
    bai: 14,
    baiTitle: "Bài 14. So sánh các số có nhiều chữ số",
    tiet: "Tiết 1",
    page: 49,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. >; <; = ?",
    subQuestions: [
      { label: "17 837 881 ... 17 937 881:", key: "c1", answer: ["<"] },
      { label: "410 039 339 ... 399 999 999:", key: "c2", answer: [">"] },
      { label: "40 200 000 ... 40 + 200 000:", key: "c3", answer: [">"] },
      { label: "780 000 000 ... 700 000 000 + 80 000 000:", key: "c4", answer: ["="] }
    ],
    solutionSteps: [
      "17 837 881 < 17 937 881; 410 039 339 > 399 999 999; 40 200 000 > 200 040; 780 000 000 = 780 000 000."
    ],
    finalAnswer: "<; >; >; ="
  },
  {
    id: "b14-t1-c3",
    bai: 14,
    baiTitle: "Bài 14. So sánh các số có nhiều chữ số",
    tiet: "Tiết 1",
    page: 49,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Viết số lớn hơn trong mỗi cặp số sau.",
    subQuestions: [
      { label: "Cặp 1 (9 999 999 và 10 000 000):", key: "p1", answer: ["10 000 000", "10000000"] },
      { label: "Cặp 2 (999 999 990 và 99 999 999):", key: "p2", answer: ["999 999 990", "999999990"] },
      { label: "Cặp 3 (81 716 771 và 81 761 771):", key: "p3", answer: ["81 761 771", "81761771"] },
      { label: "Cặp 4 (376 727 119 và 187 177 918):", key: "p4", answer: ["376 727 119", "376727119"] }
    ],
    solutionSteps: [
      "10 000 000; 999 999 990; 81 761 771; 376 727 119."
    ],
    finalAnswer: "10 000 000; 999 999 990; 81 761 771; 376 727 119"
  },
  {
    id: "b14-t1-c4",
    bai: 14,
    baiTitle: "Bài 14. So sánh các số có nhiều chữ số",
    tiet: "Tiết 1",
    page: 49,
    soCau: "Câu 4",
    type: "word_problem",
    prompt: "4. Công ty A cung cấp dịch vụ du lịch với giá 18 500 000 đồng. Công ty B cung cấp dịch vụ du lịch tương tự với giá 15 999 000 đồng. Hỏi giá dịch vụ du lịch của công ty nào rẻ hơn và rẻ hơn bao nhiêu tiền?",
    unitHint: "đồng",
    answers: ["2 501 000", "2501000"],
    solutionSteps: [
      "Vì 15 999 000 < 18 500 000 nên giá dịch vụ của công ty B rẻ hơn.",
      "Giá dịch vụ của công ty B rẻ hơn số tiền là: 18 500 000 - 15 999 000 = 2 501 000 (đồng)."
    ],
    finalAnswer: "Công ty B; 2 501 000 đồng"
  },
  {
    id: "b14-t2-c1",
    bai: 14,
    baiTitle: "Bài 14. So sánh các số có nhiều chữ số",
    tiet: "Tiết 2",
    page: 50,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Cho các số: 198 837 881, 983 918, 8 000 281, 80 000 281. Viết các số đã cho theo thứ tự:",
    subQuestions: [
      { label: "a) Từ lớn đến bé (số 1):", key: "a1", answer: ["198 837 881", "198837881"] },
      { label: "a) Từ lớn đến bé (số 2):", key: "a2", answer: ["80 000 281", "80000281"] },
      { label: "a) Từ lớn đến bé (số 3):", key: "a3", answer: ["8 000 281", "8000281"] },
      { label: "a) Từ lớn đến bé (số 4):", key: "a4", answer: ["983 918", "983918"] },
      { label: "b) Từ bé đến lớn (số 1):", key: "b1", answer: ["983 918", "983918"] },
      { label: "b) Từ bé đến lớn (số 2):", key: "b2", answer: ["8 000 281", "8000281"] },
      { label: "b) Từ bé đến lớn (số 3):", key: "b3", answer: ["80 000 281", "80000281"] },
      { label: "b) Từ bé đến lớn (số 4):", key: "b4", answer: ["198 837 881", "198837881"] }
    ],
    solutionSteps: [
      "a) Từ lớn đến bé: 198 837 881; 80 000 281; 8 000 281; 983 918.",
      "b) Từ bé đến lớn: 983 918; 8 000 281; 80 000 281; 198 837 881."
    ],
    finalAnswer: "a) 198 837 881; 80 000 281; 8 000 281; 983 918; b) 983 918; 8 000 281; 80 000 281; 198 837 881"
  },
  {
    id: "b14-t2-c2",
    bai: 14,
    baiTitle: "Bài 14. So sánh các số có nhiều chữ số",
    tiet: "Tiết 2",
    page: 50,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Viết tiếp vào chỗ chấm cho thích hợp. Bảng số lượng bán được trong một năm: Bút bi: 387 038; Bút chì: 1 038 762; Tẩy: 209 387; Nhãn vở: 8 278 119.",
    subQuestions: [
      { label: "a) ... bán được nhiều nhất:", key: "a", answer: ["nhan vo", "nhãn vở"] },
      { label: "b) ... bán được ít nhất:", key: "b", answer: ["tay", "tẩy"] }
    ],
    solutionSteps: [
      "8 278 119 lớn nhất nên nhãn vở bán được nhiều nhất.",
      "209 387 bé nhất nên tẩy bán được ít nhất."
    ],
    finalAnswer: "a) Nhãn vở; b) Tẩy"
  },
  {
    id: "b14-t2-c3",
    bai: 14,
    baiTitle: "Bài 14. So sánh các số có nhiều chữ số",
    tiet: "Tiết 2",
    page: 50,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Viết số thích hợp vào chỗ chấm. Cho các tấm thẻ (199, 041, 500 - trang 50). Số có chín chữ số lớn nhất có thể ghép được từ ba tấm thẻ bên là ...",
    subQuestions: [
      { label: "Số lớn nhất ghép được:", key: "ans", answer: ["500 199 041", "500199041"] }
    ],
    solutionSteps: [
      "Để được số lớn nhất, xếp các thẻ theo thứ tự giảm dần: 500 199 041."
    ],
    finalAnswer: "500 199 041"
  },
  {
    id: "b14-t2-c4",
    bai: 14,
    baiTitle: "Bài 14. So sánh các số có nhiều chữ số",
    tiet: "Tiết 2",
    page: 50,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Viết số thích hợp vào chỗ chấm. Cho tờ giấy chứa số có chín chữ số như hình (534 293 378 - trang 50). Mai cắt tờ giấy thành ba phần rồi ghép lại để được số có chín chữ số bé nhất có thể. Số đó là ...",
    subQuestions: [
      { label: "Số bé nhất có thể:", key: "ans", answer: ["293 378 534", "293378534"] }
    ],
    solutionSteps: [
      "Cắt thành ba mảnh 534, 293, 378 và ghép theo thứ tự 293 378 534 để được số nhỏ nhất (bắt đầu bằng 293)."
    ],
    finalAnswer: "293 378 534"
  },

  // =========================================================================
  // BÀI 15. LÀM QUEN VỚI DÃY SỐ TỰ NHIÊN (Trang 51 - 52)
  // =========================================================================
  {
    id: "b15-t1-c1",
    bai: 15,
    baiTitle: "Bài 15. Làm quen với dãy số tự nhiên",
    tiet: "Tiết 1",
    page: 51,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Viết tiếp vào chỗ chấm cho thích hợp.",
    subQuestions: [
      { label: "a) Các số tự nhiên sắp xếp theo thứ tự ... tạo thành dãy số tự nhiên:", key: "a", answer: ["tu be den lon", "từ bé đến lớn"] },
      { label: "b) Số tự nhiên bé nhất là:", key: "b", answer: ["0"] },
      { label: "c) Hai số tự nhiên liên tiếp hơn kém nhau ... đơn vị:", key: "c", answer: ["1"] }
    ],
    solutionSteps: [
      "a) từ bé đến lớn; b) 0; c) 1."
    ],
    finalAnswer: "a) từ bé đến lớn; b) 0; c) 1"
  },
  {
    id: "b15-t1-c2",
    bai: 15,
    baiTitle: "Bài 15. Làm quen với dãy số tự nhiên",
    tiet: "Tiết 1",
    page: 51,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Viết số thích hợp vào chỗ chấm.",
    subQuestions: [
      { label: "a) 1 982, 1 983, 1 984, ... (số tiếp theo):", key: "a", answer: ["1 985", "1985"] },
      { label: "b) 2 021, 2 022, ... (số thứ ba):", key: "b1", answer: ["2 023", "2023"] },
      { label: "b) ..., 2 025, ... (số cuối):", key: "b2", answer: ["2 026", "2026"] }
    ],
    solutionSteps: [
      "a) 1 985; b) 2 023 và 2 026."
    ],
    finalAnswer: "a) 1 985; b) 2 023; 2 026"
  },
  {
    id: "b15-t1-c3",
    bai: 15,
    baiTitle: "Bài 15. Làm quen với dãy số tự nhiên",
    tiet: "Tiết 1",
    page: 51,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Cho các số: 10 873; 818 000; 193 039; 19 381. Viết các số đã cho theo thứ tự từ lớn đến bé:",
    subQuestions: [
      { label: "Số 1 (lớn nhất):", key: "s1", answer: ["818 000", "818000"] },
      { label: "Số 2:", key: "s2", answer: ["193 039", "193039"] },
      { label: "Số 3:", key: "s3", answer: ["19 381", "19381"] },
      { label: "Số 4 (bé nhất):", key: "s4", answer: ["10 873", "10873"] }
    ],
    solutionSteps: [
      "Thứ tự từ lớn đến bé: 818 000; 193 039; 19 381; 10 873."
    ],
    finalAnswer: "818 000; 193 039; 19 381; 10 873"
  },
  {
    id: "b15-t1-c4",
    bai: 15,
    baiTitle: "Bài 15. Làm quen với dãy số tự nhiên",
    tiet: "Tiết 1",
    page: 51,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Viết tiếp vào chỗ chấm cho thích hợp. Cho dãy: 2, 12, 22, 32, 42, 52, 62, ...",
    subQuestions: [
      { label: "a) Mỗi số hơn số viết ngay trước nó ... đơn vị:", key: "a", answer: ["10"] },
      { label: "b) Số 62 là số thứ 7 trong dãy. Số thứ 10 trong dãy là:", key: "b", answer: ["92"] }
    ],
    solutionSteps: [
      "a) Mỗi số hơn số trước nó 10 đơn vị.",
      "b) Số thứ 8 là 72, số thứ 9 là 82, số thứ 10 là 92."
    ],
    finalAnswer: "a) 10; b) 92"
  },
  {
    id: "b15-t2-c1",
    bai: 15,
    baiTitle: "Bài 15. Làm quen với dãy số tự nhiên",
    tiet: "Tiết 2",
    page: 52,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Viết số liền sau của mỗi số sau vào chỗ trống (trang 52: 999 999; 1 000 000; 287 177; 299 000).",
    subQuestions: [
      { label: "Số liền sau của 999 999:", key: "s1", answer: ["1 000 000", "1000000"] },
      { label: "Số liền sau của 1 000 000:", key: "s2", answer: ["1 000 001", "1000001"] },
      { label: "Số liền sau của 287 177:", key: "s3", answer: ["287 178", "287178"] },
      { label: "Số liền sau của 299 000:", key: "s4", answer: ["299 001", "299001"] }
    ],
    solutionSteps: [
      "Thêm 1 vào mỗi số: 1 000 000; 1 000 001; 287 178; 299 001."
    ],
    finalAnswer: "1 000 000; 1 000 001; 287 178; 299 001"
  },
  {
    id: "b15-t2-c2",
    bai: 15,
    baiTitle: "Bài 15. Làm quen với dãy số tự nhiên",
    tiet: "Tiết 2",
    page: 52,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Viết số thích hợp vào chỗ chấm.",
    subQuestions: [
      { label: "a) 2, 4, 6, 8, 10, 12, ... (số tiếp theo):", key: "a", answer: ["14"] },
      { label: "b) 9, 99, 999, 9 999, ... (số tiếp theo):", key: "b", answer: ["99 999", "99999"] },
      { label: "c) 12, 23, 34, 45, ... (số tiếp theo):", key: "c", answer: ["56"] }
    ],
    solutionSteps: [
      "a) 14; b) 99 999; c) 56."
    ],
    finalAnswer: "a) 14; b) 99 999; c) 56"
  },
  {
    id: "b15-t2-c3",
    bai: 15,
    baiTitle: "Bài 15. Làm quen với dãy số tự nhiên",
    tiet: "Tiết 2",
    page: 52,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Viết số thích hợp vào chỗ chấm. Việt viết một số có bảy chữ số như hình bên: 8 192 022.",
    subQuestions: [
      { label: "a) Mai xoá 2 chữ số để được số có năm chữ số lớn nhất có thể:", key: "a", answer: ["92 022", "92022"] },
      { label: "b) Nam xoá 2 chữ số để được số có năm chữ số bé nhất có thể:", key: "b", answer: ["12 022", "12022"] }
    ],
    solutionSteps: [
      "a) Xoá chữ số 8 và chữ số 1 được 92 022.",
      "b) Xoá chữ số 8 và chữ số 9 được 12 022."
    ],
    finalAnswer: "a) 92 022; b) 12 022"
  },
  {
    id: "b15-t2-c4",
    bai: 15,
    baiTitle: "Bài 15. Làm quen với dãy số tự nhiên",
    tiet: "Tiết 2",
    page: 52,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Viết tiếp vào chỗ chấm cho thích hợp. Mai nói: 'Hai số trên bảng không phải hai số tự nhiên liên tiếp.' Nam nói: 'Nếu tớ viết thêm số 1 000 lên bảng thì chúng ta có ba số tự nhiên liên tiếp.' Vậy hai số trên bảng là ... và ...",
    subQuestions: [
      { label: "Số thứ nhất:", key: "s1", answer: ["999"] },
      { label: "Số thứ hai:", key: "s2", answer: ["1 001", "1001"] }
    ],
    solutionSteps: [
      "Ba số tự nhiên liên tiếp có số 1 000 là 999, 1 000, 1 001; nên hai số ban đầu trên bảng là 999 và 1 001."
    ],
    finalAnswer: "999 và 1 001"
  },

  // =========================================================================
  // BÀI 16. LUYỆN TẬP CHUNG (Trang 53 - 56)
  // =========================================================================
  {
    id: "b16-t1-c1",
    bai: 16,
    baiTitle: "Bài 16. Luyện tập chung",
    tiet: "Tiết 1",
    page: 53,
    soCau: "Câu 1",
    type: "table_fill",
    prompt: "1. Số ? Hoàn thành bảng hàng và lớp (trang 53).",
    tableSpec: {
      headers: ["Số", "Hàng trăm triệu", "Hàng chục triệu", "Hàng triệu", "Hàng trăm nghìn", "Hàng chục nghìn", "Hàng nghìn", "Hàng trăm", "Hàng chục", "Hàng đơn vị"],
      rows: [
        { fixed: ["136 590 998", null, null, null, null, null, null, null, null, null], inputs: [
          { col: 1, key: "r1_1", placeholder: "" }, { col: 2, key: "r1_2", placeholder: "" }, { col: 3, key: "r1_3", placeholder: "" },
          { col: 4, key: "r1_4", placeholder: "" }, { col: 5, key: "r1_5", placeholder: "" }, { col: 6, key: "r1_6", placeholder: "" },
          { col: 7, key: "r1_7", placeholder: "" }, { col: 8, key: "r1_8", placeholder: "" }, { col: 9, key: "r1_9", placeholder: "" }
        ]},
        { fixed: [null, null, "9", "8", "0", "2", "3", "5", "6", "7"], inputs: [{ col: 0, key: "r2_so", placeholder: "" }] },
        { fixed: [null, null, null, "6", "8", "0", "0", "2", "5", "3"], inputs: [{ col: 0, key: "r3_so", placeholder: "" }] }
      ]
    },
    answers: {
      r1_1: ["1"], r1_2: ["3"], r1_3: ["6"], r1_4: ["5"], r1_5: ["9"], r1_6: ["0"], r1_7: ["9"], r1_8: ["9"], r1_9: ["8"],
      r2_so: ["98 023 567", "98023567"],
      r3_so: ["6 800 253", "6800253"]
    },
    solutionSteps: [
      "136 590 998; 98 023 567; 6 800 253."
    ],
    finalAnswer: "136 590 998; 98 023 567; 6 800 253"
  },
  {
    id: "b16-t1-c2",
    bai: 16,
    baiTitle: "Bài 16. Luyện tập chung",
    tiet: "Tiết 1",
    page: 53,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Viết giá trị của chữ số được gạch chân trong mỗi số ở bảng sau (trang 53: 7 615 819; 881 271 883; 182 827; 85 471 267).",
    subQuestions: [
      { label: "7 615 819 (chữ số 6):", key: "v1", answer: ["600 000", "600000"] },
      { label: "881 271 883 (chữ số 8 ở hàng chục triệu):", key: "v2", answer: ["80 000 000", "80000000"] },
      { label: "182 827 (chữ số 2 ở hàng nghìn):", key: "v3", answer: ["2 000", "2000"] },
      { label: "85 471 267 (chữ số 7 ở hàng chục nghìn):", key: "v4", answer: ["70 000", "70000"] }
    ],
    solutionSteps: [
      "600 000; 80 000 000; 2 000; 70 000."
    ],
    finalAnswer: "600 000; 80 000 000; 2 000; 70 000"
  },
  {
    id: "b16-t1-c3",
    bai: 16,
    baiTitle: "Bài 16. Luyện tập chung",
    tiet: "Tiết 1",
    page: 53,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Viết chữ số thích hợp vào chỗ chấm.",
    subQuestions: [
      { label: "a) 85 178 663 < 85 17...662:", key: "a", answer: ["8", "9"] },
      { label: "b) 1 829 831 < 1 829...08 < 1...22 000 (chữ số ở hàng trăm):", key: "b1", answer: ["8", "9"] },
      { label: "b) chữ số ở hàng trăm nghìn:", key: "b2", answer: ["8", "9"] }
    ],
    solutionSteps: [
      "a) Điền 8 hoặc 9.",
      "b) Điền chữ số thích hợp thoả mãn dãy bất đẳng thức."
    ],
    finalAnswer: "a) 8 hoặc 9; b) 8 hoặc 9"
  },
  {
    id: "b16-t1-c4",
    bai: 16,
    baiTitle: "Bài 16. Luyện tập chung",
    tiet: "Tiết 1",
    page: 53,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Viết số thích hợp vào chỗ chấm. Việt dùng ba tấm thẻ (092, 105, 075 - trang 53) để ghép số có chín chữ số. Vậy có thể ghép được số:",
    subQuestions: [
      { label: "Số ghép được:", key: "ans", answer: ["105 092 075", "105092075", "105 075 092", "105075092"] }
    ],
    solutionSteps: [
      "Tấm thẻ đứng đầu lớp triệu là 105, ghép tiếp 092 và 075 được 105 092 075 (hoặc 105 075 092)."
    ],
    finalAnswer: "105 092 075"
  },
  {
    id: "b16-t1-c5",
    bai: 16,
    baiTitle: "Bài 16. Luyện tập chung",
    tiet: "Tiết 1",
    page: 53,
    soCau: "Câu 5",
    svgType: "matchsticks",
    svgData: { digits: [1, 4, 9, 2, 2, 5], caption: "Hình que xếp số 149 225 (trang 53)" },
    type: "fill_list",
    prompt: "5. Viết số thích hợp vào chỗ chấm. Rô-bốt đã dùng các que tính để xếp được số 149 225 như hình dưới đây. Việt di chuyển một que tính để được số lớn nhất có thể. Số đó là ...",
    subQuestions: [
      { label: "Số lớn nhất có thể:", key: "ans", answer: ["199 225", "199225", "149 229", "149229"] }
    ],
    solutionSteps: [
      "Di chuyển 1 que tính để tăng giá trị chữ số ở hàng cao nhất có thể (ví dụ chuyển que tính từ 5 thành 9 hoặc từ 4 sang 9 thành 199 225)."
    ],
    finalAnswer: "199 225"
  },
  {
    id: "b16-t2-c1",
    bai: 16,
    baiTitle: "Bài 16. Luyện tập chung",
    tiet: "Tiết 2",
    page: 54,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. >; <; = ?",
    subQuestions: [
      { label: "73 817 199 ... 83 716 190:", key: "c1", answer: ["<"] },
      { label: "9 068 817 ... 9 100 000:", key: "c2", answer: ["<"] },
      { label: "1 800 003 ... 1 000 000 + 800 000 + 3:", key: "c3", answer: ["="] },
      { label: "5 000 009 ... 9 000 000 + 5:", key: "c4", answer: ["<"] }
    ],
    solutionSteps: [
      "<; <; =; <."
    ],
    finalAnswer: "<; <; =; <"
  },
  {
    id: "b16-t2-c2",
    bai: 16,
    baiTitle: "Bài 16. Luyện tập chung",
    tiet: "Tiết 2",
    page: 54,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Viết số thích hợp vào chỗ chấm.",
    subQuestions: [
      { label: "a) 1 000 000; ...; 2 000 000 (số thứ hai):", key: "a1", answer: ["1 500 000", "1500000"] },
      { label: "a) 2 500 000; ...; 3 500 000 (số thứ năm):", key: "a2", answer: ["3 000 000", "3000000"] },
      { label: "b) 2 999 996; 2 999 997; ...; 2 999 999:", key: "b1", answer: ["2 999 998", "2999998"] },
      { label: "b) ..., 3 000 001:", key: "b2", answer: ["3 000 000", "3000000"] },
      { label: "c) 98 000 000; ...; 101 000 000; 102 000 000:", key: "c1", answer: ["99 000 000", "99000000"] },
      { label: "c) số tiếp theo sau 99 000 000:", key: "c2", answer: ["100 000 000", "100000000"] }
    ],
    solutionSteps: [
      "a) Đếm thêm 500 000: 1 500 000 và 3 000 000.",
      "b) Đếm thêm 1: 2 999 998 và 3 000 000.",
      "c) Đếm thêm 1 000 000: 99 000 000 và 100 000 000."
    ],
    finalAnswer: "a) 1 500 000; 3 000 000; b) 2 999 998; 3 000 000; c) 99 000 000; 100 000 000"
  },
  {
    id: "b16-t2-c3",
    bai: 16,
    baiTitle: "Bài 16. Luyện tập chung",
    tiet: "Tiết 2",
    page: 54,
    soCau: "Câu 3",
    type: "mcq",
    prompt: "3. Khoanh vào chữ đặt trước câu trả lời đúng. Bác Ba mới nhận tiền công cho ngày làm việc đầu tiên. Bác nói rằng bác nhận được khoảng 500 000 đồng. Biết rằng số tiền chính xác mà bác nhận được là 485 000 đồng. Hỏi bác Ba đã làm tròn tiền công đến hàng nào?",
    options: ["A. Hàng trăm", "B. Hàng nghìn", "C. Hàng chục nghìn", "D. Hàng trăm nghìn"],
    answer: "D",
    solutionSteps: [
      "485 000 làm tròn đến hàng trăm nghìn được 500 000."
    ],
    finalAnswer: "D. Hàng trăm nghìn"
  },
  {
    id: "b16-t2-c4",
    bai: 16,
    baiTitle: "Bài 16. Luyện tập chung",
    tiet: "Tiết 2",
    page: 54,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Viết tiếp vào chỗ chấm cho thích hợp. Mi cắt bốn mảnh giấy ghi 4 số thành 8 mảnh nhỏ (125 000; 110 000; 100 521; 100 000 - trang 54). Các số ghi trên mỗi mảnh giấy ban đầu là:",
    subQuestions: [
      { label: "Số 1:", key: "s1", answer: ["125 000", "125000"] },
      { label: "Số 2:", key: "s2", answer: ["110 000", "110000"] },
      { label: "Số 3:", key: "s3", answer: ["100 521", "100521"] },
      { label: "Số 4:", key: "s4", answer: ["100 000", "100000"] }
    ],
    solutionSteps: [
      "Ghép các mảnh giấy khớp nhau được 4 số: 125 000; 110 000; 100 521; 100 000."
    ],
    finalAnswer: "125 000; 110 000; 100 521; 100 000"
  },
  {
    id: "b16-t2-c5",
    bai: 16,
    baiTitle: "Bài 16. Luyện tập chung",
    tiet: "Tiết 2",
    page: 55,
    soCau: "Câu 5",
    type: "fill_list",
    prompt: "5. Viết tiếp vào chỗ chấm cho thích hợp. Nếu viết hai số tự nhiên 28 và 45 cạnh nhau thì được số có bốn chữ số là 2 845. Việt đã viết hai số tự nhiên liên tiếp cạnh nhau lên bảng thì được số có bảy chữ số. Vậy Việt đã viết hai số là ... và ...",
    subQuestions: [
      { label: "Số thứ nhất:", key: "s1", answer: ["999"] },
      { label: "Số thứ hai:", key: "s2", answer: ["1 000", "1000"] }
    ],
    solutionSteps: [
      "Viết số 999 (3 chữ số) và số liền sau 1 000 (4 chữ số) cạnh nhau được số có 7 chữ số là 9 991 000."
    ],
    finalAnswer: "999 và 1 000"
  },
  {
    id: "b16-t3-c1",
    bai: 16,
    baiTitle: "Bài 16. Luyện tập chung",
    tiet: "Tiết 3",
    page: 55,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Viết số thích hợp vào chỗ chấm. Cho các số: 26 789 999, 1 372 695, 17 695, 354 107.",
    subQuestions: [
      { label: "Số chỉ có một chữ số ở lớp triệu là:", key: "a", answer: ["1 372 695", "1372695"] },
      { label: "Số chỉ có hai chữ số ở lớp nghìn là:", key: "b", answer: ["17 695", "17695"] }
    ],
    solutionSteps: [
      "1 372 695 có lớp triệu là 1 (một chữ số).",
      "17 695 có lớp nghìn là 17 (hai chữ số)."
    ],
    finalAnswer: "1 372 695; 17 695"
  },
  {
    id: "b16-t3-c2",
    bai: 16,
    baiTitle: "Bài 16. Luyện tập chung",
    tiet: "Tiết 3",
    page: 55,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Viết tiếp vào chỗ chấm cho thích hợp. Số lít nước mỗi chiếc máy bay chở được trong một ngày chữa cháy (trang 55: 146 150 l, 213 580 l, 241 900 l, 250 300 l). Sắp xếp theo thứ tự từ bé đến lớn:",
    subQuestions: [
      { label: "Số 1 (bé nhất):", key: "s1", answer: ["146 150", "146150"] },
      { label: "Số 2:", key: "s2", answer: ["213 580", "213580"] },
      { label: "Số 3:", key: "s3", answer: ["241 900", "241900"] },
      { label: "Số 4 (lớn nhất):", key: "s4", answer: ["250 300", "250300"] }
    ],
    solutionSteps: [
      "Thứ tự từ bé đến lớn: 146 150; 213 580; 241 900; 250 300."
    ],
    finalAnswer: "146 150; 213 580; 241 900; 250 300"
  },
  {
    id: "b16-t3-c3",
    bai: 16,
    baiTitle: "Bài 16. Luyện tập chung",
    tiet: "Tiết 3",
    page: 56,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Viết chữ số thích hợp vào chỗ chấm.",
    subQuestions: [
      { label: "456 218 > 456 2...8:", key: "c1", answer: ["0", "1"] },
      { label: "2 345...01 = 2 3...5 701 (chữ số ở hàng nghìn):", key: "c2a", answer: ["7"] },
      { label: "2 345...01 = 2 3...5 701 (chữ số ở hàng trăm nghìn):", key: "c2b", answer: ["4"] },
      { label: "1 000 000 < 1 000 00... < 1 000 002:", key: "c3", answer: ["1"] }
    ],
    solutionSteps: [
      "456 218 > 456 208 (hoặc 456 218); 2 345 701 = 2 345 701; 1 000 000 < 1 000 001 < 1 000 002."
    ],
    finalAnswer: "0 hoặc 1; 7 và 4; 1"
  },
  {
    id: "b16-t3-c4",
    bai: 16,
    baiTitle: "Bài 16. Luyện tập chung",
    tiet: "Tiết 3",
    page: 56,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Viết số thích hợp vào chỗ chấm. Bé Mi lần lượt chụp ba cột cây số: Km 68 (08:15), cột ở giữa bị lấp (08:20), Km 72 (08:25). Số bị lấp là số ...",
    subQuestions: [
      { label: "Số ki-lô-mét bị lấp:", key: "ans", answer: ["70"] }
    ],
    solutionSteps: [
      "Cứ 5 phút đi được 2 km (68 km lúc 08:15; 72 km lúc 08:25), nên lúc 08:20 cột cây số ghi Km 70."
    ],
    finalAnswer: "70"
  },
  {
    id: "b16-t3-c5",
    bai: 16,
    baiTitle: "Bài 16. Luyện tập chung",
    tiet: "Tiết 3",
    page: 56,
    soCau: "Câu 5",
    type: "fill_list",
    prompt: "5. Viết số thích hợp vào chỗ chấm. Ghép các chữ số (3, 2, 9, 7, 1, 5, 6 - trang 56) theo thứ tự thời gian phát triển của chuồn chuồn để được số có bảy chữ số. Biết chữ số 3 đứng ngay trước chữ số 7 và chữ số 5 đứng cuối cùng. Số có bảy chữ số đó là ...",
    subQuestions: [
      { label: "Số có bảy chữ số:", key: "ans", answer: ["1 237 695", "1237695"] }
    ],
    solutionSteps: [
      "Sắp xếp theo thứ tự phát triển của chuồn chuồn (1 -> 2 -> 37 -> 6 -> 9 -> 5) được số 1 237 695."
    ],
    finalAnswer: "1 237 695"
  },

  // =========================================================================
  // BÀI 17. YẾN, TẠ, TẤN (Trang 57 - 59)
  // =========================================================================
  {
    id: "b17-t1-c1",
    bai: 17,
    baiTitle: "Bài 17. Yến, tạ, tấn",
    tiet: "Tiết 1",
    page: 57,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Nối mỗi con vật với số đo cân nặng thích hợp (3 tấn, 5 kg, 2 tạ, 4 yến - trang 57).",
    subQuestions: [
      { label: "Con vật nặng nhất (3 tấn):", key: "c1", answer: ["3 tan", "3 tấn"] },
      { label: "Con vật nặng 2 tạ:", key: "c2", answer: ["2 ta", "2 tạ"] },
      { label: "Con vật nặng 4 yến:", key: "c3", answer: ["4 yen", "4 yến"] },
      { label: "Con vật nhẹ nhất (5 kg):", key: "c4", answer: ["5 kg"] }
    ],
    solutionSteps: [
      "3 tấn > 2 tạ > 4 yến > 5 kg."
    ],
    finalAnswer: "3 tấn; 2 tạ; 4 yến; 5 kg"
  },
  {
    id: "b17-t1-c2",
    bai: 17,
    baiTitle: "Bài 17. Yến, tạ, tấn",
    tiet: "Tiết 1",
    page: 57,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Viết số thích hợp vào chỗ chấm.",
    subQuestions: [
      { label: "a) 3 yến = ... kg:", key: "a1", answer: ["30"] },
      { label: "a) 30 kg = ... yến:", key: "a2", answer: ["3"] },
      { label: "b) 2 tạ = ... kg:", key: "b1", answer: ["200"] },
      { label: "b) 200 kg = ... tạ:", key: "b2", answer: ["2"] },
      { label: "b) 6 tạ = ... yến:", key: "b3", answer: ["60"] },
      { label: "b) 60 yến = ... tạ:", key: "b4", answer: ["6"] },
      { label: "c) 8 tấn = ... kg:", key: "c1", answer: ["8 000", "8000"] },
      { label: "c) 8 000 kg = ... tấn:", key: "c2", answer: ["8"] },
      { label: "c) 23 tấn = ... tạ:", key: "c3", answer: ["230"] },
      { label: "c) 6 tấn = ... yến:", key: "c4", answer: ["600"] }
    ],
    solutionSteps: [
      "1 yến = 10 kg; 1 tạ = 100 kg = 10 yến; 1 tấn = 1 000 kg = 100 yến = 10 tạ.",
      "a) 30; 3; b) 200; 2; 60; 6; c) 8 000; 8; 230; 600."
    ],
    finalAnswer: "a) 30; 3; b) 200; 2; 60; 6; c) 8 000; 8; 230; 600"
  },
  {
    id: "b17-t1-c3",
    bai: 17,
    baiTitle: "Bài 17. Yến, tạ, tấn",
    tiet: "Tiết 1",
    page: 57,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Tính.",
    subQuestions: [
      { label: "a) 25 tấn + 75 tấn = ... tấn:", key: "a", answer: ["100"] },
      { label: "b) 100 tạ - 42 tạ = ... tạ:", key: "b", answer: ["58"] },
      { label: "c) 125 yến × 4 = ... yến:", key: "c", answer: ["500"] },
      { label: "d) 384 yến : 3 = ... yến:", key: "d", answer: ["128"] }
    ],
    solutionSteps: [
      "a) 25 + 75 = 100 (tấn); b) 100 - 42 = 58 (tạ); c) 125 × 4 = 500 (yến); d) 384 : 3 = 128 (yến)."
    ],
    finalAnswer: "a) 100 tấn; b) 58 tạ; c) 500 yến; d) 128 yến"
  },
  {
    id: "b17-t1-c4",
    bai: 17,
    baiTitle: "Bài 17. Yến, tạ, tấn",
    tiet: "Tiết 1",
    page: 57,
    soCau: "Câu 4",
    type: "mcq",
    prompt: "4. Khoanh vào chữ đặt trước câu trả lời đúng. Một con hà mã nặng bằng tổng 2 tấn và một nửa cân nặng của nó. Hỏi con hà mã đó nặng bao nhiêu ki-lô-gam?",
    options: ["A. 300 kg", "B. 3 000 kg", "C. 400 kg", "D. 4 000 kg"],
    answer: "D",
    solutionSteps: [
      "Đổi 2 tấn = 2 000 kg. Nửa cân nặng của hà mã bằng 2 000 kg.",
      "Cân nặng của hà mã là: 2 000 × 2 = 4 000 (kg)."
    ],
    finalAnswer: "D. 4 000 kg"
  },
  {
    id: "b17-t2-c1",
    bai: 17,
    baiTitle: "Bài 17. Yến, tạ, tấn",
    tiet: "Tiết 2",
    page: 58,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Dựa vào câu chuyện dưới đây, xác định rồi viết cân nặng của mỗi con vật vào chỗ trống. Biết rằng cân nặng của 3 con vật đó là: 200 kg, 6 tạ và 5 tấn (trang 58).",
    subQuestions: [
      { label: "Con vật nhẹ nhất (200 kg):", key: "nhe", answer: ["200 kg", "200"] },
      { label: "Con vật ở giữa (6 tạ):", key: "giua", answer: ["6 ta", "6 tạ", "600 kg", "600"] },
      { label: "Con vật nặng nhất (5 tấn):", key: "nang", answer: ["5 tan", "5 tấn", "5 000 kg", "5000"] }
    ],
    solutionSteps: [
      "Sắp xếp cân nặng từ bé đến lớn: 200 kg < 6 tạ < 5 tấn, đối chiếu với lời kể từng con vật."
    ],
    finalAnswer: "200 kg; 6 tạ; 5 tấn"
  },
  {
    id: "b17-t2-c2",
    bai: 17,
    baiTitle: "Bài 17. Yến, tạ, tấn",
    tiet: "Tiết 2",
    page: 58,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Viết số thích hợp vào chỗ chấm.",
    subQuestions: [
      { label: "a) 5 yến 5 kg = ... kg:", key: "a", answer: ["55"] },
      { label: "b) 8 tạ 20 kg = ... kg:", key: "b", answer: ["820"] },
      { label: "c) 4 tấn 60 kg = ... kg:", key: "c", answer: ["4 060", "4060"] },
      { label: "d) 3 tạ 17 yến = ... yến:", key: "d", answer: ["47"] },
      { label: "e) 7 tấn 3 tạ = ... tạ:", key: "e", answer: ["73"] },
      { label: "g) 3 tấn 70 yến = ... yến:", key: "g", answer: ["370"] }
    ],
    solutionSteps: [
      "a) 50 + 5 = 55 kg; b) 800 + 20 = 820 kg; c) 4 000 + 60 = 4 060 kg; d) 30 + 17 = 47 yến; e) 70 + 3 = 73 tạ; g) 300 + 70 = 370 yến."
    ],
    finalAnswer: "a) 55; b) 820; c) 4 060; d) 47; e) 73; g) 370"
  },
  {
    id: "b17-t2-c3",
    bai: 17,
    baiTitle: "Bài 17. Yến, tạ, tấn",
    tiet: "Tiết 2",
    page: 58,
    soCau: "Câu 3",
    type: "mcq",
    prompt: "3. Khoanh vào chữ đặt trước câu đúng. Việt được xoay vòng quay may mắn để nhận một trong số ba món quà: 2 yến gạo nếp, 20 kg táo đỏ và 1 yến đậu đỏ.",
    options: [
      "A. Việt có thể nhận được 20 kg gạo nếp, 20 kg táo đỏ và 1 yến đậu đỏ.",
      "B. Việt chắc chắn nhận được 10 kg đậu đỏ.",
      "C. Việt không thể nhận được 2 yến táo xanh."
    ],
    answer: "C",
    solutionSteps: [
      "Trong hộp quà không có táo xanh nên Việt không thể nhận được 2 yến táo xanh (câu C đúng)."
    ],
    finalAnswer: "C. Việt không thể nhận được 2 yến táo xanh."
  },
  {
    id: "b17-t2-c4",
    bai: 17,
    baiTitle: "Bài 17. Yến, tạ, tấn",
    tiet: "Tiết 2",
    page: 58,
    soCau: "Câu 4",
    type: "word_problem",
    prompt: "4. Một chiếc xe chở được nhiều nhất 4 tạ hàng hoá. Người ta muốn xếp những thùng sách lên xe, mỗi thùng sách cân nặng 8 kg. Hỏi chiếc xe có thể chở được nhiều nhất bao nhiêu thùng sách như thế?",
    unitHint: "thùng sách",
    answers: ["50"],
    solutionSteps: [
      "Đổi 4 tạ = 400 kg.",
      "Chiếc xe chở được nhiều nhất số thùng sách là: 400 : 8 = 50 (thùng sách)."
    ],
    finalAnswer: "50 thùng sách"
  },
  {
    id: "b17-t3-c1",
    bai: 17,
    baiTitle: "Bài 17. Yến, tạ, tấn",
    tiet: "Tiết 3",
    page: 59,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Viết số thích hợp vào chỗ chấm. Tổng cân nặng của khỉ và ngựa vằn là 3 tạ 3 yến. Ngựa vằn nặng 295 kg. Vậy khỉ nặng ... kg.",
    subQuestions: [
      { label: "Khỉ nặng (kg):", key: "ans", answer: ["35"] }
    ],
    solutionSteps: [
      "Đổi 3 tạ 3 yến = 330 kg.",
      "Khỉ nặng: 330 - 295 = 35 (kg)."
    ],
    finalAnswer: "35 kg"
  },
  {
    id: "b17-t3-c2",
    bai: 17,
    baiTitle: "Bài 17. Yến, tạ, tấn",
    tiet: "Tiết 3",
    page: 59,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Tính.",
    subQuestions: [
      { label: "a) 215 tạ - 47 tạ = ... tạ:", key: "a", answer: ["168"] },
      { label: "b) 150 yến + 75 yến = ... yến:", key: "b", answer: ["225"] },
      { label: "c) 500 kg × 4 = ... kg:", key: "c", answer: ["2 000", "2000"] },
      { label: "d) 1 204 tấn : 4 = ... tấn:", key: "d", answer: ["301"] }
    ],
    solutionSteps: [
      "a) 168 tạ; b) 225 yến; c) 2 000 kg; d) 301 tấn."
    ],
    finalAnswer: "a) 168 tạ; b) 225 yến; c) 2 000 kg; d) 301 tấn"
  },
  {
    id: "b17-t3-c3",
    bai: 17,
    baiTitle: "Bài 17. Yến, tạ, tấn",
    tiet: "Tiết 3",
    page: 59,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Có 7 cây cầu A, B, C, D, E, G, H như hình vẽ (A: 9 yến = 90 kg; B: 200 kg; C: 2 tạ 50 kg = 250 kg; D: 2 tấn = 2 000 kg; E: 2 tạ 3 yến = 230 kg; G: 2 tạ = 200 kg; H: 1 tạ 50 kg = 150 kg). Biết bò nặng 225 kg. Bò chỉ được đi qua những cây cầu ghi số đo lớn hơn cân nặng của nó. Các cây cầu bò đi qua là:",
    subQuestions: [
      { label: "Tên các cầu (lớn hơn 225 kg):", key: "ans", answer: ["C, D, E", "C, E, D", "D, E, C", "E, C, D"] }
    ],
    solutionSteps: [
      "Đổi các số đo về kg: A = 90 kg; B = 200 kg; C = 250 kg; D = 2 000 kg; E = 230 kg; G = 200 kg; H = 150 kg.",
      "Các cầu có tải trọng lớn hơn 225 kg là cầu C, cầu D, cầu E."
    ],
    finalAnswer: "C, D, E"
  },
  {
    id: "b17-t3-c4",
    bai: 17,
    baiTitle: "Bài 17. Yến, tạ, tấn",
    tiet: "Tiết 3",
    page: 59,
    soCau: "Câu 4",
    type: "word_problem",
    prompt: "4. Có bốn người cần vượt qua sông bằng một chiếc thuyền nhỏ. Thuyền chỉ chở được tối đa 1 tạ. Cân nặng của từng người là: 45 kg, 55 kg, 54 kg và 46 kg. Biết rằng thuyền nhỏ đó cần ít nhất một người chèo thuyền và cả bốn người đều biết chèo thuyền. Hỏi bốn người đó cần làm như thế nào để vượt qua sông?",
    unitHint: "lượt đi qua sông",
    answers: ["5", "5 lượt"],
    solutionSteps: [
      "Đổi 1 tạ = 100 kg. Nhận thấy: 45 + 55 = 100 kg và 54 + 46 = 100 kg.",
      "Lượt 1: Người 45 kg và 55 kg cùng chèo qua sông (100 kg). Lượt 2: Người 45 kg chèo thuyền quay lại.",
      "Lượt 3: Người 54 kg và 46 kg cùng chèo qua sông (100 kg). Lượt 4: Người 55 kg chèo thuyền quay lại.",
      "Lượt 5: Người 45 kg và 55 kg cùng chèo qua sông. Cả 4 người sang sông sau 5 lượt đi."
    ],
    finalAnswer: "5 lượt qua sông (ghép cặp 45 kg + 55 kg và 54 kg + 46 kg)"
  }
];

window.BATCH_2_DATA = window.MATH_BATCH_2;
