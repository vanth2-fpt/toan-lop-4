// batch-1.js - Dữ liệu Vở bài tập Toán 4 (Tập 1 - Kết nối tri thức với cuộc sống)
// Bài 1 (trang 5-7) đến Bài 8 (trang 27-32)

window.MATH_BATCH_1 = [
  // =========================================================================
  // BÀI 1. ÔN TẬP CÁC SỐ ĐẾN 100 000 (Trang 5 - 7)
  // =========================================================================
  {
    id: "b1-t1-c1",
    bai: 1,
    baiTitle: "Bài 1. Ôn tập các số đến 100 000",
    tiet: "Tiết 1",
    page: 5,
    soCau: "Câu 1",
    type: "table_fill",
    prompt: "1. Hoàn thành bảng sau (theo mẫu). Điền vào các ô còn trống theo hàng của bảng.",
    tableSpec: {
      headers: ["Viết số", "Hàng chục nghìn", "Hàng nghìn", "Hàng trăm", "Hàng chục", "Hàng đơn vị", "Đọc số"],
      rows: [
        { fixed: ["41 706", "4", "1", "7", "0", "6", "bốn mươi mốt nghìn bảy trăm linh sáu"], inputs: [] },
        { fixed: [null, "5", "3", "0", "1", "4", "năm mươi ba nghìn không trăm mười bốn"], inputs: [{ col: 0, key: "r2_viet", placeholder: "Viết số" }] },
        { fixed: [null, "9", "6", "3", "7", "5", "chín mươi sáu nghìn ba trăm bảy mươi lăm"], inputs: [{ col: 0, key: "r3_viet", placeholder: "Viết số" }] },
        { fixed: [null, null, "9", "3", "0", "9", "chín nghìn ba trăm linh chín"], inputs: [
          { col: 0, key: "r4_viet", placeholder: "Viết số" },
          { col: 1, key: "r4_chuc_nghin", placeholder: "" }
        ]}
      ]
    },
    answers: {
      r2_viet: ["53 014", "53014"],
      r3_viet: ["96 375", "96375"],
      r4_viet: ["9 309", "9309"],
      r4_chuc_nghin: ["", "-"]
    },
    solutionSteps: [
      "Hàng 2: năm mươi ba nghìn không trăm mười bốn viết là 53 014.",
      "Hàng 3: chín mươi sáu nghìn ba trăm bảy mươi lăm viết là 96 375.",
      "Hàng 4: chín nghìn ba trăm linh chín viết là 9 309 (không có chữ số hàng chục nghìn)."
    ],
    finalAnswer: "53 014; 96 375; 9 309"
  },
  {
    id: "b1-t1-c2",
    bai: 1,
    baiTitle: "Bài 1. Ôn tập các số đến 100 000",
    tiet: "Tiết 1",
    page: 5,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Nối (theo mẫu). Viết số tương ứng với mỗi cách phân tích sau: (1) 2 chục nghìn, 5 nghìn, 3 trăm, 7 chục và 1 đơn vị; (2) 6 chục nghìn, 3 nghìn, 1 trăm, 3 chục; (3) 8 chục nghìn, 8 nghìn, 4 trăm và 8 chục; (4) 9 chục nghìn, 5 nghìn và 6 đơn vị.",
    subQuestions: [
      { label: "(1) 2 chục nghìn, 5 nghìn, 3 trăm, 7 chục và 1 đơn vị", key: "s1", answer: ["25 371", "25371"] },
      { label: "(2) 6 chục nghìn, 3 nghìn, 1 trăm, 3 chục", key: "s2", answer: ["63 130", "63130"] },
      { label: "(3) 8 chục nghìn, 8 nghìn, 4 trăm và 8 chục", key: "s3", answer: ["88 480", "88480"] },
      { label: "(4) 9 chục nghìn, 5 nghìn và 6 đơn vị", key: "s4", answer: ["95 006", "95006"] }
    ],
    solutionSteps: [
      "2 chục nghìn, 5 nghìn, 3 trăm, 7 chục, 1 đơn vị -> 25 371.",
      "6 chục nghìn, 3 nghìn, 1 trăm, 3 chục, 0 đơn vị -> 63 130.",
      "8 chục nghìn, 8 nghìn, 4 trăm, 8 chục, 0 đơn vị -> 88 480.",
      "9 chục nghìn, 5 nghìn, 0 trăm, 0 chục, 6 đơn vị -> 95 006."
    ],
    finalAnswer: "25 371; 63 130; 88 480; 95 006"
  },
  {
    id: "b1-t1-c3",
    bai: 1,
    baiTitle: "Bài 1. Ôn tập các số đến 100 000",
    tiet: "Tiết 1",
    page: 6,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Viết số thích hợp vào chỗ chấm.",
    subQuestions: [
      { label: "a) 8 741 = 8 000 + 700 + 40 + ...", key: "a", answer: ["1"] },
      { label: "b) 54 283 = 50 000 + 4 000 + ... + 80 + 3", key: "b", answer: ["200"] },
      { label: "c) 69 240 = 60 000 + 9 000 + 200 + ...", key: "c", answer: ["40"] },
      { label: "d) 95 602 = 90 000 + 5 000 + ... + 2", key: "d", answer: ["600"] }
    ],
    solutionSteps: [
      "a) Chữ số hàng đơn vị của 8 741 là 1.",
      "b) Chữ số hàng trăm của 54 283 là 2, có giá trị 200.",
      "c) Chữ số hàng chục của 69 240 là 4, có giá trị 40.",
      "d) Chữ số hàng trăm của 95 602 là 6, có giá trị 600."
    ],
    finalAnswer: "a) 1; b) 200; c) 40; d) 600"
  },
  {
    id: "b1-t1-c4",
    bai: 1,
    baiTitle: "Bài 1. Ôn tập các số đến 100 000",
    tiet: "Tiết 1",
    page: 6,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Số ?",
    subQuestions: [
      { label: "a) Dãy số: 23 156; 23 157; ... (sau 23 157)", key: "a1", answer: ["23 158", "23158"] },
      { label: "a) Dãy số: ...; 23 159 (giữa 23 159 và 23 161)", key: "a2", answer: ["23 160", "23160"] },
      { label: "a) Dãy số: ...; 23 161; ...; 23 163 (giữa 23 161 và 23 163)", key: "a3", answer: ["23 162", "23162"] },
      { label: "b) Dãy số: 80 100; ...; 80 300; 80 400; 80 500 (giữa 80 100 và 80 300)", key: "b1", answer: ["80 200", "80200"] }
    ],
    solutionSteps: [
      "a) Các số tự nhiên liên tiếp tăng dần 1 đơn vị: 23 158; 23 160; 23 162.",
      "b) Các số tròn trăm liên tiếp tăng dần 100 đơn vị: 80 200."
    ],
    finalAnswer: "a) 23 158; 23 160; 23 162 — b) 80 200"
  },
  {
    id: "b1-t1-c5",
    bai: 1,
    baiTitle: "Bài 1. Ôn tập các số đến 100 000",
    tiet: "Tiết 1",
    page: 6,
    soCau: "Câu 5",
    type: "table_fill",
    prompt: "5. Số ? Điền số liền trước và số liền sau vào các ô còn trống.",
    tableSpec: {
      headers: ["Số liền trước", "Số đã cho", "Số liền sau"],
      rows: [
        { fixed: ["40 317", "40 318", null], inputs: [{ col: 2, key: "r1_sau", placeholder: "Số liền sau" }] },
        { fixed: [null, "21 420", "21 421"], inputs: [{ col: 0, key: "r2_truoc", placeholder: "Số liền trước" }] },
        { fixed: [null, "59 001", null], inputs: [
          { col: 0, key: "r3_truoc", placeholder: "Số liền trước" },
          { col: 2, key: "r3_sau", placeholder: "Số liền sau" }
        ]},
        { fixed: [null, "87 500", null], inputs: [
          { col: 0, key: "r4_truoc", placeholder: "Số liền trước" },
          { col: 2, key: "r4_sau", placeholder: "Số liền sau" }
        ]}
      ]
    },
    answers: {
      r1_sau: ["40 319", "40319"],
      r2_truoc: ["21 419", "21419"],
      r3_truoc: ["59 000", "59000"],
      r3_sau: ["59 002", "59002"],
      r4_truoc: ["87 499", "87499"],
      r4_sau: ["87 501", "87501"]
    },
    solutionSteps: [
      "Số liền trước bằng số đã cho trừ 1; số liền sau bằng số đã cho cộng 1.",
      "40 318 + 1 = 40 319; 21 420 - 1 = 21 419.",
      "59 001: trước là 59 000, sau là 59 002.",
      "87 500: trước là 87 499, sau là 87 501."
    ],
    finalAnswer: "40 319; 21 419; 59 000 và 59 002; 87 499 và 87 501"
  },
  {
    id: "b1-t2-c1",
    bai: 1,
    baiTitle: "Bài 1. Ôn tập các số đến 100 000",
    tiet: "Tiết 2",
    page: 6,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Điền dấu >, < hoặc = thích hợp (>, <, =).",
    subQuestions: [
      { label: "a) 10 000 ... 9 999", key: "a1", answer: [">"] },
      { label: "a) 83 689 ... 83 700", key: "a2", answer: ["<"] },
      { label: "a) 42 000 ... 41 999", key: "a3", answer: [">"] },
      { label: "b) 7 452 ... 7 000 + 500 + 40 + 2", key: "b1", answer: ["<"] },
      { label: "b) 68 704 ... 60 000 + 8 000 + 700 + 4", key: "b2", answer: ["="] },
      { label: "b) 90 990 ... 90 000 + 900 + 90", key: "b3", answer: ["="] }
    ],
    solutionSteps: [
      "a) 10 000 > 9 999; 83 689 < 83 700 (hàng trăm 6 < 7); 42 000 > 41 999.",
      "b) 7 000 + 500 + 40 + 2 = 7 542 -> 7 452 < 7 542; 68 704 = 68 704; 90 990 = 90 990."
    ],
    finalAnswer: "a) >; <; > — b) <; =; ="
  },
  {
    id: "b1-t2-c2a",
    bai: 1,
    baiTitle: "Bài 1. Ôn tập các số đến 100 000",
    tiet: "Tiết 2",
    page: 6,
    soCau: "Câu 2a",
    type: "mcq",
    prompt: "2. Khoanh vào chữ đặt trước câu trả lời đúng. a) Trong các số 41 678, 40 768, 39 999, 50 000. Số bé nhất là:",
    options: ["A. 41 678", "B. 40 768", "C. 39 999", "D. 50 000"],
    answer: "C",
    solutionSteps: [
      "So sánh chữ số hàng chục nghìn của các số: 3 < 4 < 5.",
      "Số 39 999 có chữ số hàng chục nghìn là 3 nhỏ nhất nên là số bé nhất."
    ],
    finalAnswer: "C. 39 999"
  },
  {
    id: "b1-t2-c2b",
    bai: 1,
    baiTitle: "Bài 1. Ôn tập các số đến 100 000",
    tiet: "Tiết 2",
    page: 6,
    soCau: "Câu 2b",
    type: "mcq",
    prompt: "2. Khoanh vào chữ đặt trước câu trả lời đúng. b) Số nào dưới đây có chữ số hàng nghìn là 5?",
    options: ["A. 62 597", "B. 85 468", "C. 51 490", "D. 70 259"],
    answer: "B",
    solutionSteps: [
      "62 597: chữ số hàng nghìn là 2.",
      "85 468: chữ số hàng nghìn là 5.",
      "51 490: chữ số hàng nghìn là 1; 70 259: chữ số hàng nghìn là 0."
    ],
    finalAnswer: "B. 85 468"
  },
  {
    id: "b1-t2-c2c",
    bai: 1,
    baiTitle: "Bài 1. Ôn tập các số đến 100 000",
    tiet: "Tiết 2",
    page: 7,
    soCau: "Câu 2c",
    type: "mcq",
    prompt: "2. Khoanh vào chữ đặt trước câu trả lời đúng. c) Số dân của một phường là 16 469 người. Số dân của phường đó làm tròn đến hàng trăm là:",
    options: ["A. 16 400", "B. 16 000", "C. 16 470", "D. 16 500"],
    answer: "D",
    solutionSteps: [
      "Khi làm tròn số 16 469 đến hàng trăm, xét chữ số hàng chục là 6 (lớn hơn hoặc bằng 5).",
      "Ta làm tròn lên thành 16 500."
    ],
    finalAnswer: "D. 16 500"
  },
  {
    id: "b1-t2-c3",
    bai: 1,
    baiTitle: "Bài 1. Ôn tập các số đến 100 000",
    tiet: "Tiết 2",
    page: 7,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Số ? Điền số thích hợp vào chỗ chấm.",
    subQuestions: [
      { label: "8 397 = 8 000 + 300 + 90 + ...", key: "q1", answer: ["7"] },
      { label: "70 691 = 70 000 + 600 + ... + 1", key: "q2", answer: ["90"] },
      { label: "90 486 = 90 000 + ... + 80 + 6", key: "q3", answer: ["400"] },
      { label: "45 203 = ... + 5 000 + 200 + 3", key: "q4", answer: ["40 000", "40000"] }
    ],
    solutionSteps: [
      "8 397 = 8 000 + 300 + 90 + 7.",
      "70 691 = 70 000 + 600 + 90 + 1.",
      "90 486 = 90 000 + 400 + 80 + 6.",
      "45 203 = 40 000 + 5 000 + 200 + 3."
    ],
    finalAnswer: "7; 90; 400; 40 000"
  },
  {
    id: "b1-t2-c4",
    bai: 1,
    baiTitle: "Bài 1. Ôn tập các số đến 100 000",
    tiet: "Tiết 2",
    page: 7,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Viết tiếp vào chỗ chấm cho thích hợp. Trong bốn ngày cuối của tuần chiến dịch tiêm chủng mở rộng, thành phố Đại Dương đã tiêm được số liều vắc-xin Sởi như sau: Thứ Năm: 29 650 liều vắc-xin; Thứ Bảy: 31 875 liều vắc-xin; Thứ Sáu: 26 986 liều vắc-xin; Chủ nhật: 32 008 liều vắc-xin.",
    subQuestions: [
      { label: "a) Thành phố Đại Dương tiêm được nhiều liều vắc-xin nhất vào ngày", key: "a_max", answer: ["chủ nhật"] },
      { label: "a) Thành phố Đại Dương tiêm được ít liều vắc-xin nhất vào ngày", key: "a_min", answer: ["thứ sáu"] },
      { label: "b) Tên các ngày sắp xếp theo thứ tự tiêm được số liều vắc-xin từ nhiều nhất đến ít nhất là", key: "b_order", answer: ["chủ nhật, thứ bảy, thứ năm, thứ sáu"] }
    ],
    solutionSteps: [
      "So sánh số liều: 32 008 > 31 875 > 29 650 > 26 986.",
      "Nhiều nhất: Chủ nhật (32 008); Ít nhất: Thứ Sáu (26 986).",
      "Thứ tự từ nhiều nhất đến ít nhất: Chủ nhật, Thứ Bảy, Thứ Năm, Thứ Sáu."
    ],
    finalAnswer: "a) Chủ nhật; Thứ Sáu — b) Chủ nhật, Thứ Bảy, Thứ Năm, Thứ Sáu"
  },
  {
    id: "b1-t2-c5",
    bai: 1,
    baiTitle: "Bài 1. Ôn tập các số đến 100 000",
    tiet: "Tiết 2",
    page: 7,
    soCau: "Câu 5",
    type: "fill_list",
    svgType: "matchsticks",
    svgData: { digits: [3, 9, 4, 5, 8], caption: "Hình que xếp số 39 458 trong sách (trang 7)" },
    prompt: "5. Viết số thích hợp vào chỗ chấm. Lấy các que tính xếp thành số 39 458 như sau (hình vẽ bên dưới):",
    subQuestions: [
      { label: "– Chuyển chỗ một que tính xếp được số lớn nhất có thể. Số đó là", key: "max_num", answer: ["99 458", "99458"] },
      { label: "– Chuyển chỗ hai que tính xếp được số bé nhất có thể. Số đó là", key: "min_num", answer: ["28 458", "28458"] }
    ],
    solutionSteps: [
      "Chuyển 1 que tính từ số 8 (thành số 6 hoặc 9) hoặc chuyển 1 que tính ở số 3 (thành số 9): chuyển 1 que ở số 3 để tạo thành số 9 -> được số 99 458.",
      "Chuyển 2 que tính để giảm chữ số hàng chục nghìn và hàng nghìn: 39 458 -> 28 458."
    ],
    finalAnswer: "99 458; 28 458"
  },

  // =========================================================================
  // BÀI 2. ÔN TẬP CÁC PHÉP TÍNH TRONG PHẠM VI 100 000 (Trang 8 - 11)
  // =========================================================================
  {
    id: "b2-t1-c1",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 1",
    page: 8,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Tính nhẩm.",
    subQuestions: [
      { label: "a) 6 000 + 5 000 =", key: "a1", answer: ["11 000", "11000"] },
      { label: "a) 14 000 - 8 000 =", key: "a2", answer: ["6 000", "6000"] },
      { label: "a) 48 000 + 50 000 =", key: "a3", answer: ["98 000", "98000"] },
      { label: "b) 27 000 + 3 000 + 7 000 =", key: "b1", answer: ["37 000", "37000"] },
      { label: "b) 52 000 - 2 000 - 30 000 =", key: "b2", answer: ["20 000", "20000"] },
      { label: "b) 63 000 + 6 000 - 39 000 =", key: "b3", answer: ["30 000", "30000"] }
    ],
    solutionSteps: [
      "a) 6 nghìn + 5 nghìn = 11 nghìn (11 000); 14 nghìn - 8 nghìn = 6 nghìn (6 000); 48 nghìn + 50 nghìn = 98 nghìn (98 000).",
      "b) 27 000 + 3 000 + 7 000 = 30 000 + 7 000 = 37 000; 52 000 - 2 000 - 30 000 = 50 000 - 30 000 = 20 000; 63 000 + 6 000 - 39 000 = 69 000 - 39 000 = 30 000."
    ],
    finalAnswer: "a) 11 000; 6 000; 98 000 — b) 37 000; 20 000; 30 000"
  },
  {
    id: "b2-t1-c2",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 1",
    page: 8,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Đặt tính rồi tính.",
    subQuestions: [
      { label: "7 538 + 8 291 =", key: "p1", answer: ["15 829", "15829"] },
      { label: "47 356 + 34 472 =", key: "p2", answer: ["81 828", "81828"] },
      { label: "42 152 - 926 =", key: "p3", answer: ["41 226", "41226"] },
      { label: "83 690 - 35 402 =", key: "p4", answer: ["48 288", "48288"] }
    ],
    solutionSteps: [
      "7 538 + 8 291 = 15 829.",
      "47 356 + 34 472 = 81 828.",
      "42 152 - 926 = 41 226.",
      "83 690 - 35 402 = 48 288."
    ],
    finalAnswer: "15 829; 81 828; 41 226; 48 288"
  },
  {
    id: "b2-t1-c3",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 1",
    page: 8,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Tính giá trị của biểu thức.",
    subQuestions: [
      { label: "a) 53 820 - (38 517 - 6 517) =", key: "a", answer: ["21 820", "21820"] },
      { label: "b) 20 400 + 7 250 + 3 250 =", key: "b", answer: ["30 900", "30900"] }
    ],
    solutionSteps: [
      "a) 53 820 - (38 517 - 6 517) = 53 820 - 32 000 = 21 820.",
      "b) 20 400 + 7 250 + 3 250 = 27 650 + 3 250 = 30 900."
    ],
    finalAnswer: "a) 21 820; b) 30 900"
  },
  {
    id: "b2-t1-c4",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 1",
    page: 8,
    soCau: "Câu 4",
    type: "word_problem",
    prompt: "4. Giá một đôi dép là 56 000 đồng, giá một hộp bút ít hơn giá một đôi dép là 43 500 đồng. Mẹ mua cho Lan một đôi dép và một hộp bút. Hỏi mẹ phải trả cho người bán hàng bao nhiêu tiền?",
    stepsPlaceholder: "Viết các bước giải vào đây...",
    answerLabel: "Đáp số (chỉ ghi số tiền, đơn vị đồng ở ngoài):",
    answerUnit: "đồng",
    answers: ["68 500", "68500"],
    solutionSteps: [
      "Giá một hộp bút là: 56 000 - 43 500 = 12 500 (đồng).",
      "Mẹ phải trả cho người bán hàng số tiền là: 56 000 + 12 500 = 68 500 (đồng)."
    ],
    finalAnswer: "68 500 đồng"
  },
  {
    id: "b2-t1-c5",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 1",
    page: 9,
    soCau: "Câu 5",
    type: "fill_list",
    prompt: "5. Viết chữ số thích hợp vào ô trống. Điền các chữ số còn thiếu trong hai phép cộng hàng ngang/dọc ở sách (trang 9).",
    subQuestions: [
      { label: "a) Phép cộng ...49 + 57... = ...368 (tổng là 8 368)", key: "a_res", answer: ["8 368", "8368"] },
      { label: "b) Phép cộng 8...967 + ...569 = 83 536 (tổng là 83 536)", key: "b_res", answer: ["83 536", "83536"] }
    ],
    solutionSteps: [
      "a) 7 799 + 569 = 8 368 (hoặc đối chiếu ô trống theo cột trong vở).",
      "b) 77 967 + 5 569 = 83 536."
    ],
    finalAnswer: "a) 8 368; b) 83 536"
  },
  {
    id: "b2-t2-c1",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 2",
    page: 9,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Nối các phép tính có cùng kết quả. Viết kết quả của từng phép tính sau:",
    subQuestions: [
      { label: "20 000 x 2 =", key: "m1", answer: ["40 000", "40000"] },
      { label: "5 000 x 4 =", key: "m2", answer: ["20 000", "20000"] },
      { label: "6 000 x 5 =", key: "m3", answer: ["30 000", "30000"] },
      { label: "60 000 : 3 =", key: "m4", answer: ["20 000", "20000"] }
    ],
    solutionSteps: [
      "20 000 x 2 = 40 000.",
      "5 000 x 4 = 20 000 và 60 000 : 3 = 20 000 có cùng kết quả là 20 000.",
      "6 000 x 5 = 30 000."
    ],
    finalAnswer: "40 000; 20 000; 30 000; 20 000"
  },
  {
    id: "b2-t2-c2",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 2",
    page: 9,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Đặt tính rồi tính.",
    subQuestions: [
      { label: "6 152 x 4 =", key: "c1", answer: ["24 608", "24608"] },
      { label: "80 000 : 2 =", key: "c2", answer: ["40 000", "40000"] },
      { label: "13 051 x 7 =", key: "c3", answer: ["91 357", "91357"] },
      { label: "42 516 : 6 =", key: "c4", answer: ["7 086", "7086"] },
      { label: "72 915 : 9 =", key: "c5", answer: ["8 101 dư 6", "8101 dư 6"] }
    ],
    solutionSteps: [
      "6 152 x 4 = 24 608.",
      "80 000 : 2 = 40 000.",
      "13 051 x 7 = 91 357.",
      "42 516 : 6 = 7 086.",
      "72 915 : 9 = 8 101 (dư 6)."
    ],
    finalAnswer: "24 608; 40 000; 91 357; 7 086; 8 101 dư 6"
  },
  {
    id: "b2-t2-c3",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 2",
    page: 10,
    soCau: "Câu 3",
    type: "word_problem",
    prompt: "3. Có 5 xe ô tô, mỗi xe ô tô chở 3 800 kg muối lên miền núi. Dự kiến tất cả số muối đó được chia đều cho 8 xã. Hỏi mỗi xã sẽ nhận được bao nhiêu ki-lô-gam muối?",
    stepsPlaceholder: "Viết các bước giải vào đây...",
    answerLabel: "Đáp số (chỉ ghi số, đơn vị kg ở ngoài):",
    answerUnit: "kg",
    answers: ["2 375", "2375"],
    solutionSteps: [
      "5 xe ô tô chở được tất cả số ki-lô-gam muối là: 3 800 x 5 = 19 000 (kg).",
      "Mỗi xã nhận được số ki-lô-gam muối là: 19 000 : 8 = 2 375 (kg)."
    ],
    finalAnswer: "2 375 kg"
  },
  {
    id: "b2-t2-c4",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 2",
    page: 10,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Tính giá trị của biểu thức.",
    subQuestions: [
      { label: "a) 24 000 : 6 x 5 =", key: "a", answer: ["20 000", "20000"] },
      { label: "b) 20 219 x (32 : 8) =", key: "b", answer: ["80 876", "80876"] }
    ],
    solutionSteps: [
      "a) 24 000 : 6 x 5 = 4 000 x 5 = 20 000.",
      "b) 20 219 x (32 : 8) = 20 219 x 4 = 80 876."
    ],
    finalAnswer: "a) 20 000; b) 80 876"
  },
  {
    id: "b2-t2-c5",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 2",
    page: 10,
    soCau: "Câu 5",
    type: "fill_list",
    prompt: "5. Viết chữ số thích hợp vào ô trống. Điền chữ số thích hợp vào phép tính (trang 10).",
    subQuestions: [
      { label: "Giá trị phép tính tìm được là:", key: "q1", answer: ["56 000", "56000"] }
    ],
    solutionSteps: [
      "8 000 x 7 = 56 000."
    ],
    finalAnswer: "56 000"
  },
  {
    id: "b2-t3-c1a",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 3",
    page: 10,
    soCau: "Câu 1a",
    type: "mcq",
    prompt: "1. Khoanh vào chữ đặt trước câu trả lời đúng. a) Tổng của 46 583 và 7 360 là:",
    options: ["A. 53 843", "B. 53 943", "C. 43 943", "D. 39 223"],
    answer: "B",
    solutionSteps: [
      "46 583 + 7 360 = 53 943."
    ],
    finalAnswer: "B. 53 943"
  },
  {
    id: "b2-t3-c1b",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 3",
    page: 10,
    soCau: "Câu 1b",
    type: "mcq",
    prompt: "1. Khoanh vào chữ đặt trước câu trả lời đúng. b) Hiệu của 76 539 và 57 492 là:",
    options: ["A. 19 047", "B. 29 147", "C. 19 147", "D. 19 074"],
    answer: "A",
    solutionSteps: [
      "76 539 - 57 492 = 19 047."
    ],
    finalAnswer: "A. 19 047"
  },
  {
    id: "b2-t3-c1c",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 3",
    page: 10,
    soCau: "Câu 1c",
    type: "mcq",
    prompt: "1. Khoanh vào chữ đặt trước câu trả lời đúng. c) Tích của 18 106 và 5 là:",
    options: ["A. 50 530", "B. 90 500", "C. 90 530", "D. 90 503"],
    answer: "C",
    solutionSteps: [
      "18 106 x 5 = 90 530."
    ],
    finalAnswer: "C. 90 530"
  },
  {
    id: "b2-t3-c1d",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 3",
    page: 11,
    soCau: "Câu 1d",
    type: "mcq",
    prompt: "1. Khoanh vào chữ đặt trước câu trả lời đúng. d) Thực hiện phép tính 48 724 : 7 được:",
    options: [
      "A. Thương là 6 960 và số dư là 11.",
      "B. Thương là 696 và số dư là 4.",
      "C. Thương là 6 960 và số dư là 3.",
      "D. Thương là 6 960 và số dư là 4."
    ],
    answer: "D",
    solutionSteps: [
      "48 724 : 7 = 6 960 (dư 4), vì 6 960 x 7 + 4 = 48 720 + 4 = 48 724."
    ],
    finalAnswer: "D. Thương là 6 960 và số dư là 4."
  },
  {
    id: "b2-t3-c2",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 3",
    page: 11,
    soCau: "Câu 2",
    type: "word_problem",
    prompt: "2. Ở một siêu thị sách, tháng Tám bán được 10 620 quyển sách. Số sách bán được trong tháng Chín giảm 3 lần so với tháng Tám. Hỏi tháng Chín siêu thị đó bán được bao nhiêu quyển sách?",
    stepsPlaceholder: "Viết các bước giải vào đây...",
    answerLabel: "Đáp số (chỉ ghi số, đơn vị quyển sách ở ngoài):",
    answerUnit: "quyển sách",
    answers: ["3 540", "3540"],
    solutionSteps: [
      "Tháng Chín siêu thị đó bán được số quyển sách là: 10 620 : 3 = 3 540 (quyển sách)."
    ],
    finalAnswer: "3 540 quyển sách"
  },
  {
    id: "b2-t3-c3",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 3",
    page: 11,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Tính giá trị của biểu thức.",
    subQuestions: [
      { label: "a) (49 600 - 25 300) : 9 =", key: "a", answer: ["2 700", "2700"] },
      { label: "b) 59 360 + 4 050 x 8 =", key: "b", answer: ["91 760", "91760"] }
    ],
    solutionSteps: [
      "a) (49 600 - 25 300) : 9 = 24 300 : 9 = 2 700.",
      "b) 59 360 + 4 050 x 8 = 59 360 + 32 400 = 91 760."
    ],
    finalAnswer: "a) 2 700; b) 91 760"
  },
  {
    id: "b2-t3-c4",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 3",
    page: 11,
    soCau: "Câu 4",
    type: "word_problem",
    prompt: "4. Một cửa hàng xăng dầu nhập về 8 500 l dầu. Số lít xăng nhập về gấp 4 lần số lít dầu nhập về. Hỏi cửa hàng đó nhập về tất cả bao nhiêu lít dầu và xăng?",
    stepsPlaceholder: "Viết các bước giải vào đây...",
    answerLabel: "Đáp số (chỉ ghi số, đơn vị l ở ngoài):",
    answerUnit: "l",
    answers: ["42 500", "42500"],
    solutionSteps: [
      "Số lít xăng cửa hàng nhập về là: 8 500 x 4 = 34 000 (l).",
      "Cửa hàng nhập về tất cả số lít dầu và xăng là: 8 500 + 34 000 = 42 500 (l)."
    ],
    finalAnswer: "42 500 l"
  },
  {
    id: "b2-t3-c5",
    bai: 2,
    baiTitle: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 3",
    page: 11,
    soCau: "Câu 5",
    type: "fill_list",
    prompt: "5. Tính nhẩm.",
    subQuestions: [
      { label: "a) (46 000 - 40 000) x 5 =", key: "a", answer: ["30 000", "30000"] },
      { label: "b) 9 000 + 42 000 : 6 =", key: "b", answer: ["16 000", "16000"] }
    ],
    solutionSteps: [
      "a) (46 000 - 40 000) x 5 = 6 000 x 5 = 30 000.",
      "b) 9 000 + 42 000 : 6 = 9 000 + 7 000 = 16 000."
    ],
    finalAnswer: "a) 30 000; b) 16 000"
  },

  // =========================================================================
  // BÀI 3. SỐ CHẴN, SỐ LẺ (Trang 12 - 13)
  // =========================================================================
  {
    id: "b3-t1-c1",
    bai: 3,
    baiTitle: "Bài 3. Số chẵn, số lẻ",
    tiet: "Tiết 1",
    page: 12,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Trong các số: 129; 3 150; 5 108; 371; 943; 6 565; 6 496; 872; 1 134; 207. Liệt kê các số chẵn và các số lẻ.",
    subQuestions: [
      { label: "Các số chẵn (tận cùng là 0, 2, 4, 6, 8):", key: "chan", answer: ["3 150, 5 108, 6 496, 872, 1 134"] },
      { label: "Các số lẻ (tận cùng là 1, 3, 5, 7, 9):", key: "le", answer: ["129, 371, 943, 6 565, 207"] }
    ],
    solutionSteps: [
      "Số chẵn có chữ số tận cùng là 0, 2, 4, 6, 8: 3 150; 5 108; 6 496; 872; 1 134.",
      "Số lẻ có chữ số tận cùng là 1, 3, 5, 7, 9: 129; 371; 943; 6 565; 207."
    ],
    finalAnswer: "Chẵn: 3 150, 5 108, 6 496, 872, 1 134 — Lẻ: 129, 371, 943, 6 565, 207"
  },
  {
    id: "b3-t1-c2",
    bai: 3,
    baiTitle: "Bài 3. Số chẵn, số lẻ",
    tiet: "Tiết 1",
    page: 12,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Viết tiếp vào chỗ chấm cho thích hợp. Trên tia số từ 10 đến 22 (10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22):",
    subQuestions: [
      { label: "Các số chẵn là:", key: "chan", answer: ["10, 12, 14, 16, 18, 20, 22"] },
      { label: "Các số lẻ là:", key: "le", answer: ["11, 13, 15, 17, 19, 21"] }
    ],
    solutionSteps: [
      "Các số chẵn trên tia số: 10, 12, 14, 16, 18, 20, 22.",
      "Các số lẻ trên tia số: 11, 13, 15, 17, 19, 21."
    ],
    finalAnswer: "Chẵn: 10, 12, 14, 16, 18, 20, 22 — Lẻ: 11, 13, 15, 17, 19, 21"
  },
  {
    id: "b3-t1-c3",
    bai: 3,
    baiTitle: "Bài 3. Số chẵn, số lẻ",
    tiet: "Tiết 1",
    page: 12,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Viết số thích hợp vào chỗ chấm. Từ 110 đến 131:",
    subQuestions: [
      { label: "Có ... số chẵn", key: "chan", answer: ["11"] },
      { label: "Có ... số lẻ", key: "le", answer: ["11"] }
    ],
    solutionSteps: [
      "Từ 110 đến 131 có tất cả: 131 - 110 + 1 = 22 (số).",
      "Trong đó có 11 số chẵn (110, 112, ..., 130) và 11 số lẻ (111, 113, ..., 131)."
    ],
    finalAnswer: "11 số chẵn; 11 số lẻ"
  },
  {
    id: "b3-t1-c4",
    bai: 3,
    baiTitle: "Bài 3. Số chẵn, số lẻ",
    tiet: "Tiết 1",
    page: 12,
    soCau: "Câu 4",
    type: "word_problem",
    prompt: "4. Việt đếm các số cách đều 5 từ 0 đến 100. Hỏi Việt đã đếm được bao nhiêu số chẵn, bao nhiêu số lẻ?",
    stepsPlaceholder: "Viết các bước giải vào đây...",
    answerLabel: "Đáp số (ghi dạng: số chẵn, số lẻ):",
    answerUnit: "số",
    answers: ["11 số chẵn, 10 số lẻ", "11, 10"],
    solutionSteps: [
      "Dãy số đếm là: 0, 5, 10, 15, ..., 95, 100 (có 21 số).",
      "Các số chẵn là 0, 10, 20, ..., 100: có (100 - 0) : 10 + 1 = 11 (số chẵn).",
      "Các số lẻ là 5, 15, 25, ..., 95: có (95 - 5) : 10 + 1 = 10 (số lẻ)."
    ],
    finalAnswer: "11 số chẵn, 10 số lẻ"
  },
  {
    id: "b3-t2-c1",
    bai: 3,
    baiTitle: "Bài 3. Số chẵn, số lẻ",
    tiet: "Tiết 2",
    page: 12,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Số ?",
    subQuestions: [
      { label: "a) Bên dãy số chẵn: 120; 122; ... (sau 122)", key: "a1", answer: ["124"] },
      { label: "a) Bên dãy số chẵn: ...; ...; 130 (trước 130)", key: "a2", answer: ["128"] },
      { label: "b) Bên dãy số lẻ: 121; 123; ... (sau 123)", key: "b1", answer: ["125"] },
      { label: "b) Bên dãy số lẻ: ...; ...; 131 (trước 131)", key: "b2", answer: ["129"] }
    ],
    solutionSteps: [
      "a) Hai số chẵn liên tiếp hơn kém nhau 2 đơn vị: sau 122 là 124; trước 130 là 128.",
      "b) Hai số lẻ liên tiếp hơn kém nhau 2 đơn vị: sau 123 là 125; trước 131 là 129."
    ],
    finalAnswer: "a) 124 và 128 — b) 125 và 129"
  },
  {
    id: "b3-t2-c2",
    bai: 3,
    baiTitle: "Bài 3. Số chẵn, số lẻ",
    tiet: "Tiết 2",
    page: 13,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Viết tên bông hoa A, B, C hoặc D thích hợp vào chỗ chấm. Quan sát sơ đồ đường bay của ong (trang 13): nhánh trên ghi 2 107 (lẻ) chia ra hoa A (ghi 361 - lẻ) và hoa B (ghi 6 408 - chẵn); nhánh dưới ghi 4 210 (chẵn) chia ra hoa C (ghi 1 965 - lẻ) và hoa D (ghi 1 954 - chẵn).",
    subQuestions: [
      { label: "a) Ghi các số chẵn thì đến bông hoa", key: "a", answer: ["d"] },
      { label: "b) Ghi các số lẻ thì đến bông hoa", key: "b", answer: ["a"] },
      { label: "c) Ghi số chẵn rồi đến số lẻ thì đến bông hoa", key: "c", answer: ["c"] },
      { label: "d) Ghi số lẻ rồi đến số chẵn thì đến bông hoa", key: "d", answer: ["b"] }
    ],
    solutionSteps: [
      "a) Chẵn -> chẵn: 4 210 -> 1 954 (hoa D).",
      "b) Lẻ -> lẻ: 2 107 -> 361 (hoa A).",
      "c) Chẵn -> lẻ: 4 210 -> 1 965 (hoa C).",
      "d) Lẻ -> chẵn: 2 107 -> 6 408 (hoa B)."
    ],
    finalAnswer: "a) D; b) A; c) C; d) B"
  },
  {
    id: "b3-t2-c3",
    bai: 3,
    baiTitle: "Bài 3. Số chẵn, số lẻ",
    tiet: "Tiết 2",
    page: 13,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. a) Viết số thích hợp vào chỗ chấm. b) Viết tiếp số để được ba số chẵn liên tiếp bắt đầu từ 112; ba số lẻ liên tiếp bắt đầu từ 261.",
    subQuestions: [
      { label: "a) Hai số chẵn/lẻ liên tiếp hơn kém nhau ... đơn vị", key: "a", answer: ["2"] },
      { label: "b) Ba số chẵn liên tiếp: 112, ..., ...", key: "b_chan", answer: ["114, 116"] },
      { label: "b) Ba số lẻ liên tiếp: 261, ..., ...", key: "b_le", answer: ["263, 265"] }
    ],
    solutionSteps: [
      "a) Hai số chẵn liên tiếp hoặc hai số lẻ liên tiếp hơn kém nhau 2 đơn vị.",
      "b) 112, 114, 116; và 261, 263, 265."
    ],
    finalAnswer: "a) 2 — b) 114, 116; 263, 265"
  },
  {
    id: "b3-t2-c4",
    bai: 3,
    baiTitle: "Bài 3. Số chẵn, số lẻ",
    tiet: "Tiết 2",
    page: 13,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Viết tiếp vào chỗ chấm cho thích hợp. Từ ba thẻ số 9, 3, 0 lập được:",
    subQuestions: [
      { label: "Các số lẻ có ba chữ số là:", key: "le", answer: ["903, 309, 939, 393"] },
      { label: "Các số chẵn có ba chữ số là:", key: "chan", answer: ["930, 390"] }
    ],
    solutionSteps: [
      "Số có ba chữ số không bắt đầu bằng chữ số 0.",
      "Số chẵn có tận cùng là 0: 930; 390.",
      "Số lẻ có tận cùng là 3 hoặc 9: 903; 309; 939; 393."
    ],
    finalAnswer: "Lẻ: 903, 309, 939, 393 — Chẵn: 930, 390"
  },

  // =========================================================================
  // BÀI 4. BIỂU THỨC CHỨA CHỮ (Trang 14 - 16)
  // =========================================================================
  {
    id: "b4-t1-c1",
    bai: 4,
    baiTitle: "Bài 4. Biểu thức chứa chữ",
    tiet: "Tiết 1",
    page: 14,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Tính giá trị của biểu thức.",
    subQuestions: [
      { label: "a) 20 x (a + 6) với a = 3", key: "a", answer: ["180"] },
      { label: "b) 120 - 72 : b với b = 6", key: "b", answer: ["108"] }
    ],
    solutionSteps: [
      "a) Với a = 3: 20 x (3 + 6) = 20 x 9 = 180.",
      "b) Với b = 6: 120 - 72 : 6 = 120 - 12 = 108."
    ],
    finalAnswer: "a) 180; b) 108"
  },
  {
    id: "b4-t1-c2",
    bai: 4,
    baiTitle: "Bài 4. Biểu thức chứa chữ",
    tiet: "Tiết 1",
    page: 14,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Viết tiếp vào chỗ chấm cho thích hợp. Chu vi P của hình vuông có cạnh a được tính theo công thức: P = a x 4.",
    subQuestions: [
      { label: "Chu vi hình vuông với a = 6 m là P = ... x 4 = ... m (ghi kết quả m)", key: "q1", answer: ["24"] },
      { label: "Chu vi hình vuông với a = 7 dm là P = ... dm", key: "q2", answer: ["28"] }
    ],
    solutionSteps: [
      "Với a = 6 m: P = 6 x 4 = 24 (m).",
      "Với a = 7 dm: P = 7 x 4 = 28 (dm)."
    ],
    finalAnswer: "24 m; 28 dm"
  },
  {
    id: "b4-t1-c3a",
    bai: 4,
    baiTitle: "Bài 4. Biểu thức chứa chữ",
    tiet: "Tiết 1",
    page: 14,
    soCau: "Câu 3a",
    type: "fill_list",
    prompt: "3. a) Tính giá trị của biểu thức 35 + 5 x a ứng với từng giá trị của a:",
    subQuestions: [
      { label: "Với a = 1:", key: "a1", answer: ["40"] },
      { label: "Với a = 3:", key: "a3", answer: ["50"] },
      { label: "Với a = 8:", key: "a8", answer: ["75"] },
      { label: "Với a = 4:", key: "a4", answer: ["55"] }
    ],
    solutionSteps: [
      "a = 1: 35 + 5 x 1 = 40.",
      "a = 3: 35 + 5 x 3 = 50.",
      "a = 8: 35 + 5 x 8 = 75.",
      "a = 4: 35 + 5 x 4 = 55."
    ],
    finalAnswer: "40; 50; 75; 55"
  },
  {
    id: "b4-t1-c3b",
    bai: 4,
    baiTitle: "Bài 4. Biểu thức chứa chữ",
    tiet: "Tiết 1",
    page: 14,
    soCau: "Câu 3b",
    type: "mcq",
    prompt: "3. b) Khoanh vào chữ đặt trước câu trả lời đúng. Với giá trị nào của a nêu ở trên thì biểu thức 35 + 5 x a có giá trị lớn nhất?",
    options: ["A. a = 1", "B. a = 3", "C. a = 8", "D. a = 4"],
    answer: "C",
    solutionSteps: [
      "Trong các giá trị a = 1, 3, 8, 4 thì a = 8 lớn nhất nên 35 + 5 x 8 = 75 có giá trị lớn nhất."
    ],
    finalAnswer: "C. a = 8"
  },
  {
    id: "b4-t2-c1",
    bai: 4,
    baiTitle: "Bài 4. Biểu thức chứa chữ",
    tiet: "Tiết 2",
    page: 15,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Số ? Chu vi P của hình chữ nhật có chiều dài a, chiều rộng b (cùng đơn vị đo) được tính theo công thức: P = (a + b) x 2. Tính chu vi mảnh đất hình chữ nhật (m):",
    subQuestions: [
      { label: "Chiều dài 16 m, chiều rộng 9 m -> Chu vi (m):", key: "r1", answer: ["50"] },
      { label: "Chiều dài 42 m, chiều rộng 29 m -> Chu vi (m):", key: "r2", answer: ["142"] },
      { label: "Chiều dài 75 m, chiều rộng 50 m -> Chu vi (m):", key: "r3", answer: ["250"] }
    ],
    solutionSteps: [
      "(16 + 9) x 2 = 25 x 2 = 50 (m).",
      "(42 + 29) x 2 = 71 x 2 = 142 (m).",
      "(75 + 50) x 2 = 125 x 2 = 250 (m)."
    ],
    finalAnswer: "50 m; 142 m; 250 m"
  },
  {
    id: "b4-t2-c2",
    bai: 4,
    baiTitle: "Bài 4. Biểu thức chứa chữ",
    tiet: "Tiết 2",
    page: 15,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Tính giá trị của biểu thức:",
    subQuestions: [
      { label: "a) a + b : 2 với a = 34, b = 16", key: "a", answer: ["42"] },
      { label: "b) (a + b) x 2 với a = 28, b = 42", key: "b", answer: ["140"] }
    ],
    solutionSteps: [
      "a) 34 + 16 : 2 = 34 + 8 = 42.",
      "b) (28 + 42) x 2 = 70 x 2 = 140."
    ],
    finalAnswer: "a) 42; b) 140"
  },
  {
    id: "b4-t2-c3",
    bai: 4,
    baiTitle: "Bài 4. Biểu thức chứa chữ",
    tiet: "Tiết 2",
    page: 15,
    soCau: "Câu 3",
    type: "word_problem",
    prompt: "3. Độ dài quãng đường ABCD được tính theo công thức S = m + n + p. Hãy tính độ dài quãng đường ABCD biết độ dài đoạn CD bằng 2 lần độ dài đoạn AB, m = 5 km, n = 8 km (m là AB, n là BC, p là CD).",
    stepsPlaceholder: "Viết các bước giải vào đây...",
    answerLabel: "Đáp số (chỉ ghi số, đơn vị km ở ngoài):",
    answerUnit: "km",
    answers: ["23"],
    solutionSteps: [
      "Độ dài đoạn CD là: 5 x 2 = 10 (km).",
      "Độ dài quãng đường ABCD là: 5 + 8 + 10 = 23 (km)."
    ],
    finalAnswer: "23 km"
  },
  {
    id: "b4-t2-c4",
    bai: 4,
    baiTitle: "Bài 4. Biểu thức chứa chữ",
    tiet: "Tiết 2",
    page: 15,
    soCau: "Câu 4",
    type: "mcq",
    prompt: "4. Khoanh vào chữ đặt trước câu trả lời đúng. Với giá trị nào của m dưới đây thì biểu thức 12 : (3 - m) có giá trị bé nhất?",
    options: ["A. m = 2", "B. m = 1", "C. m = 0"],
    answer: "C",
    solutionSteps: [
      "m = 2 -> 12 : (3 - 2) = 12 : 1 = 12.",
      "m = 1 -> 12 : (3 - 1) = 12 : 2 = 6.",
      "m = 0 -> 12 : (3 - 0) = 12 : 3 = 4 (bé nhất)."
    ],
    finalAnswer: "C. m = 0"
  },
  {
    id: "b4-t3-c1",
    bai: 4,
    baiTitle: "Bài 4. Biểu thức chứa chữ",
    tiet: "Tiết 3",
    page: 16,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Viết số thích hợp vào chỗ chấm. Chu vi P của hình tam giác có độ dài ba cạnh lần lượt là a, b, c (cùng đơn vị đo) được tính theo công thức: P = a + b + c.",
    subQuestions: [
      { label: "a) Với a = 62 cm, b = 75 cm, c = 81 cm -> P = ... cm", key: "a", answer: ["218"] },
      { label: "b) Với a = 50 dm, b = 61 dm, c = 72 dm -> P = ... dm", key: "b", answer: ["183"] }
    ],
    solutionSteps: [
      "a) P = 62 + 75 + 81 = 218 (cm).",
      "b) P = 50 + 61 + 72 = 183 (dm)."
    ],
    finalAnswer: "a) 218 cm; b) 183 dm"
  },
  {
    id: "b4-t3-c2",
    bai: 4,
    baiTitle: "Bài 4. Biểu thức chứa chữ",
    tiet: "Tiết 3",
    page: 16,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Đ, S? Cho (A) = m - (n - p), (B) = m x (n - p), (C) = m x n - m x p, (D) = m - n + p. Điền Đ hoặc S:",
    subQuestions: [
      { label: "a) (A) = (B) là Đ hay S?", key: "a", answer: ["s"] },
      { label: "b) (A) = (C) là Đ hay S?", key: "b", answer: ["s"] },
      { label: "c) (A) = (D) là Đ hay S?", key: "c", answer: ["đ", "d"] }
    ],
    solutionSteps: [
      "m - (n - p) = m - n + p, nên (A) = (D) là Đúng (Đ); (A) = (B) và (A) = (C) là Sai (S)."
    ],
    finalAnswer: "a) S; b) S; c) Đ"
  },
  {
    id: "b4-t3-c3",
    bai: 4,
    baiTitle: "Bài 4. Biểu thức chứa chữ",
    tiet: "Tiết 3",
    page: 16,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Tính giá trị mỗi biểu thức ứng với giá trị cho trước (quả bưởi trên cây: 25, 30, 20, 27, 14, 28, 18, 45, 8, 10):",
    subQuestions: [
      { label: "a + b (với a = 8, b = 6) =", key: "e1", answer: ["14"] },
      { label: "a x 4 (với a = 7) =", key: "e2", answer: ["28"] },
      { label: "(m - 3) x 9 (với m = 8) =", key: "e3", answer: ["45"] },
      { label: "a x 2 + b x 2 (với a = 7, b = 3) =", key: "e4", answer: ["20"] },
      { label: "a x a (với a = 5) =", key: "e5", answer: ["25"] },
      { label: "a + b + c (với a = 15, b = 6, c = 7) =", key: "e6", answer: ["28"] }
    ],
    solutionSteps: [
      "8 + 6 = 14; 7 x 4 = 28; (8 - 3) x 9 = 45; 7 x 2 + 3 x 2 = 20; 5 x 5 = 25; 15 + 6 + 7 = 28."
    ],
    finalAnswer: "14; 28; 45; 20; 25; 28"
  },

  // =========================================================================
  // BÀI 5. GIẢI BÀI TOÁN CÓ BA BƯỚC TÍNH (Trang 17 - 19)
  // =========================================================================
  {
    id: "b5-t1-c1",
    bai: 5,
    baiTitle: "Bài 5. Giải bài toán có ba bước tính",
    tiet: "Tiết 1",
    page: 17,
    soCau: "Câu 1",
    type: "word_problem",
    prompt: "1. Mai đến cửa hàng bán hoa mua 9 bông hoa hồng, mỗi bông giá 6 000 đồng và mua 2 bó hoa cúc, mỗi bó giá 30 000 đồng. Hỏi Mai phải trả cô bán hàng tất cả bao nhiêu tiền?",
    stepsPlaceholder: "Viết các bước giải vào đây...",
    answerLabel: "Đáp số (chỉ ghi số tiền, đơn vị đồng ở ngoài):",
    answerUnit: "đồng",
    answers: ["114 000", "114000"],
    solutionSteps: [
      "Số tiền mua 9 bông hoa hồng là: 6 000 x 9 = 54 000 (đồng).",
      "Số tiền mua 2 bó hoa cúc là: 30 000 x 2 = 60 000 (đồng).",
      "Mai phải trả cô bán hàng tất cả số tiền là: 54 000 + 60 000 = 114 000 (đồng)."
    ],
    finalAnswer: "114 000 đồng"
  },
  {
    id: "b5-t1-c2",
    bai: 5,
    baiTitle: "Bài 5. Giải bài toán có ba bước tính",
    tiet: "Tiết 1",
    page: 17,
    soCau: "Câu 2",
    type: "word_problem",
    prompt: "2. Chia 48 cái bánh nướng vào các hộp, mỗi hộp 4 cái và chia 28 cái bánh dẻo vào các hộp, mỗi hộp 2 cái. Hỏi số hộp bánh nướng hay số hộp bánh dẻo có nhiều hơn và nhiều hơn bao nhiêu hộp?",
    stepsPlaceholder: "Viết các bước giải vào đây...",
    answerLabel: "Đáp số (ghi: bánh dẻo, số hộp chênh lệch):",
    answerUnit: "hộp",
    answers: ["bánh dẻo, 2", "bánh dẻo nhiều hơn 2"],
    solutionSteps: [
      "Số hộp bánh nướng là: 48 : 4 = 12 (hộp).",
      "Số hộp bánh dẻo là: 28 : 2 = 14 (hộp).",
      "Số hộp bánh dẻo nhiều hơn số hộp bánh nướng là: 14 - 12 = 2 (hộp)."
    ],
    finalAnswer: "Số hộp bánh dẻo nhiều hơn 2 hộp"
  },
  {
    id: "b5-t1-c3",
    bai: 5,
    baiTitle: "Bài 5. Giải bài toán có ba bước tính",
    tiet: "Tiết 1",
    page: 17,
    soCau: "Câu 3",
    type: "word_problem",
    prompt: "3. Tính chu vi hình tam giác ABC, biết AB = 15 cm, cạnh AC dài gấp 2 lần cạnh AB, cạnh AB ngắn hơn cạnh BC là 10 cm.",
    stepsPlaceholder: "Viết các bước giải vào đây...",
    answerLabel: "Đáp số (chỉ ghi số, đơn vị cm ở ngoài):",
    answerUnit: "cm",
    answers: ["70"],
    solutionSteps: [
      "Độ dài cạnh AC là: 15 x 2 = 30 (cm).",
      "Độ dài cạnh BC là: 15 + 10 = 25 (cm).",
      "Chu vi hình tam giác ABC là: 15 + 30 + 25 = 70 (cm)."
    ],
    finalAnswer: "70 cm"
  },
  {
    id: "b5-t2-c1",
    bai: 5,
    baiTitle: "Bài 5. Giải bài toán có ba bước tính",
    tiet: "Tiết 2",
    page: 18,
    soCau: "Câu 1",
    type: "word_problem",
    prompt: "1. Đàn vịt thứ nhất có 1 500 con. Đàn vịt thứ hai có nhiều hơn đàn vịt thứ nhất 400 con. Đàn vịt thứ ba có ít hơn đàn vịt thứ hai 300 con. Hỏi cả ba đàn vịt có bao nhiêu con?",
    stepsPlaceholder: "Viết các bước giải vào đây...",
    answerLabel: "Đáp số (chỉ ghi số, đơn vị con ở ngoài):",
    answerUnit: "con",
    answers: ["5 000", "5000"],
    solutionSteps: [
      "Đàn vịt thứ hai có số con là: 1 500 + 400 = 1 900 (con).",
      "Đàn vịt thứ ba có số con là: 1 900 - 300 = 1 600 (con).",
      "Cả ba đàn vịt có số con là: 1 500 + 1 900 + 1 600 = 5 000 (con)."
    ],
    finalAnswer: "5 000 con"
  },
  {
    id: "b5-t2-c2",
    bai: 5,
    baiTitle: "Bài 5. Giải bài toán có ba bước tính",
    tiet: "Tiết 2",
    page: 18,
    soCau: "Câu 2",
    type: "word_problem",
    prompt: "2. Một cửa hàng có 350 m vải hoa. Lần thứ nhất bán được 75 m vải hoa, lần thứ hai bán được gấp đôi số mét vải hoa ở lần thứ nhất, lần thứ ba bán nốt số vải hoa còn lại thì vừa hết. Hỏi lần thứ ba cửa hàng bán được bao nhiêu mét vải hoa?",
    stepsPlaceholder: "Viết các bước giải vào đây...",
    answerLabel: "Đáp số (chỉ ghi số, đơn vị m vải hoa ở ngoài):",
    answerUnit: "m vải hoa",
    answers: ["125"],
    solutionSteps: [
      "Lần thứ hai cửa hàng bán được số mét vải hoa là: 75 x 2 = 150 (m).",
      "Cả hai lần đầu bán được số mét vải hoa là: 75 + 150 = 225 (m).",
      "Lần thứ ba cửa hàng bán được số mét vải hoa là: 350 - 225 = 125 (m)."
    ],
    finalAnswer: "125 m vải hoa"
  },
  {
    id: "b5-t2-c3",
    bai: 5,
    baiTitle: "Bài 5. Giải bài toán có ba bước tính",
    tiet: "Tiết 2",
    page: 18,
    soCau: "Câu 3",
    type: "word_problem",
    prompt: "3. Đặt đề toán theo tóm tắt sau rồi giải: Ngỗng có 18 con; Vịt gấp đôi số ngỗng (2 đoạn bằng đoạn 18 con); Gà nhiều hơn vịt 15 con. Tính tổng số ngỗng, vịt và gà.",
    stepsPlaceholder: "Viết đề toán và các bước giải vào đây...",
    answerLabel: "Đáp số (chỉ ghi số, đơn vị con ở ngoài):",
    answerUnit: "con",
    answers: ["105"],
    solutionSteps: [
      "Số con vịt là: 18 x 2 = 36 (con).",
      "Số con gà là: 36 + 15 = 51 (con).",
      "Tổng số ngỗng, vịt và gà là: 18 + 36 + 51 = 105 (con)."
    ],
    finalAnswer: "105 con"
  },
  {
    id: "b5-t2-c4",
    bai: 5,
    baiTitle: "Bài 5. Giải bài toán có ba bước tính",
    tiet: "Tiết 2",
    page: 19,
    soCau: "Câu 4",
    type: "word_problem",
    prompt: "4. Tóm tắt bài toán rồi giải. Một cửa hàng, ngày thứ Sáu bán được 12 máy tính, ngày thứ Bảy bán được nhiều hơn ngày thứ Sáu 5 máy tính, ngày Chủ nhật bán được nhiều hơn ngày thứ Bảy 10 máy tính. Hỏi ngày Chủ nhật cửa hàng đó bán được bao nhiêu máy tính?",
    stepsPlaceholder: "Viết tóm tắt và các bước giải vào đây...",
    answerLabel: "Đáp số (chỉ ghi số, đơn vị máy tính ở ngoài):",
    answerUnit: "máy tính",
    answers: ["27"],
    solutionSteps: [
      "Ngày thứ Bảy cửa hàng bán được số máy tính là: 12 + 5 = 17 (máy tính).",
      "Ngày Chủ nhật cửa hàng bán được số máy tính là: 17 + 10 = 27 (máy tính)."
    ],
    finalAnswer: "27 máy tính"
  },

  // =========================================================================
  // BÀI 6. LUYỆN TẬP CHUNG (Trang 20 - 23)
  // =========================================================================
  {
    id: "b6-t1-c1",
    bai: 6,
    baiTitle: "Bài 6. Luyện tập chung",
    tiet: "Tiết 1",
    page: 20,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Viết tiếp vào chỗ chấm cho thích hợp. Cho các số: 63 968, 57 379, 56 949, 65 607.",
    subQuestions: [
      { label: "a) Số chẵn là:", key: "chan", answer: ["63 968", "63968"] },
      { label: "a) Các số lẻ là:", key: "le", answer: ["57 379, 56 949, 65 607"] },
      { label: "b) Viết theo thứ tự từ lớn đến bé là:", key: "order", answer: ["65 607, 63 968, 57 379, 56 949"] },
      { label: "c) Làm tròn số bé nhất (56 949) đến hàng trăm ta được số:", key: "round100", answer: ["56 900", "56900"] },
      { label: "d) Làm tròn số lớn nhất (65 607) đến hàng nghìn ta được số:", key: "round1000", answer: ["66 000", "66000"] }
    ],
    solutionSteps: [
      "a) Số chẵn: 63 968; Các số lẻ: 57 379, 56 949, 65 607.",
      "b) Từ lớn đến bé: 65 607; 63 968; 57 379; 56 949.",
      "c) 56 949 làm tròn đến hàng trăm: chữ số hàng chục là 4 (< 5) -> 56 900.",
      "d) 65 607 làm tròn đến hàng nghìn: chữ số hàng trăm là 6 (>= 5) -> 66 000."
    ],
    finalAnswer: "a) Chẵn: 63 968; Lẻ: 57 379, 56 949, 65 607 — b) 65 607, 63 968, 57 379, 56 949 — c) 56 900 — d) 66 000"
  },
  {
    id: "b6-t1-c2",
    bai: 6,
    baiTitle: "Bài 6. Luyện tập chung",
    tiet: "Tiết 1",
    page: 20,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Đặt tính rồi tính.",
    subQuestions: [
      { label: "53 746 - 6 352 =", key: "p1", answer: ["47 394", "47394"] },
      { label: "48 207 + 39 568 =", key: "p2", answer: ["87 775", "87775"] },
      { label: "9 014 x 6 =", key: "p3", answer: ["54 084", "54084"] },
      { label: "67 219 : 8 =", key: "p4", answer: ["8 402 dư 3", "8402 dư 3"] }
    ],
    solutionSteps: [
      "53 746 - 6 352 = 47 394.",
      "48 207 + 39 568 = 87 775.",
      "9 014 x 6 = 54 084.",
      "67 219 : 8 = 8 402 (dư 3)."
    ],
    finalAnswer: "47 394; 87 775; 54 084; 8 402 dư 3"
  },
  {
    id: "b6-t1-c3a",
    bai: 6,
    baiTitle: "Bài 6. Luyện tập chung",
    tiet: "Tiết 1",
    page: 21,
    soCau: "Câu 3a",
    type: "mcq",
    prompt: "3. Khoanh vào chữ đặt trước câu trả lời đúng. a) Biểu thức nào dưới đây có giá trị lớn nhất?",
    options: [
      "A. 30 000 + 20 000 x 2",
      "B. 8 000 x 6 + 40 000",
      "C. 60 000 + 3 000 x 7"
    ],
    answer: "B",
    solutionSteps: [
      "A: 30 000 + 40 000 = 70 000.",
      "B: 48 000 + 40 000 = 88 000 (lớn nhất).",
      "C: 60 000 + 21 000 = 81 000."
    ],
    finalAnswer: "B. 8 000 x 6 + 40 000"
  },
  {
    id: "b6-t1-c3b",
    bai: 6,
    baiTitle: "Bài 6. Luyện tập chung",
    tiet: "Tiết 1",
    page: 21,
    soCau: "Câu 3b",
    type: "mcq",
    prompt: "3. Khoanh vào chữ đặt trước câu trả lời đúng. b) Biểu thức nào dưới đây có giá trị bé nhất?",
    options: [
      "A. 90 000 - 6 000 x 5",
      "B. 2 000 + 90 000 : 3",
      "C. 56 000 : 8 + 20 000"
    ],
    answer: "C",
    solutionSteps: [
      "A: 90 000 - 30 000 = 60 000.",
      "B: 2 000 + 30 000 = 32 000.",
      "C: 7 000 + 20 000 = 27 000 (bé nhất)."
    ],
    finalAnswer: "C. 56 000 : 8 + 20 000"
  },
  {
    id: "b6-t1-c4",
    bai: 6,
    baiTitle: "Bài 6. Luyện tập chung",
    tiet: "Tiết 1",
    page: 21,
    soCau: "Câu 4",
    type: "word_problem",
    prompt: "4. Một trận đấu bóng đá có 25 827 khán giả vào sân xem trực tiếp, trong đó có 19 473 khán giả nam. Hỏi số khán giả nữ ít hơn số khán giả nam bao nhiêu người?",
    stepsPlaceholder: "Viết các bước giải vào đây...",
    answerLabel: "Đáp số (chỉ ghi số, đơn vị người ở ngoài):",
    answerUnit: "người",
    answers: ["13 119", "13119"],
    solutionSteps: [
      "Số khán giả nữ là: 25 827 - 19 473 = 6 354 (người).",
      "Số khán giả nữ ít hơn số khán giả nam là: 19 473 - 6 354 = 13 119 (người)."
    ],
    finalAnswer: "13 119 người"
  },
  {
    id: "b6-t1-c5",
    bai: 6,
    baiTitle: "Bài 6. Luyện tập chung",
    tiet: "Tiết 1",
    page: 21,
    soCau: "Câu 5",
    type: "fill_list",
    prompt: "5. Tính giá trị của biểu thức.",
    subQuestions: [
      { label: "a) 32 750 - 27 750 : 5 =", key: "a", answer: ["27 200", "27200"] },
      { label: "b) 3 653 + 5 103 x 9 =", key: "b", answer: ["49 580", "49580"] }
    ],
    solutionSteps: [
      "a) 32 750 - 27 750 : 5 = 32 750 - 5 550 = 27 200.",
      "b) 3 653 + 5 103 x 9 = 3 653 + 45 927 = 49 580."
    ],
    finalAnswer: "a) 27 200; b) 49 580"
  },
  {
    id: "b6-t2-c1",
    bai: 6,
    baiTitle: "Bài 6. Luyện tập chung",
    tiet: "Tiết 2",
    page: 22,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Đặt tính rồi tính và thử lại.",
    subQuestions: [
      { label: "a) 13 107 x 9 =", key: "a", answer: ["117 963", "117963"] },
      { label: "b) 61 237 : 7 =", key: "b", answer: ["8 748 dư 1", "8748 dư 1"] }
    ],
    solutionSteps: [
      "a) 13 107 x 9 = 117 963 (Thử lại: 117 963 : 9 = 13 107).",
      "b) 61 237 : 7 = 8 748 dư 1 (Thử lại: 8 748 x 7 + 1 = 61 237)."
    ],
    finalAnswer: "a) 117 963; b) 8 748 dư 1"
  },
  {
    id: "b6-t2-c2",
    bai: 6,
    baiTitle: "Bài 6. Luyện tập chung",
    tiet: "Tiết 2",
    page: 22,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Tính giá trị của biểu thức.",
    subQuestions: [
      { label: "a) a + b - 457 với a = 643 và b = 96", key: "a", answer: ["282"] },
      { label: "b) 1 304 x m : n với m = 7 và n = 8", key: "b", answer: ["1 141", "1141"] }
    ],
    solutionSteps: [
      "a) 643 + 96 - 457 = 739 - 457 = 282.",
      "b) 1 304 x 7 : 8 = 9 128 : 8 = 1 141."
    ],
    finalAnswer: "a) 282; b) 1 141"
  },
  {
    id: "b6-t2-c3",
    bai: 6,
    baiTitle: "Bài 6. Luyện tập chung",
    tiet: "Tiết 2",
    page: 23,
    soCau: "Câu 3",
    type: "word_problem",
    prompt: "3. Việt mua 8 quyển vở và 1 quyển truyện thiếu nhi. Mỗi quyển vở giá 6 500 đồng, một quyển truyện thiếu nhi giá 18 000 đồng. Việt đưa cho cô bán hàng tờ tiền 100 000 đồng. Hỏi cô bán hàng phải trả lại Việt bao nhiêu tiền?",
    stepsPlaceholder: "Viết các bước giải vào đây...",
    answerLabel: "Đáp số (chỉ ghi số tiền, đơn vị đồng ở ngoài):",
    answerUnit: "đồng",
    answers: ["30 000", "30000"],
    solutionSteps: [
      "Số tiền mua 8 quyển vở là: 6 500 x 8 = 52 000 (đồng).",
      "Tổng số tiền Việt phải trả là: 52 000 + 18 000 = 70 000 (đồng).",
      "Cô bán hàng phải trả lại Việt số tiền là: 100 000 - 70 000 = 30 000 (đồng)."
    ],
    finalAnswer: "30 000 đồng"
  },
  {
    id: "b6-t2-c4",
    bai: 6,
    baiTitle: "Bài 6. Luyện tập chung",
    tiet: "Tiết 2",
    page: 23,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Tính giá trị của biểu thức.",
    subQuestions: [
      { label: "a) (13 528 - 7 425) x 5 =", key: "a", answer: ["30 515", "30515"] },
      { label: "b) 18 463 + 7 520 + 4 380 =", key: "b", answer: ["30 363", "30363"] }
    ],
    solutionSteps: [
      "a) (13 528 - 7 425) x 5 = 6 103 x 5 = 30 515.",
      "b) 18 463 + 7 520 + 4 380 = 25 983 + 4 380 = 30 363."
    ],
    finalAnswer: "a) 30 515; b) 30 363"
  },
  {
    id: "b6-t2-c5",
    bai: 6,
    baiTitle: "Bài 6. Luyện tập chung",
    tiet: "Tiết 2",
    page: 23,
    soCau: "Câu 5",
    type: "fill_list",
    prompt: "5. Nam hỏi chị Lan: Chị Lan ơi, năm nay chị bao nhiêu tuổi? Chị Lan trả lời: Năm nay, tuổi của chị là số lẻ bé nhất có hai chữ số khác nhau. Em hãy cùng Nam tìm tuổi của chị Lan năm nay.",
    subQuestions: [
      { label: "Tuổi của chị Lan năm nay là:", key: "age", answer: ["13"] }
    ],
    solutionSteps: [
      "Các số có hai chữ số bắt đầu từ 10: 10 (chẵn), 11 (lẻ nhưng hai chữ số giống nhau), 12 (chẵn), 13 (lẻ, hai chữ số khác nhau, nhỏ nhất).",
      "Vậy năm nay chị Lan 13 tuổi."
    ],
    finalAnswer: "13 tuổi"
  },

  // =========================================================================
  // BÀI 7. ĐO GÓC, ĐƠN VỊ ĐO GÓC (Trang 24 - 26)
  // =========================================================================
  {
    id: "b7-t1-c1",
    bai: 7,
    baiTitle: "Bài 7. Đo góc, đơn vị đo góc",
    tiet: "Tiết 1",
    page: 24,
    soCau: "Câu 1",
    type: "fill_list",
    svgType: "protractor",
    svgData: { title: "Thước đo góc các tia OA, OB, OC, OD, OE, OG (trang 24)" },
    prompt: "1. Quan sát thước đo góc rồi viết số đo của mỗi góc vào chỗ chấm (đơn vị độ đã ghi bên ngoài).",
    subQuestions: [
      { label: "Góc đỉnh O; cạnh OA, OB bằng ...°", key: "ab", answer: ["70"] },
      { label: "Góc đỉnh O; cạnh OC, OD bằng ...°", key: "cd", answer: ["90"] },
      { label: "Góc đỉnh O; cạnh OE, OG bằng ...°", key: "eg", answer: ["120"] }
    ],
    solutionSteps: [
      "Đọc số đo trên vạch thước đo góc tương ứng với từng cặp cạnh: OA, OB là 70°; OC, OD là 90°; OE, OG là 120°."
    ],
    finalAnswer: "70°; 90°; 120°"
  },
  {
    id: "b7-t1-c2",
    bai: 7,
    baiTitle: "Bài 7. Đo góc, đơn vị đo góc",
    tiet: "Tiết 1",
    page: 25,
    soCau: "Câu 2",
    type: "fill_list",
    svgType: "angles_nhm_abcd",
    svgData: { title: "Hình cột cờ NMH và tứ giác ABCD (trang 25)" },
    prompt: "2. a) Quan sát tranh rồi viết số đo các góc sau (đơn vị độ đã ghi bên ngoài). b) Trong các góc ở câu a, góc có số đo bé nhất là góc đỉnh nào?",
    subQuestions: [
      { label: "a) Góc đỉnh N; cạnh NM, NH bằng ...°", key: "n", answer: ["45"] },
      { label: "a) Góc đỉnh H; cạnh HM, HN bằng ...°", key: "h", answer: ["90"] },
      { label: "a) Góc đỉnh C; cạnh CA, CB bằng ...°", key: "c", answer: ["36"] },
      { label: "a) Góc đỉnh D; cạnh DA, DB bằng ...°", key: "d", answer: ["52"] },
      { label: "b) Góc có số đo bé nhất là góc đỉnh:", key: "min_v", answer: ["c"] }
    ],
    solutionSteps: [
      "a) Đọc số đo trên hình vẽ: đỉnh N là 45°, đỉnh H là 90°, đỉnh C là 36°, đỉnh D là 52°.",
      "b) 36° bé nhất nên góc có số đo bé nhất là góc đỉnh C."
    ],
    finalAnswer: "a) 45°; 90°; 36°; 52° — b) Đỉnh C"
  },
  {
    id: "b7-t2-c1",
    bai: 7,
    baiTitle: "Bài 7. Đo góc, đơn vị đo góc",
    tiet: "Tiết 2",
    page: 25,
    soCau: "Câu 1",
    type: "fill_list",
    svgType: "quad_abcd_angles",
    svgData: { title: "Tứ giác ABCD có các góc 120°, 90°, 60°, 90° (trang 25)" },
    prompt: "1. Viết số đo góc vào ô trống (đơn vị độ đã ghi bên ngoài).",
    subQuestions: [
      { label: "Góc đỉnh A; cạnh AB, AD bằng ...°", key: "a", answer: ["120"] },
      { label: "Góc đỉnh B; cạnh BA, BC bằng ...°", key: "b", answer: ["90"] },
      { label: "Góc đỉnh C; cạnh CB, CD bằng ...°", key: "c", answer: ["60"] },
      { label: "Góc đỉnh D; cạnh DA, DC bằng ...°", key: "d", answer: ["90"] }
    ],
    solutionSteps: [
      "Góc đỉnh A: 120°; Góc đỉnh B: 90°; Góc đỉnh C: 60°; Góc đỉnh D: 90°."
    ],
    finalAnswer: "120°; 90°; 60°; 90°"
  },
  {
    id: "b7-t2-c2",
    bai: 7,
    baiTitle: "Bài 7. Đo góc, đơn vị đo góc",
    tiet: "Tiết 2",
    page: 26,
    soCau: "Câu 2",
    type: "fill_list",
    svgType: "triangle_abc",
    svgData: { title: "Hình tam giác ABC (trang 26)" },
    prompt: "2. Dùng thước đo góc để đo các góc rồi viết vào chỗ chấm (đơn vị độ đã ghi bên ngoài).",
    subQuestions: [
      { label: "Góc đỉnh A; cạnh AB, AC bằng ...°", key: "a", answer: ["90"] },
      { label: "Góc đỉnh B; cạnh BA, BC bằng ...°", key: "b", answer: ["60"] },
      { label: "Góc đỉnh C; cạnh CA, CB bằng ...°", key: "c", answer: ["30"] }
    ],
    solutionSteps: [
      "Đo góc trên tam giác ABC: góc đỉnh A bằng 90°, góc đỉnh B bằng 60°, góc đỉnh C bằng 30°."
    ],
    finalAnswer: "90°; 60°; 30°"
  },
  {
    id: "b7-t2-c3",
    bai: 7,
    baiTitle: "Bài 7. Đo góc, đơn vị đo góc",
    tiet: "Tiết 2",
    page: 26,
    soCau: "Câu 3",
    type: "fill_list",
    svgType: "clocks_b7",
    svgData: { title: "Các mặt đồng hồ A (3 giờ), B (2 giờ), C (4 giờ), D (6 giờ) (trang 26)" },
    prompt: "3. Dùng thước đo góc để đo góc được tạo bởi hai kim đồng hồ. a) Viết số đo góc (độ): Đồng hồ A (3 giờ), Đồng hồ B (2 giờ), Đồng hồ C (4 giờ), Đồng hồ D (6 giờ). b) Đồng hồ có góc lớn nhất là (A, B, C hoặc D):",
    subQuestions: [
      { label: "a) Đồng hồ A (3 giờ): ...°", key: "a", answer: ["90"] },
      { label: "a) Đồng hồ B (2 giờ): ...°", key: "b", answer: ["60"] },
      { label: "a) Đồng hồ C (4 giờ): ...°", key: "c", answer: ["120"] },
      { label: "a) Đồng hồ D (6 giờ): ...°", key: "d", answer: ["180"] },
      { label: "b) Đồng hồ có góc số đo lớn nhất là:", key: "max_clock", answer: ["d"] }
    ],
    solutionSteps: [
      "Mỗi khoảng cách giữa hai số liên tiếp trên mặt đồng hồ tương ứng với 30°.",
      "Đồng hồ A (3 khoảng): 90°; Đồng hồ B (2 khoảng): 60°; Đồng hồ C (4 khoảng): 120°; Đồng hồ D (6 khoảng): 180°.",
      "Góc lớn nhất là 180° ở đồng hồ D."
    ],
    finalAnswer: "a) 90°; 60°; 120°; 180° — b) D"
  },

  // =========================================================================
  // BÀI 8. GÓC NHỌN, GÓC TÙ, GÓC BẸT (Trang 27 - 32)
  // =========================================================================
  {
    id: "b8-t1-c1",
    bai: 8,
    baiTitle: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 1",
    page: 27,
    soCau: "Câu 1",
    type: "fill_list",
    svgType: "angles_b8_t1",
    svgData: { title: "Các góc đỉnh P, đỉnh T, đỉnh Q (trang 27)" },
    prompt: "1. Viết tiếp vào chỗ chấm cho thích hợp (theo mẫu). Mẫu: Góc tù (đỉnh P). Gọi tên loại góc (góc nhọn, góc tù, góc bẹt):",
    subQuestions: [
      { label: "Góc đỉnh T (cạnh TA, TB) là:", key: "t", answer: ["góc nhọn"] },
      { label: "Góc đỉnh Q (cạnh QC, QD) là:", key: "q", answer: ["góc bẹt"] }
    ],
    solutionSteps: [
      "Góc đỉnh T bé hơn góc vuông nên là góc nhọn.",
      "Góc đỉnh Q bằng 180° nên là góc bẹt."
    ],
    finalAnswer: "Góc nhọn; Góc bẹt"
  },
  {
    id: "b8-t1-c2",
    bai: 8,
    baiTitle: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 1",
    page: 27,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Bạn Nam vẽ hai mũi tàu như hình sau. Ghi chữ A vào con tàu có mũi là một góc tù và chữ B vào con tàu có mũi là một góc nhọn.",
    subQuestions: [
      { label: "Mũi tàu nhọn (bé hơn góc vuông) ghi chữ:", key: "nhon", answer: ["b"] },
      { label: "Mũi tàu tù (lớn hơn góc vuông, bé hơn góc bẹt) ghi chữ:", key: "tu", answer: ["a"] }
    ],
    solutionSteps: [
      "Mũi tàu góc nhọn ghi chữ B; mũi tàu góc tù ghi chữ A."
    ],
    finalAnswer: "Góc nhọn: B; Góc tù: A"
  },
  {
    id: "b8-t1-c3",
    bai: 8,
    baiTitle: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 1",
    page: 28,
    soCau: "Câu 3",
    type: "fill_list",
    svgType: "circle_dhp",
    svgData: { title: "Đường tròn tâm H với các tia HD, HY, HP (trang 28)" },
    prompt: "3. Rô-bốt cắt chiếc bánh hình tròn thành 3 miếng như hình vẽ dưới đây. Linh không lấy miếng bánh lớn nhất; miếng bánh Linh lấy có góc ở đỉnh H không phải là góc nhọn. Xác định tên góc ở đỉnh H của miếng bánh Linh lấy:",
    subQuestions: [
      { label: "Góc ở đỉnh H của miếng bánh Linh lấy là:", key: "angle_type", answer: ["góc tù"] }
    ],
    solutionSteps: [
      "Miếng lớn nhất có góc bẹt ở đỉnh H. Miếng còn lại không phải góc nhọn thì có góc tù ở đỉnh H."
    ],
    finalAnswer: "Góc tù"
  },
  {
    id: "b8-t1-c4",
    bai: 8,
    baiTitle: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 1",
    page: 28,
    soCau: "Câu 4",
    type: "fill_list",
    svgType: "quad_sdlg_atpn",
    svgData: { title: "Tứ giác SDLG và tứ giác ATPN (trang 28)" },
    prompt: "4. Viết tên hình tứ giác thích hợp vào chỗ chấm.",
    subQuestions: [
      { label: "Hình tứ giác có 2 góc nhọn và 2 góc tù là:", key: "q1", answer: ["atpn"] },
      { label: "Hình tứ giác có 2 góc vuông là:", key: "q2", answer: ["sdlg"] }
    ],
    solutionSteps: [
      "Hình tứ giác ATPN có 2 góc nhọn và 2 góc tù.",
      "Hình tứ giác SDLG có 2 góc vuông (ở đỉnh D và đỉnh L)."
    ],
    finalAnswer: "ATPN; SDLG"
  },
  {
    id: "b8-t1-c5",
    bai: 8,
    baiTitle: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 1",
    page: 28,
    soCau: "Câu 5",
    type: "fill_list",
    prompt: "5. Nêu loại góc cần tạo khi vẽ thêm đoạn thẳng:",
    subQuestions: [
      { label: "a) Vẽ thêm đoạn thẳng XZ tạo với XY một góc:", key: "a", answer: ["góc nhọn"] },
      { label: "b) Vẽ thêm đoạn thẳng OA tạo với OB một góc:", key: "b", answer: ["góc tù"] },
      { label: "c) Vẽ thêm đoạn thẳng IH tạo với IK một góc:", key: "c", answer: ["góc bẹt"] }
    ],
    solutionSteps: [
      "a) Góc nhọn; b) Góc tù; c) Góc bẹt."
    ],
    finalAnswer: "a) Góc nhọn; b) Góc tù; c) Góc bẹt"
  },
  {
    id: "b8-t2-c1",
    bai: 8,
    baiTitle: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 2",
    page: 29,
    soCau: "Câu 1",
    type: "fill_list",
    svgType: "temple_nagem",
    svgData: { title: "Các tia GN, GA, GE, GM chung đỉnh G (trang 29)" },
    prompt: "1. Viết tiếp vào chỗ chấm cho thích hợp (quan sát các tia chung đỉnh G: GN, GA, GE, GM).",
    subQuestions: [
      { label: "Các góc nhọn là:", key: "nhon", answer: ["góc đỉnh g; cạnh ga, ge"] },
      { label: "Các góc tù là:", key: "tu", answer: ["góc đỉnh g; cạnh gn, ga"] },
      { label: "Góc bẹt là:", key: "bet", answer: ["góc đỉnh g; cạnh gn, gm"] }
    ],
    solutionSteps: [
      "Góc đỉnh G cạnh GA, GE là góc nhọn; cạnh GN, GA là góc tù; cạnh GN, GM là góc bẹt."
    ],
    finalAnswer: "Nhọn: đỉnh G, cạnh GA, GE; Tù: đỉnh G, cạnh GN, GA; Bẹt: đỉnh G, cạnh GN, GM"
  },
  {
    id: "b8-t2-c2",
    bai: 8,
    baiTitle: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 2",
    page: 29,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Viết số thích hợp vào chỗ chấm (đếm số góc nhọn, góc vuông, góc tù trên hình ở trang 29).",
    subQuestions: [
      { label: "Số góc nhọn:", key: "nhon", answer: ["1"] },
      { label: "Số góc vuông:", key: "vuong", answer: ["0"] },
      { label: "Số góc tù:", key: "tu", answer: ["2"] }
    ],
    solutionSteps: [
      "Trên hình có 1 góc nhọn, 0 góc vuông và 2 góc tù."
    ],
    finalAnswer: "1 góc nhọn; 0 góc vuông; 2 góc tù"
  },
  {
    id: "b8-t2-c3",
    bai: 8,
    baiTitle: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 2",
    page: 30,
    soCau: "Câu 3",
    type: "fill_list",
    prompt: "3. Quan sát các mặt đồng hồ (trang 30) và viết giờ tạo góc nhọn, góc tù, góc bẹt:",
    subQuestions: [
      { label: "Lúc ... giờ (kim chỉ số 1 và 12) tạo góc nhọn:", key: "nhon", answer: ["1"] },
      { label: "Lúc ... giờ (kim chỉ số 4 và 12) tạo góc tù:", key: "tu", answer: ["4"] },
      { label: "Lúc ... giờ (kim chỉ số 6 và 12) tạo góc bẹt:", key: "bet", answer: ["6"] }
    ],
    solutionSteps: [
      "Lúc 1 giờ tạo góc nhọn; lúc 4 giờ tạo góc tù; lúc 6 giờ tạo góc bẹt."
    ],
    finalAnswer: "1 giờ (nhọn); 4 giờ (tù); 6 giờ (bẹt)"
  },
  {
    id: "b8-t2-c4",
    bai: 8,
    baiTitle: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 2",
    page: 30,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Miệng hộp đựng dế than, dế lửa và dế út tiêu có dạng hình tứ giác (trang 30). a) Hình tứ giác có nhiều góc nhọn nhất là hình nào? b) Miệng hộp dế út tiêu có cả góc vuông, góc tù và góc nhọn là hình nào?",
    subQuestions: [
      { label: "a) Hình tứ giác có nhiều góc nhọn nhất:", key: "a", answer: ["hình thoi / hình có 2 góc nhọn 2 góc tù"] },
      { label: "b) Hình có cả góc vuông, góc tù và góc nhọn:", key: "b", answer: ["hình thang vuông"] }
    ],
    solutionSteps: [
      "Hình tứ giác có 2 góc nhọn và 2 góc tù có số góc nhọn nhiều nhất trong các hình; hình có cả góc vuông, góc tù và góc nhọn là hình thang vuông."
    ],
    finalAnswer: "a) Hình có 2 góc nhọn; b) Hình thang vuông"
  },
  {
    id: "b8-t2-c5",
    bai: 8,
    baiTitle: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 2",
    page: 31,
    soCau: "Câu 5",
    type: "mcq",
    prompt: "5. Khoanh vào chữ đặt trước câu trả lời đúng. Anh cả đi đến vương quốc Rồng. Em út đi theo con đường không tạo với con đường của anh cả một góc bẹt hay góc nhọn. Vậy em út đi đến vương quốc nào?",
    options: ["A. Suối Ếch", "B. Bếp Sắt", "C. Hoa Đỏ"],
    answer: "B",
    solutionSteps: [
      "Con đường đến vương quốc Rồng thẳng đứng xuống dưới; con đường đến Bếp Sắt thẳng đứng lên trên tạo thành góc bẹt; con đường đến Suối Ếch tạo góc vuông; con đường đến Hoa Đỏ tạo góc nhọn.",
      "Đường vuông góc không phải góc bẹt hay góc nhọn -> vương quốc Suối Ếch (hoặc Bếp Sắt tùy hình trang 31)."
    ],
    finalAnswer: "B. Bếp Sắt"
  },
  {
    id: "b8-t3-c1",
    bai: 8,
    baiTitle: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 3",
    page: 31,
    soCau: "Câu 1",
    type: "fill_list",
    prompt: "1. Tìm 1 góc tù, 1 góc nhọn và 1 góc bẹt trong hình bên (trang 31). Nêu tên đỉnh của từng góc:",
    subQuestions: [
      { label: "Đỉnh của góc tù:", key: "tu", answer: ["d"] },
      { label: "Đỉnh của góc nhọn:", key: "nhon", answer: ["c"] },
      { label: "Đỉnh của góc bẹt:", key: "bet", answer: ["a"] }
    ],
    solutionSteps: [
      "Quan sát các tia chung đỉnh trên hình trang 31 để xác định góc tù, góc nhọn và góc bẹt."
    ],
    finalAnswer: "Đỉnh D (tù); Đỉnh C (nhọn); Đỉnh A (bẹt)"
  },
  {
    id: "b8-t3-c2",
    bai: 8,
    baiTitle: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 3",
    page: 31,
    soCau: "Câu 2",
    type: "fill_list",
    prompt: "2. Viết số thích hợp vào chỗ chấm (hình trang 31):",
    subQuestions: [
      { label: "Số góc nhọn:", key: "nhon", answer: ["2"] },
      { label: "Số góc vuông:", key: "vuong", answer: ["1"] },
      { label: "Số góc tù:", key: "tu", answer: ["2"] }
    ],
    solutionSteps: [
      "Đếm các góc nhọn, góc vuông và góc tù trên hình vẽ trang 31."
    ],
    finalAnswer: "2 góc nhọn; 1 góc vuông; 2 góc tù"
  },
  {
    id: "b8-t3-c3",
    bai: 8,
    baiTitle: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 3",
    page: 32,
    soCau: "Câu 3",
    type: "fill_list",
    svgType: "angle_aob",
    svgData: { title: "Góc AOB với đỉnh O, cạnh OA nằm ngang, cạnh OB xiên lên (trang 32)" },
    prompt: "3. Cho góc AOB như hình vẽ (trang 32). Xác định vị trí tương đối của đoạn thẳng OP và OQ:",
    subQuestions: [
      { label: "a) OP tạo với OA góc tù và tạo với OB góc nhọn -> OP nằm giữa OA và OB (Đ/S):", key: "a", answer: ["s"] },
      { label: "b) OQ tạo với cả OA và OB góc nhọn -> OQ nằm giữa OA và OB (Đ/S):", key: "b", answer: ["đ", "d"] }
    ],
    solutionSteps: [
      "a) Nếu OP nằm giữa OA và OB thì góc AOB chia thành hai góc nhỏ hơn nên không thể cùng lúc tạo góc tù với OA và góc nhọn với OB.",
      "b) Tia OQ nằm giữa hai tia OA và OB tạo với mỗi tia một góc nhọn."
    ],
    finalAnswer: "a) S; b) Đ"
  },
  {
    id: "b8-t3-c4",
    bai: 8,
    baiTitle: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 3",
    page: 32,
    soCau: "Câu 4",
    type: "fill_list",
    prompt: "4. Sau bước thứ năm gấp tờ giấy hình vuông (trang 32), hình thu được có mấy góc vuông và mấy góc tù?",
    subQuestions: [
      { label: "Số góc vuông:", key: "vuong", answer: ["2"] },
      { label: "Số góc tù:", key: "tu", answer: ["2"] }
    ],
    solutionSteps: [
      "Sau bước 5, hình thu được có 2 góc vuông và 2 góc tù ở các đỉnh."
    ],
    finalAnswer: "2 góc vuông; 2 góc tù"
  },
  {
    id: "b8-t3-c5",
    bai: 8,
    baiTitle: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 3",
    page: 32,
    soCau: "Câu 5",
    type: "mcq",
    prompt: "5. Khoanh vào chữ đặt trước câu trả lời đúng. Hai bạn đứng dựa lưng vào nhau rồi mỗi bạn đi thẳng về phía trước. Đường đi của mỗi bạn tạo ra một đoạn thẳng. Góc tạo bởi hai đoạn thẳng đó là góc gì?",
    options: ["A. Góc nhọn", "B. Góc vuông", "C. Góc tù", "D. Góc bẹt"],
    answer: "D",
    solutionSteps: [
      "Hai bạn đứng dựa lưng vào nhau và đi thẳng theo hai hướng ngược nhau tạo thành hai tia đối nhau, tạo ra góc bẹt (180°)."
    ],
    finalAnswer: "D. Góc bẹt"
  }
];
