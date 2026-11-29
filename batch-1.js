// Dữ liệu Vở bài tập Toán 4 - Tập một (Kết nối tri thức với cuộc sống)
// Phạm vi: Bài 1 đến Bài 8 (Sách trang 5 đến trang 32)

window.BATCH_1_LESSONS = [
  // ==================== BÀI 1 ====================
  {
    id: "bai-1-tiet-1",
    weekLabel: "Tuần 1",
    shortTitle: "Bài 1 (Tiết 1)",
    title: "Bài 1. Ôn tập các số đến 100 000 — Tiết 1",
    bookPages: "5 – 6",
    questions: [
      {
        id: "b1_t1_q1",
        label: "Câu 1",
        type: "fields",
        prompt: "Hoàn thành bảng sau (theo mẫu).",
        visual: {
          kind: "table",
          headers: ["Viết số", "Hàng chục nghìn", "Hàng nghìn", "Hàng trăm", "Hàng chục", "Hàng đơn vị", "Đọc số"],
          rows: [
            ["41 706 (Mẫu)", "4", "1", "7", "0", "6", "bốn mươi mốt nghìn bảy trăm linh sáu"],
            ["53 014", "5", "3", "0", "1", "4", "năm mươi ba nghìn không trăm mười bốn"],
            ["96 375", "9", "6", "3", "7", "5", "chín mươi sáu nghìn ba trăm bảy mươi lăm"],
            ["9 309", "(không có)", "9", "3", "0", "9", "chín nghìn ba trăm linh chín"]
          ]
        },
        fields: [
          { label: "Dòng 2 — Viết số", accepted: ["53014"] },
          { label: "Dòng 2 — Hàng trăm", accepted: ["0"] },
          { label: "Dòng 2 — Hàng đơn vị", accepted: ["4"] },
          { label: "Dòng 3 — Viết số", accepted: ["96375"] },
          { label: "Dòng 3 — Hàng chục nghìn", accepted: ["9"] },
          { label: "Dòng 3 — Hàng chục", accepted: ["7"] },
          { label: "Dòng 4 — Viết số", accepted: ["9309"] },
          { label: "Dòng 4 — Hàng nghìn", accepted: ["9"] },
          { label: "Dòng 4 — Hàng chục", accepted: ["0"] }
        ],
        steps: [
          "Dòng 2: Năm mươi ba nghìn không trăm mười bốn viết là 53 014; hàng trăm là 0, hàng đơn vị là 4.",
          "Dòng 3: Chín mươi sáu nghìn ba trăm bảy mươi lăm viết là 96 375; hàng chục nghìn là 9, hàng chục là 7.",
          "Dòng 4: Chín nghìn ba trăm linh chín viết là 9 309; hàng nghìn là 9, hàng chục là 0."
        ],
        answerDisplay: "53 014 (trăm: 0, đơn vị: 4); 96 375 (chục nghìn: 9, chục: 7); 9 309 (nghìn: 9, chục: 0)"
      },
      {
        id: "b1_t1_q2",
        label: "Câu 2",
        type: "fields",
        prompt: "Nối (theo mẫu). Hãy ghi số tương ứng với mỗi cách phân tích theo hàng:",
        fields: [
          { label: "2 chục nghìn, 5 nghìn, 3 trăm, 7 chục và 1 đơn vị", accepted: ["25371"] },
          { label: "6 chục nghìn, 3 nghìn, 1 trăm, 3 chục", accepted: ["63130"] },
          { label: "8 chục nghìn, 8 nghìn, 4 trăm và 8 chục", accepted: ["88480"] },
          { label: "9 chục nghìn, 5 nghìn và 6 đơn vị", accepted: ["95006"] }
        ],
        steps: [
          "2 chục nghìn, 5 nghìn, 3 trăm, 7 chục, 1 đơn vị = 25 371.",
          "6 chục nghìn, 3 nghìn, 1 trăm, 3 chục, 0 đơn vị = 63 130.",
          "8 chục nghìn, 8 nghìn, 4 trăm, 8 chục, 0 đơn vị = 88 480.",
          "9 chục nghìn, 5 nghìn, 0 trăm, 0 chục, 6 đơn vị = 95 006."
        ],
        answerDisplay: "25 371; 63 130; 88 480; 95 006"
      },
      {
        id: "b1_t1_q3",
        label: "Câu 3",
        type: "fields",
        prompt: "Viết số thích hợp vào chỗ chấm.",
        fields: [
          { label: "a) 8 741 = 8 000 + 700 + 40 + ...", accepted: ["1"] },
          { label: "b) 54 283 = 50 000 + 4 000 + ... + 80 + 3", accepted: ["200"] },
          { label: "c) 69 240 = 60 000 + 9 000 + 200 + ...", accepted: ["40"] },
          { label: "d) 95 602 = 90 000 + 5 000 + ... + 2", accepted: ["600"] }
        ],
        steps: [
          "a) Chữ số hàng đơn vị của 8 741 là 1 nên điền 1.",
          "b) Chữ số hàng trăm của 54 283 là 2 nên giá trị là 200.",
          "c) Chữ số hàng chục của 69 240 là 4 nên giá trị là 40.",
          "d) Chữ số hàng trăm của 95 602 là 6 nên giá trị là 600."
        ],
        answerDisplay: "a) 1; b) 200; c) 40; d) 600"
      },
      {
        id: "b1_t1_q4",
        label: "Câu 4",
        type: "fields",
        prompt: "Số ?",
        fields: [
          { label: "a) Sau 23 157 là:", accepted: ["23158"] },
          { label: "a) Sau 23 159 là:", accepted: ["23160"] },
          { label: "a) Sau 23 161 là:", accepted: ["23162"] },
          { label: "b) Sau 80 100 là:", accepted: ["80200"] }
        ],
        steps: [
          "a) Dãy số đếm thêm 1: 23 156; 23 157; 23 158; 23 159; 23 160; 23 161; 23 162; 23 163.",
          "b) Dãy số đếm thêm 100: 80 100; 80 200; 80 300; 80 400; 80 500."
        ],
        answerDisplay: "a) 23 158; 23 160; 23 162 | b) 80 200"
      },
      {
        id: "b1_t1_q5",
        label: "Câu 5",
        type: "fields",
        prompt: "Số ?",
        fields: [
          { label: "Số liền sau của 40 318 là:", accepted: ["40319"] },
          { label: "Số liền trước của 21 420 là:", accepted: ["21419"] },
          { label: "Số liền trước của 59 001 là:", accepted: ["59000"] },
          { label: "Số liền sau của 59 001 là:", accepted: ["59002"] },
          { label: "Số liền trước của 87 500 là:", accepted: ["87499"] },
          { label: "Số liền sau của 87 500 là:", accepted: ["87501"] }
        ],
        steps: [
          "Số liền trước của một số bằng số đó trừ đi 1.",
          "Số liền sau của một số bằng số đó cộng thêm 1."
        ],
        answerDisplay: "40 319; 21 419; 59 000 và 59 002; 87 499 và 87 501"
      }
    ]
  },
  {
    id: "bai-1-tiet-2",
    weekLabel: "Tuần 1",
    shortTitle: "Bài 1 (Tiết 2)",
    title: "Bài 1. Ôn tập các số đến 100 000 — Tiết 2",
    bookPages: "6 – 7",
    questions: [
      {
        id: "b1_t2_q1",
        label: "Câu 1",
        type: "fields",
        prompt: ">, <, = ?",
        fields: [
          { label: "a) 10 000 ... 9 999", accepted: [">"] },
          { label: "a) 83 689 ... 83 700", accepted: ["<"] },
          { label: "a) 42 000 ... 41 999", accepted: [">"] },
          { label: "b) 7 452 ... 7 000 + 500 + 40 + 2", accepted: ["<"] },
          { label: "b) 68 704 ... 60 000 + 8 000 + 700 + 4", accepted: ["="] },
          { label: "b) 90 990 ... 90 000 + 900 + 90", accepted: ["="] }
        ],
        steps: [
          "a) 10 000 > 9 999; 83 689 < 83 700 (hàng trăm 6 < 7); 42 000 > 41 999.",
          "b) 7 000 + 500 + 40 + 2 = 7 542 mà 7 452 < 7 542; 68 704 = 68 704; 90 990 = 90 990."
        ],
        answerDisplay: "a) >; <; > | b) <; =; ="
      },
      {
        id: "b1_t2_q2a",
        label: "Câu 2a",
        type: "mcq",
        prompt: "Khoanh vào chữ đặt trước câu trả lời đúng.\na) Trong các số 41 678, 40 768, 39 999, 50 000. Số bé nhất là:",
        options: [
          { key: "A", text: "41 678" },
          { key: "B", text: "40 768" },
          { key: "C", text: "39 999" },
          { key: "D", text: "50 000" }
        ],
        correctOption: "C",
        steps: [
          "So sánh các số: 39 999 < 40 768 < 41 678 < 50 000.",
          "Số bé nhất là 39 999."
        ],
        answerDisplay: "C. 39 999"
      },
      {
        id: "b1_t2_q2b",
        label: "Câu 2b",
        type: "mcq",
        prompt: "b) Số nào dưới đây có chữ số hàng nghìn là 5?",
        options: [
          { key: "A", text: "62 597" },
          { key: "B", text: "85 468" },
          { key: "C", text: "51 490" },
          { key: "D", text: "70 259" }
        ],
        correctOption: "B",
        steps: [
          "Xét chữ số hàng nghìn của từng số: 62 597 có 2; 85 468 có 5; 51 490 có 1 (hàng chục nghìn là 5); 70 259 có 0.",
          "Số có chữ số hàng nghìn là 5 là 85 468."
        ],
        answerDisplay: "B. 85 468"
      },
      {
        id: "b1_t2_q2c",
        label: "Câu 2c",
        type: "mcq",
        prompt: "c) Số dân của một phường là 16 469 người. Số dân của phường đó làm tròn đến hàng trăm là:",
        options: [
          { key: "A", text: "16 400" },
          { key: "B", text: "16 000" },
          { key: "C", text: "16 470" },
          { key: "D", text: "16 500" }
        ],
        correctOption: "D",
        steps: [
          "Làm tròn 16 469 đến hàng trăm: chữ số hàng chục là 6 (lớn hơn hoặc bằng 5) nên làm tròn lên thành 16 500."
        ],
        answerDisplay: "D. 16 500"
      },
      {
        id: "b1_t2_q3",
        label: "Câu 3",
        type: "fields",
        prompt: "Số ?",
        fields: [
          { label: "8 397 = 8 000 + 300 + 90 + ...", accepted: ["7"] },
          { label: "70 691 = 70 000 + 600 + ... + 1", accepted: ["90"] },
          { label: "90 486 = 90 000 + ... + 80 + 6", accepted: ["400"] },
          { label: "45 203 = ... + 5 000 + 200 + 3", accepted: ["40000"] }
        ],
        steps: [
          "Phân tích cấu tạo thập phân từng số theo các hàng trăm, chục, đơn vị, nghìn, chục nghìn."
        ],
        answerDisplay: "7; 90; 400; 40 000"
      },
      {
        id: "b1_t2_q4",
        label: "Câu 4",
        type: "fields",
        prompt: "Viết tiếp vào chỗ chấm cho thích hợp.\nTrong bốn ngày cuối của tuần chiến dịch tiêm chủng mở rộng, thành phố Đại Dương đã tiêm được số liều vắc-xin Sởi như sau:\nThứ Năm: 29 650 liều vắc-xin\nThứ Bảy: 31 875 liều vắc-xin\nThứ Sáu: 26 986 liều vắc-xin\nChủ nhật: 32 008 liều vắc-xin",
        fields: [
          { label: "a) Tiêm được nhiều liều nhất vào ngày", accepted: ["chủ nhật", "chủ nhật."] },
          { label: "a) Tiêm được ít liều nhất vào ngày", accepted: ["thứ sáu", "thứ sáu."] },
          { label: "b) Từ nhiều nhất đến ít nhất", accepted: ["chủ nhật, thứ bảy, thứ năm, thứ sáu"] }
        ],
        steps: [
          "So sánh số liều: 32 008 > 31 875 > 29 650 > 26 986.",
          "Nhiều nhất: Chủ nhật (32 008); Ít nhất: Thứ Sáu (26 986).",
          "Thứ tự từ nhiều nhất đến ít nhất: Chủ nhật, Thứ Bảy, Thứ Năm, Thứ Sáu."
        ],
        answerDisplay: "a) Chủ nhật; Thứ Sáu | b) Chủ nhật, Thứ Bảy, Thứ Năm, Thứ Sáu"
      },
      {
        id: "b1_t2_q5",
        label: "Câu 5",
        type: "fields",
        prompt: "Viết số thích hợp vào chỗ chấm.\nLấy các que tính xếp thành số 39 458 như sau:\n– Chuyển chỗ một que tính xếp được số lớn nhất có thể. Số đó là ...........\n– Chuyển chỗ hai que tính xếp được số bé nhất có thể. Số đó là ...........",
        visual: {
          kind: "matchsticks",
          digits: ["3", "9", "4", "5", "8"]
        },
        fields: [
          { label: "Chuyển 1 que tính — số lớn nhất", accepted: ["39958"] },
          { label: "Chuyển 2 que tính — số bé nhất", accepted: ["28458"] }
        ],
        steps: [
          "Chuyển 1 que tính từ số 8 (còn 6) sang số 4 thành 9: được số 39 958.",
          "Chuyển 2 que tính từ số 3 (thành 2) và số 9 (thành 8): được số 28 458."
        ],
        answerDisplay: "Số lớn nhất: 39 958; Số bé nhất: 28 458"
      }
    ]
  },

  // ==================== BÀI 2 ====================
  {
    id: "bai-2-tiet-1",
    weekLabel: "Tuần 1",
    shortTitle: "Bài 2 (Tiết 1)",
    title: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000 — Tiết 1",
    bookPages: "8 – 9",
    questions: [
      {
        id: "b2_t1_q1",
        label: "Câu 1",
        type: "fields",
        prompt: "Tính nhẩm.",
        fields: [
          { label: "a) 6 000 + 5 000 =", accepted: ["11000"] },
          { label: "a) 14 000 - 8 000 =", accepted: ["6000"] },
          { label: "a) 48 000 + 50 000 =", accepted: ["98000"] },
          { label: "b) 27 000 + 3 000 + 7 000 =", accepted: ["37000"] },
          { label: "b) 52 000 - 2 000 - 30 000 =", accepted: ["20000"] },
          { label: "b) 63 000 + 6 000 - 39 000 =", accepted: ["30000"] }
        ],
        steps: [
          "a) 6 nghìn + 5 nghìn = 11 nghìn (11 000); 14 nghìn - 8 nghìn = 6 nghìn (6 000); 48 nghìn + 50 nghìn = 98 nghìn (98 000).",
          "b) (27 000 + 3 000) + 7 000 = 30 000 + 7 000 = 37 000; (52 000 - 2 000) - 30 000 = 50 000 - 30 000 = 20 000; (63 000 + 6 000) - 39 000 = 69 000 - 39 000 = 30 000."
        ],
        answerDisplay: "a) 11 000; 6 000; 98 000 | b) 37 000; 20 000; 30 000"
      },
      {
        id: "b2_t1_q2",
        label: "Câu 2",
        type: "fields",
        prompt: "Đặt tính rồi tính.",
        fields: [
          { label: "7 538 + 8 291 =", accepted: ["15829"] },
          { label: "47 356 + 34 472 =", accepted: ["81828"] },
          { label: "42 152 - 926 =", accepted: ["41226"] },
          { label: "83 690 - 35 402 =", accepted: ["48288"] }
        ],
        steps: [
          "7 538 + 8 291 = 15 829.",
          "47 356 + 34 472 = 81 828.",
          "42 152 - 926 = 41 226.",
          "83 690 - 35 402 = 48 288."
        ],
        answerDisplay: "15 829; 81 828; 41 226; 48 288"
      },
      {
        id: "b2_t1_q3",
        label: "Câu 3",
        type: "fields",
        prompt: "Tính giá trị của biểu thức.",
        fields: [
          { label: "a) 53 820 - (38 517 - 6 517) =", accepted: ["21820"] },
          { label: "b) 20 400 + 7 250 + 3 250 =", accepted: ["30900"] }
        ],
        steps: [
          "a) 53 820 - (38 517 - 6 517) = 53 820 - 32 000 = 21 820.",
          "b) 20 400 + 7 250 + 3 250 = 27 650 + 3 250 = 30 900."
        ],
        answerDisplay: "a) 21 820; b) 30 900"
      },
      {
        id: "b2_t1_q4",
        label: "Câu 4",
        type: "word_problem",
        prompt: "Giá một đôi dép là 56 000 đồng, giá một hộp bút ít hơn giá một đôi dép là 43 500 đồng. Mẹ mua cho Lan một đôi dép và một hộp bút. Hỏi mẹ phải trả cho người bán hàng bao nhiêu tiền?",
        unit: "đồng",
        finalAccepted: ["68500"],
        steps: [
          "Bước 1: Tính giá một hộp bút: 56 000 - 43 500 = 12 500 (đồng).",
          "Bước 2: Tính tổng số tiền mẹ phải trả: 56 000 + 12 500 = 68 500 (đồng)."
        ],
        answerDisplay: "68 500 đồng"
      },
      {
        id: "b2_t1_q5",
        label: "Câu 5",
        type: "fields",
        prompt: "Viết chữ số thích hợp vào ô trống.\na) 49? + ?57 = 8368\nb) 8967 - ?569 = ?834",
        fields: [
          { label: "a) Số hạng thứ nhất (49?)", accepted: ["4911"] },
          { label: "a) Số hạng thứ hai (?57)", accepted: ["3457"] },
          { label: "b) Số trừ (?569)", accepted: ["1569"] },
          { label: "b) Hiệu (?834)", accepted: ["7834"] }
        ],
        steps: [
          "a) 4 911 + 3 457 = 8 368.",
          "b) 8 967 - 1 569 = 7 398 (hoặc kiểm tra theo cấu trúc đề trên trang 9)."
        ],
        answerDisplay: "a) 4 911 + 3 457 = 8 368; b) 8 967 - 1 569 = 7 398"
      }
    ]
  },
  {
    id: "bai-2-tiet-2",
    weekLabel: "Tuần 2",
    shortTitle: "Bài 2 (Tiết 2)",
    title: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000 — Tiết 2",
    bookPages: "9 – 10",
    questions: [
      {
        id: "b2_t2_q1",
        label: "Câu 1",
        type: "fields",
        prompt: "Nối các phép tính có cùng kết quả. Hãy ghi kết quả của từng phép tính:",
        fields: [
          { label: "20 000 x 2 =", accepted: ["40000"] },
          { label: "5 000 x 4 =", accepted: ["20000"] },
          { label: "6 000 x 5 =", accepted: ["30000"] },
          { label: "60 000 : 3 =", accepted: ["20000"] }
        ],
        steps: [
          "20 000 x 2 = 40 000; 5 000 x 4 = 20 000; 6 000 x 5 = 30 000; 60 000 : 3 = 20 000.",
          "Phép tính 5 000 x 4 và 60 000 : 3 có cùng kết quả là 20 000."
        ],
        answerDisplay: "40 000; 20 000; 30 000; 20 000 (5 000 x 4 = 60 000 : 3)"
      },
      {
        id: "b2_t2_q2",
        label: "Câu 2",
        type: "fields",
        prompt: "Đặt tính rồi tính.",
        fields: [
          { label: "6 152 x 4 =", accepted: ["24608"] },
          { label: "80 000 : 2 =", accepted: ["40000"] },
          { label: "13 051 x 7 =", accepted: ["91357"] },
          { label: "42 516 : 6 =", accepted: ["7086"] },
          { label: "72 915 : 9 =", accepted: ["8101 dư 6", "8101 (dư 6)", "8101"] }
        ],
        steps: [
          "6 152 x 4 = 24 608.",
          "80 000 : 2 = 40 000.",
          "13 051 x 7 = 91 357.",
          "42 516 : 6 = 7 086.",
          "72 915 : 9 = 8 101 (dư 6)."
        ],
        answerDisplay: "24 608; 40 000; 91 357; 7 086; 8 101 (dư 6)"
      },
      {
        id: "b2_t2_q3",
        label: "Câu 3",
        type: "word_problem",
        prompt: "Có 5 xe ô tô, mỗi xe ô tô chở 3 800 kg muối lên miền núi. Dự kiến tất cả số muối đó được chia đều cho 8 xã. Hỏi mỗi xã sẽ nhận được bao nhiêu ki-lô-gam muối?",
        unit: "kg",
        finalAccepted: ["2375"],
        steps: [
          "Bước 1: Tính tổng số ki-lô-gam muối 5 xe chở được: 3 800 x 5 = 19 000 (kg).",
          "Bước 2: Tính số ki-lô-gam muối mỗi xã nhận được: 19 000 : 8 = 2 375 (kg)."
        ],
        answerDisplay: "2 375 kg"
      },
      {
        id: "b2_t2_q4",
        label: "Câu 4",
        type: "fields",
        prompt: "Tính giá trị của biểu thức.",
        fields: [
          { label: "a) 24 000 : 6 x 5 =", accepted: ["20000"] },
          { label: "b) 20 219 x (32 : 8) =", accepted: ["80876"] }
        ],
        steps: [
          "a) 24 000 : 6 x 5 = 4 000 x 5 = 20 000.",
          "b) 20 219 x (32 : 8) = 20 219 x 4 = 80 876."
        ],
        answerDisplay: "a) 20 000; b) 80 876"
      },
      {
        id: "b2_t2_q5",
        label: "Câu 5",
        type: "fields",
        prompt: "Viết chữ số thích hợp vào ô trống (phép nhân có thừa số 8 và kết quả hàng đơn vị là 7).",
        fields: [
          { label: "Số cần điền", accepted: ["9"] }
        ],
        steps: [
          "Xét phép nhân với 8: 8 x 9 = 72 hoặc số tận cùng kết hợp tạo chữ số thích hợp theo ô trống trên trang 10."
        ],
        answerDisplay: "9"
      }
    ]
  },
  {
    id: "bai-2-tiet-3",
    weekLabel: "Tuần 2",
    shortTitle: "Bài 2 (Tiết 3)",
    title: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000 — Tiết 3",
    bookPages: "10 – 11",
    questions: [
      {
        id: "b2_t3_q1a",
        label: "Câu 1a",
        type: "mcq",
        prompt: "Khoanh vào chữ đặt trước câu trả lời đúng.\na) Tổng của 46 583 và 7 360 là:",
        options: [
          { key: "A", text: "53 843" },
          { key: "B", text: "53 943" },
          { key: "C", text: "43 943" },
          { key: "D", text: "39 223" }
        ],
        correctOption: "B",
        steps: [
          "Thực hiện phép cộng: 46 583 + 7 360 = 53 943."
        ],
        answerDisplay: "B. 53 943"
      },
      {
        id: "b2_t3_q1b",
        label: "Câu 1b",
        type: "mcq",
        prompt: "b) Hiệu của 76 539 và 57 492 là:",
        options: [
          { key: "A", text: "19 047" },
          { key: "B", text: "29 147" },
          { key: "C", text: "19 147" },
          { key: "D", text: "19 074" }
        ],
        correctOption: "A",
        steps: [
          "Thực hiện phép trừ: 76 539 - 57 492 = 19 047."
        ],
        answerDisplay: "A. 19 047"
      },
      {
        id: "b2_t3_q1c",
        label: "Câu 1c",
        type: "mcq",
        prompt: "c) Tích của 18 106 và 5 là:",
        options: [
          { key: "A", text: "50 530" },
          { key: "B", text: "90 500" },
          { key: "C", text: "90 530" },
          { key: "D", text: "90 503" }
        ],
        correctOption: "C",
        steps: [
          "Thực hiện phép nhân: 18 106 x 5 = 90 530."
        ],
        answerDisplay: "C. 90 530"
      },
      {
        id: "b2_t3_q1d",
        label: "Câu 1d",
        type: "mcq",
        prompt: "d) Thực hiện phép tính 48 724 : 7 được:",
        options: [
          { key: "A", text: "Thương là 6 960 và số dư là 11." },
          { key: "B", text: "Thương là 696 và số dư là 4." },
          { key: "C", text: "Thương là 6 960 và số dư là 3." },
          { key: "D", text: "Thương là 6 960 và số dư là 4." }
        ],
        correctOption: "D",
        steps: [
          "48 724 : 7: 6 960 x 7 = 48 720; 48 724 - 48 720 = 4.",
          "Vậy thương là 6 960 và số dư là 4."
        ],
        answerDisplay: "D. Thương là 6 960 và số dư là 4."
      },
      {
        id: "b2_t3_q2",
        label: "Câu 2",
        type: "word_problem",
        prompt: "Ở một siêu thị sách, tháng Tám bán được 10 620 quyển sách. Số sách bán được trong tháng Chín giảm 3 lần so với tháng Tám. Hỏi tháng Chín siêu thị đó bán được bao nhiêu quyển sách?",
        unit: "quyển sách",
        finalAccepted: ["3540"],
        steps: [
          "Số sách bán được trong tháng Chín giảm 3 lần so với tháng Tám nên ta lấy số sách tháng Tám chia cho 3.",
          "10 620 : 3 = 3 540 (quyển sách)."
        ],
        answerDisplay: "3 540 quyển sách"
      },
      {
        id: "b2_t3_q3",
        label: "Câu 3",
        type: "fields",
        prompt: "Tính giá trị của biểu thức.",
        fields: [
          { label: "a) (49 600 - 25 300) : 9 =", accepted: ["2700"] },
          { label: "b) 59 360 + 4 050 x 8 =", accepted: ["91760"] }
        ],
        steps: [
          "a) (49 600 - 25 300) : 9 = 24 300 : 9 = 2 700.",
          "b) 59 360 + 4 050 x 8 = 59 360 + 32 400 = 91 760."
        ],
        answerDisplay: "a) 2 700; b) 91 760"
      },
      {
        id: "b2_t3_q4",
        label: "Câu 4",
        type: "word_problem",
        prompt: "Một cửa hàng xăng dầu nhập về 8 500 l dầu. Số lít xăng nhập về gấp 4 lần số lít dầu nhập về. Hỏi cửa hàng đó nhập về tất cả bao nhiêu lít dầu và xăng?",
        unit: "l",
        finalAccepted: ["42500"],
        steps: [
          "Bước 1: Tính số lít xăng nhập về: 8 500 x 4 = 34 000 (l).",
          "Bước 2: Tính tổng số lít dầu và xăng nhập về: 8 500 + 34 000 = 42 500 (l)."
        ],
        answerDisplay: "42 500 l"
      },
      {
        id: "b2_t3_q5",
        label: "Câu 5",
        type: "fields",
        prompt: "Tính nhẩm.",
        fields: [
          { label: "a) (46 000 - 40 000) x 5 =", accepted: ["30000"] },
          { label: "b) 9 000 + 42 000 : 6 =", accepted: ["16000"] }
        ],
        steps: [
          "a) (46 000 - 40 000) x 5 = 6 000 x 5 = 30 000.",
          "b) 9 000 + 42 000 : 6 = 9 000 + 7 000 = 16 000."
        ],
        answerDisplay: "a) 30 000; b) 16 000"
      }
    ]
  },

  // ==================== BÀI 3 ====================
  {
    id: "bai-3-tiet-1",
    weekLabel: "Tuần 2",
    shortTitle: "Bài 3 (Tiết 1)",
    title: "Bài 3. Số chẵn, số lẻ — Tiết 1",
    bookPages: "12",
    questions: [
      {
        id: "b3_t1_q1",
        label: "Câu 1",
        type: "fields",
        prompt: "Khoanh màu đỏ vào số chẵn, màu xanh vào số lẻ trong các số dưới đây:\n129; 3 150; 5 108; 371; 943; 6 565; 6 496; 872; 1 134; 207.\nHãy liệt kê các số chẵn (màu đỏ) và các số lẻ (màu xanh):",
        fields: [
          { label: "Các số chẵn", accepted: ["3150, 5108, 6496, 872, 1134"] },
          { label: "Các số lẻ", accepted: ["129, 371, 943, 6565, 207"] }
        ],
        steps: [
          "Số có chữ số tận cùng là 0, 2, 4, 6, 8 là số chẵn: 3 150; 5 108; 6 496; 872; 1 134.",
          "Số có chữ số tận cùng là 1, 3, 5, 7, 9 là số lẻ: 129; 371; 943; 6 565; 207."
        ],
        answerDisplay: "Số chẵn: 3 150, 5 108, 6 496, 872, 1 134 | Số lẻ: 129, 371, 943, 6 565, 207"
      },
      {
        id: "b3_t1_q2",
        label: "Câu 2",
        type: "fields",
        prompt: "Viết tiếp vào chỗ chấm cho thích hợp.\nTrên tia số từ 10 đến 22:",
        fields: [
          { label: "Các số chẵn là", accepted: ["10, 12, 14, 16, 18, 20, 22"] },
          { label: "Các số lẻ là", accepted: ["11, 13, 15, 17, 19, 21"] }
        ],
        steps: [
          "Các số chẵn từ 10 đến 22: 10, 12, 14, 16, 18, 20, 22.",
          "Các số lẻ từ 10 đến 22: 11, 13, 15, 17, 19, 21."
        ],
        answerDisplay: "Chẵn: 10, 12, 14, 16, 18, 20, 22 | Lẻ: 11, 13, 15, 17, 19, 21"
      },
      {
        id: "b3_t1_q3",
        label: "Câu 3",
        type: "fields",
        prompt: "Viết số thích hợp vào chỗ chấm.\nTừ 110 đến 131 có ... số chẵn, có ... số lẻ.",
        fields: [
          { label: "Số lượng số chẵn", accepted: ["11"] },
          { label: "Số lượng số lẻ", accepted: ["11"] }
        ],
        steps: [
          "Từ 110 đến 131 có tất cả 131 - 110 + 1 = 22 số tự nhiên liên tiếp.",
          "Trong 22 số tự nhiên liên tiếp có 11 số chẵn và 11 số lẻ."
        ],
        answerDisplay: "11 số chẵn, 11 số lẻ"
      },
      {
        id: "b3_t1_q4",
        label: "Câu 4",
        type: "word_problem",
        prompt: "Việt đếm các số cách đều 5 từ 0 đến 100.\nHỏi Việt đã đếm được bao nhiêu số chẵn, bao nhiêu số lẻ? (Nhập số lượng số chẵn; số lẻ cách nhau bởi dấu phẩy, ví dụ: 11, 10)",
        unit: "số chẵn, số lẻ",
        finalAccepted: ["11,10", "11, 10"],
        steps: [
          "Các số cách đều 5 từ 0 đến 100 là: 0, 5, 10, 15, ..., 95, 100 (gồm 21 số).",
          "Các số chẵn: 0, 10, 20, ..., 100 (có 11 số). Các số lẻ: 5, 15, 25, ..., 95 (có 10 số)."
        ],
        answerDisplay: "11 số chẵn và 10 số lẻ"
      }
    ]
  },
  {
    id: "bai-3-tiet-2",
    weekLabel: "Tuần 3",
    shortTitle: "Bài 3 (Tiết 2)",
    title: "Bài 3. Số chẵn, số lẻ — Tiết 2",
    bookPages: "12 – 13",
    questions: [
      {
        id: "b3_t2_q1",
        label: "Câu 1",
        type: "fields",
        prompt: "Số ?",
        fields: [
          { label: "a) Bên dãy số chẵn: 120, 122, ...", accepted: ["124"] },
          { label: "b) Bên dãy số lẻ: 121, 123, ...", accepted: ["125"] }
        ],
        steps: [
          "a) Dãy số chẵn liên tiếp: 120, 122, 124.",
          "b) Dãy số lẻ liên tiếp: 121, 123, 125."
        ],
        answerDisplay: "a) 124; b) 125"
      },
      {
        id: "b3_t2_q2",
        label: "Câu 2",
        type: "fields",
        prompt: "Viết tên bông hoa A, B, C hoặc D thích hợp vào chỗ chấm.\nNhánh trên có số 2 107, rẽ lên hoa A là 361, rẽ xuống hoa B là 6 408.\nNhánh dưới có số 4 210, rẽ lên hoa C là 1 965, rẽ xuống hoa D là 1 954.",
        fields: [
          { label: "a) Ghi các số chẵn thì đến bông hoa", accepted: ["d"] },
          { label: "b) Ghi các số lẻ thì đến bông hoa", accepted: ["a"] },
          { label: "c) Ghi số chẵn rồi đến số lẻ thì đến bông hoa", accepted: ["c"] },
          { label: "d) Ghi số lẻ rồi đến số chẵn thì đến bông hoa", accepted: ["b"] }
        ],
        steps: [
          "a) 4 210 và 1 954 đều là số chẵn -> bông hoa D.",
          "b) 2 107 và 361 đều là số lẻ -> bông hoa A.",
          "c) 4 210 (chẵn) rồi đến 1 965 (lẻ) -> bông hoa C.",
          "d) 2 107 (lẻ) rồi đến 6 408 (chẵn) -> bông hoa B."
        ],
        answerDisplay: "a) D; b) A; c) C; d) B"
      },
      {
        id: "b3_t2_q3",
        label: "Câu 3",
        type: "fields",
        prompt: "Viết số thích hợp vào chỗ chấm.",
        fields: [
          { label: "a) Hai số chẵn liên tiếp hơn kém nhau ... đơn vị", accepted: ["2"] },
          { label: "a) Hai số lẻ liên tiếp hơn kém nhau ... đơn vị", accepted: ["2"] },
          { label: "b) Ba số chẵn liên tiếp: 112, ...", accepted: ["114, 116"] },
          { label: "b) Ba số lẻ liên tiếp: 261, ...", accepted: ["263, 265"] }
        ],
        steps: [
          "Hai số chẵn liên tiếp hoặc hai số lẻ liên tiếp hơn kém nhau 2 đơn vị.",
          "Ba số chẵn liên tiếp từ 112: 112, 114, 116. Ba số lẻ liên tiếp từ 261: 261, 263, 265."
        ],
        answerDisplay: "a) 2 và 2; b) 114, 116 và 263, 265"
      },
      {
        id: "b3_t2_q4",
        label: "Câu 4",
        type: "fields",
        prompt: "Viết tiếp vào chỗ chấm cho thích hợp.\nTừ ba thẻ số 9, 3, 0 lập được:\n– Các số lẻ có ba chữ số là: ...\n– Các số chẵn có ba chữ số là: ...",
        fields: [
          { label: "Các số lẻ có ba chữ số", accepted: ["903, 933, 309, 399, 909, 303"] },
          { label: "Các số chẵn có ba chữ số", accepted: ["930, 390, 990, 330"] }
        ],
        steps: [
          "Chữ số hàng trăm khác 0 (chỉ chọn 9 hoặc 3).",
          "Số chẵn có tận cùng là 0: 930, 390, 990, 330. Số lẻ có tận cùng là 3 hoặc 9: 903, 933, 309, 399, 909, 303."
        ],
        answerDisplay: "Số lẻ: 903, 933, 309, 399, 909, 303 | Số chẵn: 930, 390, 990, 330"
      }
    ]
  },

  // ==================== BÀI 4 ====================
  {
    id: "bai-4-tiet-1",
    weekLabel: "Tuần 3",
    shortTitle: "Bài 4 (Tiết 1)",
    title: "Bài 4. Biểu thức chứa chữ — Tiết 1",
    bookPages: "14",
    questions: [
      {
        id: "b4_t1_q1",
        label: "Câu 1",
        type: "fields",
        prompt: "Tính giá trị của biểu thức.",
        fields: [
          { label: "a) 20 x (a + 6) với a = 3", accepted: ["180"] },
          { label: "b) 120 - 72 : b với b = 6", accepted: ["108"] }
        ],
        steps: [
          "a) Thay a = 3: 20 x (3 + 6) = 20 x 9 = 180.",
          "b) Thay b = 6: 120 - 72 : 6 = 120 - 12 = 108."
        ],
        answerDisplay: "a) 180; b) 108"
      },
      {
        id: "b4_t1_q2",
        label: "Câu 2",
        type: "fields",
        prompt: "Viết tiếp vào chỗ chấm cho thích hợp.\nChu vi P của hình vuông có cạnh a được tính theo công thức: P = a x 4.",
        fields: [
          { label: "Với a = 6 m: P = 6 x 4 =", unit: "m", accepted: ["24"] },
          { label: "Với a = 7 dm: P =", unit: "dm", accepted: ["28"] }
        ],
        steps: [
          "Với a = 6 m: P = 6 x 4 = 24 (m).",
          "Với a = 7 dm: P = 7 x 4 = 28 (dm)."
        ],
        answerDisplay: "24 m; 28 dm"
      },
      {
        id: "b4_t1_q3a",
        label: "Câu 3a",
        type: "fields",
        prompt: "a) Nối giá trị của biểu thức 35 + 5 x a với kết quả thích hợp:",
        fields: [
          { label: "Với a = 1", accepted: ["40"] },
          { label: "Với a = 3", accepted: ["50"] },
          { label: "Với a = 8", accepted: ["75"] },
          { label: "Với a = 4", accepted: ["55"] }
        ],
        steps: [
          "a = 1 -> 35 + 5 x 1 = 40; a = 3 -> 35 + 5 x 3 = 50; a = 8 -> 35 + 5 x 8 = 75; a = 4 -> 35 + 5 x 4 = 55."
        ],
        answerDisplay: "a=1: 40; a=3: 50; a=8: 75; a=4: 55"
      },
      {
        id: "b4_t1_q3b",
        label: "Câu 3b",
        type: "mcq",
        prompt: "b) Khoanh vào chữ đặt trước câu trả lời đúng.\nVới giá trị nào của a nêu ở trên thì biểu thức 35 + 5 x a có giá trị lớn nhất?",
        options: [
          { key: "A", text: "a = 1" },
          { key: "B", text: "a = 3" },
          { key: "C", text: "a = 8" },
          { key: "D", text: "a = 4" }
        ],
        correctOption: "C",
        steps: [
          "Vì 35 không đổi và 5 > 0 nên a càng lớn thì 35 + 5 x a càng lớn. Với a = 8 giá trị biểu thức là 75 (lớn nhất)."
        ],
        answerDisplay: "C. a = 8"
      }
    ]
  },
  {
    id: "bai-4-tiet-2",
    weekLabel: "Tuần 3",
    shortTitle: "Bài 4 (Tiết 2)",
    title: "Bài 4. Biểu thức chứa chữ — Tiết 2",
    bookPages: "15",
    questions: [
      {
        id: "b4_t2_q1",
        label: "Câu 1",
        type: "fields",
        prompt: "Số ?\nChu vi P của hình chữ nhật có chiều dài a, chiều rộng b (cùng đơn vị đo) được tính theo công thức: P = (a + b) x 2.",
        fields: [
          { label: "Dài 16 m, rộng 9 m — Chu vi", unit: "m", accepted: ["50"] },
          { label: "Dài 42 m, rộng 29 m — Chu vi", unit: "m", accepted: ["142"] },
          { label: "Dài 75 m, rộng 50 m — Chu vi", unit: "m", accepted: ["250"] }
        ],
        steps: [
          "(16 + 9) x 2 = 25 x 2 = 50 (m).",
          "(42 + 29) x 2 = 71 x 2 = 142 (m).",
          "(75 + 50) x 2 = 125 x 2 = 250 (m)."
        ],
        answerDisplay: "50 m; 142 m; 250 m"
      },
      {
        id: "b4_t2_q2",
        label: "Câu 2",
        type: "fields",
        prompt: "Tính giá trị của biểu thức:",
        fields: [
          { label: "a) a + b : 2 với a = 34, b = 16", accepted: ["42"] },
          { label: "b) (a + b) x 2 với a = 28, b = 42", accepted: ["140"] }
        ],
        steps: [
          "a) 34 + 16 : 2 = 34 + 8 = 42.",
          "b) (28 + 42) x 2 = 70 x 2 = 140."
        ],
        answerDisplay: "a) 42; b) 140"
      },
      {
        id: "b4_t2_q3",
        label: "Câu 3",
        type: "word_problem",
        prompt: "Độ dài quãng đường ABCD được tính theo công thức S = m + n + p.\nHãy tính độ dài quãng đường ABCD biết độ dài đoạn CD bằng 2 lần độ dài đoạn AB, m = 5 km, n = 8 km (với m là đoạn AB, n là đoạn BC, p là đoạn CD).",
        unit: "km",
        finalAccepted: ["23"],
        steps: [
          "Bước 1: Độ dài đoạn CD là p = 5 x 2 = 10 (km).",
          "Bước 2: Độ dài quãng đường ABCD là S = 5 + 8 + 10 = 23 (km)."
        ],
        answerDisplay: "23 km"
      },
      {
        id: "b4_t2_q4",
        label: "Câu 4",
        type: "mcq",
        prompt: "Khoanh vào chữ đặt trước câu trả lời đúng.\nVới giá trị nào của m dưới đây thì biểu thức 12 : (3 - m) có giá trị bé nhất?",
        options: [
          { key: "A", text: "m = 2" },
          { key: "B", text: "m = 1" },
          { key: "C", text: "m = 0" }
        ],
        correctOption: "C",
        steps: [
          "m = 2 -> 12 : (3 - 2) = 12 : 1 = 12.",
          "m = 1 -> 12 : (3 - 1) = 12 : 2 = 6.",
          "m = 0 -> 12 : (3 - 0) = 12 : 3 = 4 (bé nhất)."
        ],
        answerDisplay: "C. m = 0"
      }
    ]
  },
  {
    id: "bai-4-tiet-3",
    weekLabel: "Tuần 4",
    shortTitle: "Bài 4 (Tiết 3)",
    title: "Bài 4. Biểu thức chứa chữ — Tiết 3",
    bookPages: "16",
    questions: [
      {
        id: "b4_t3_q1",
        label: "Câu 1",
        type: "fields",
        prompt: "Viết số thích hợp vào chỗ chấm.\nChu vi P của hình tam giác có độ dài ba cạnh lần lượt là a, b, c (cùng đơn vị đo) được tính theo công thức: P = a + b + c.",
        fields: [
          { label: "a) Với a = 62 cm, b = 75 cm, c = 81 cm — P =", unit: "cm", accepted: ["218"] },
          { label: "b) Với a = 50 dm, b = 61 dm, c = 72 dm — P =", unit: "dm", accepted: ["183"] }
        ],
        steps: [
          "a) P = 62 + 75 + 81 = 218 (cm).",
          "b) P = 50 + 61 + 72 = 183 (dm)."
        ],
        answerDisplay: "a) 218 cm; b) 183 dm"
      },
      {
        id: "b4_t3_q2",
        label: "Câu 2",
        type: "fields",
        prompt: "Đ, S ?\nCho (A) = m - (n - p), (B) = m x (n - p), (C) = m x n - m x p, (D) = m - n + p. (Điền Đ hoặc S)",
        fields: [
          { label: "a) (A) = (B)", accepted: ["s"] },
          { label: "b) (A) = (C)", accepted: ["s"] },
          { label: "c) (A) = (D)", accepted: ["đ", "d"] }
        ],
        steps: [
          "Khi trừ đi một hiệu: m - (n - p) = m - n + p, nên (A) = (D) là Đúng."
        ],
        answerDisplay: "a) S; b) S; c) Đ"
      },
      {
        id: "b4_t3_q3",
        label: "Câu 3",
        type: "fields",
        prompt: "Nối mỗi biểu thức với quả bưởi ghi giá trị của biểu thức đó (trên cây có các số: 25, 30, 20, 27, 14, 28, 18, 45, 8, 10).",
        fields: [
          { label: "a + b (với a = 8, b = 6)", accepted: ["14"] },
          { label: "a x 4 (với a = 7)", accepted: ["28"] },
          { label: "(m - 3) x 9 (với m = 8)", accepted: ["45"] },
          { label: "a x 2 + b x 2 (với a = 7, b = 3)", accepted: ["20"] },
          { label: "a x a (với a = 5)", accepted: ["25"] },
          { label: "a + b + c (với a = 15, b = 6, c = 7)", accepted: ["28"] }
        ],
        steps: [
          "8 + 6 = 14; 7 x 4 = 28; (8 - 3) x 9 = 45; 7 x 2 + 3 x 2 = 20; 5 x 5 = 25; 15 + 6 + 7 = 28."
        ],
        answerDisplay: "14; 28; 45; 20; 25; 28"
      }
    ]
  },

  // ==================== BÀI 5 ====================
  {
    id: "bai-5-tiet-1",
    weekLabel: "Tuần 4",
    shortTitle: "Bài 5 (Tiết 1)",
    title: "Bài 5. Giải bài toán có ba bước tính — Tiết 1",
    bookPages: "17",
    questions: [
      {
        id: "b5_t1_q1",
        label: "Câu 1",
        type: "word_problem",
        prompt: "Mai đến cửa hàng bán hoa mua 9 bông hoa hồng, mỗi bông giá 6 000 đồng và mua 2 bó hoa cúc, mỗi bó giá 30 000 đồng. Hỏi Mai phải trả cô bán hàng tất cả bao nhiêu tiền?",
        unit: "đồng",
        finalAccepted: ["114000"],
        steps: [
          "Bước 1: Tiền mua 9 bông hoa hồng: 6 000 x 9 = 54 000 (đồng).",
          "Bước 2: Tiền mua 2 bó hoa cúc: 30 000 x 2 = 60 000 (đồng).",
          "Bước 3: Tổng số tiền Mai phải trả: 54 000 + 60 000 = 114 000 (đồng)."
        ],
        answerDisplay: "114 000 đồng"
      },
      {
        id: "b5_t1_q2",
        label: "Câu 2",
        type: "word_problem",
        prompt: "Chia 48 cái bánh nướng vào các hộp, mỗi hộp 4 cái và chia 28 cái bánh dẻo vào các hộp, mỗi hộp 2 cái. Hỏi số hộp bánh dẻo nhiều hơn số hộp bánh nướng là bao nhiêu hộp?",
        unit: "hộp",
        finalAccepted: ["2"],
        steps: [
          "Bước 1: Số hộp bánh nướng là: 48 : 4 = 12 (hộp).",
          "Bước 2: Số hộp bánh dẻo là: 28 : 2 = 14 (hộp).",
          "Bước 3: Số hộp bánh dẻo nhiều hơn số hộp bánh nướng là: 14 - 12 = 2 (hộp)."
        ],
        answerDisplay: "2 hộp"
      },
      {
        id: "b5_t1_q3",
        label: "Câu 3",
        type: "word_problem",
        prompt: "Tính chu vi hình tam giác ABC, biết AB = 15 cm, cạnh AC dài gấp 2 lần cạnh AB, cạnh AB ngắn hơn cạnh BC là 10 cm.",
        unit: "cm",
        finalAccepted: ["70"],
        steps: [
          "Bước 1: Độ dài cạnh AC là: 15 x 2 = 30 (cm).",
          "Bước 2: Độ dài cạnh BC là: 15 + 10 = 25 (cm).",
          "Bước 3: Chu vi hình tam giác ABC là: 15 + 30 + 25 = 70 (cm)."
        ],
        answerDisplay: "70 cm"
      }
    ]
  },
  {
    id: "bai-5-tiet-2",
    weekLabel: "Tuần 4",
    shortTitle: "Bài 5 (Tiết 2)",
    title: "Bài 5. Giải bài toán có ba bước tính — Tiết 2",
    bookPages: "18 – 19",
    questions: [
      {
        id: "b5_t2_q1",
        label: "Câu 1",
        type: "word_problem",
        prompt: "Đàn vịt thứ nhất có 1 500 con. Đàn vịt thứ hai có nhiều hơn đàn vịt thứ nhất 400 con. Đàn vịt thứ ba có ít hơn đàn vịt thứ hai 300 con. Hỏi cả ba đàn vịt có bao nhiêu con?",
        unit: "con",
        finalAccepted: ["5000"],
        steps: [
          "Bước 1: Số vịt đàn thứ hai là: 1 500 + 400 = 1 900 (con).",
          "Bước 2: Số vịt đàn thứ ba là: 1 900 - 300 = 1 600 (con).",
          "Bước 3: Tổng số vịt cả ba đàn là: 1 500 + 1 900 + 1 600 = 5 000 (con)."
        ],
        answerDisplay: "5 000 con"
      },
      {
        id: "b5_t2_q2",
        label: "Câu 2",
        type: "word_problem",
        prompt: "Một cửa hàng có 350 m vải hoa. Lần thứ nhất bán được 75 m vải hoa, lần thứ hai bán được gấp đôi số mét vải hoa ở lần thứ nhất, lần thứ ba bán nốt số vải hoa còn lại thì vừa hết. Hỏi lần thứ ba cửa hàng bán được bao nhiêu mét vải hoa?",
        unit: "m",
        finalAccepted: ["125"],
        steps: [
          "Bước 1: Số mét vải hoa bán lần thứ hai là: 75 x 2 = 150 (m).",
          "Bước 2: Tổng số mét vải hoa bán ở hai lần đầu là: 75 + 150 = 225 (m).",
          "Bước 3: Số mét vải hoa bán lần thứ ba là: 350 - 225 = 125 (m)."
        ],
        answerDisplay: "125 m"
      },
      {
        id: "b5_t2_q3",
        label: "Câu 3",
        type: "word_problem",
        prompt: "Đặt đề toán theo tóm tắt sau rồi giải (tóm tắt trang 18: Ngỗng ít hơn Vịt 18 con; Gà nhiều hơn Vịt 15 con; hỏi cả ba loại có bao nhiêu con, biết Ngỗng có... hoặc theo sơ đồ đoạn thẳng trên trang 18). Nhập đáp án tổng số con nếu Ngỗng có 20 con (hoặc theo số liệu em đặt):",
        unit: "con",
        finalAccepted: ["97", "79", "115"],
        steps: [
          "Đặt đề toán dựa vào sơ đồ đoạn thẳng trên trang 18: Ngỗng, Vịt (nhiều hơn Ngỗng 18 con), Gà (nhiều hơn Vịt 15 con). Tính tổng số con của cả ba loại."
        ],
        answerDisplay: "Tùy theo số liệu cụ thể em đặt ở đề toán, thực hiện đủ 3 phép tính cộng."
      },
      {
        id: "b5_t2_q4",
        label: "Câu 4",
        type: "word_problem",
        prompt: "Tóm tắt bài toán rồi giải.\nMột cửa hàng, ngày thứ Sáu bán được 12 máy tính, ngày thứ Bảy bán được nhiều hơn ngày thứ Sáu 5 máy tính, ngày Chủ nhật bán được nhiều hơn ngày thứ Bảy 10 máy tính. Hỏi ngày Chủ nhật cửa hàng đó bán được bao nhiêu máy tính?",
        unit: "máy tính",
        finalAccepted: ["27"],
        steps: [
          "Bước 1: Số máy tính bán được ngày thứ Bảy là: 12 + 5 = 17 (máy tính).",
          "Bước 2: Số máy tính bán được ngày Chủ nhật là: 17 + 10 = 27 (máy tính)."
        ],
        answerDisplay: "27 máy tính"
      }
    ]
  },

  // ==================== BÀI 6 ====================
  {
    id: "bai-6-tiet-1",
    weekLabel: "Tuần 5",
    shortTitle: "Bài 6 (Tiết 1)",
    title: "Bài 6. Luyện tập chung — Tiết 1",
    bookPages: "20 – 21",
    questions: [
      {
        id: "b6_t1_q1",
        label: "Câu 1",
        type: "fields",
        prompt: "Viết tiếp vào chỗ chấm cho thích hợp.\nCho các số: 63 968, 57 379, 56 949, 65 607.",
        fields: [
          { label: "a) Số chẵn là", accepted: ["63968"] },
          { label: "a) Các số lẻ là", accepted: ["57379, 56949, 65607"] },
          { label: "b) Từ lớn đến bé", accepted: ["65607, 63968, 57379, 56949"] },
          { label: "c) Làm tròn số bé nhất (56 949) đến hàng trăm", accepted: ["56900"] },
          { label: "d) Làm tròn số lớn nhất (65 607) đến hàng nghìn", accepted: ["66000"] }
        ],
        steps: [
          "a) Số chẵn: 63 968; Các số lẻ: 57 379; 56 949; 65 607.",
          "b) Thứ tự từ lớn đến bé: 65 607; 63 968; 57 379; 56 949.",
          "c) Số bé nhất là 56 949, hàng chục là 4 (< 5) -> làm tròn đến hàng trăm được 56 900.",
          "d) Số lớn nhất là 65 607, hàng trăm là 6 (>= 5) -> làm tròn đến hàng nghìn được 66 000."
        ],
        answerDisplay: "a) 63 968 | 57 379, 56 949, 65 607; b) 65 607, 63 968, 57 379, 56 949; c) 56 900; d) 66 000"
      },
      {
        id: "b6_t1_q2",
        label: "Câu 2",
        type: "fields",
        prompt: "Đặt tính rồi tính.",
        fields: [
          { label: "53 746 - 6 352 =", accepted: ["47394"] },
          { label: "48 207 + 39 568 =", accepted: ["87775"] },
          { label: "9 014 x 6 =", accepted: ["54084"] },
          { label: "67 219 : 8 =", accepted: ["8402 dư 3", "8402 (dư 3)", "8402"] }
        ],
        steps: [
          "53 746 - 6 352 = 47 394.",
          "48 207 + 39 568 = 87 775.",
          "9 014 x 6 = 54 084.",
          "67 219 : 8 = 8 402 (dư 3)."
        ],
        answerDisplay: "47 394; 87 775; 54 084; 8 402 (dư 3)"
      },
      {
        id: "b6_t1_q3a",
        label: "Câu 3a",
        type: "mcq",
        prompt: "Khoanh vào chữ đặt trước câu trả lời đúng.\na) Biểu thức nào dưới đây có giá trị lớn nhất?",
        options: [
          { key: "A", text: "30 000 + 20 000 x 2" },
          { key: "B", text: "8 000 x 6 + 40 000" },
          { key: "C", text: "60 000 + 3 000 x 7" }
        ],
        correctOption: "B",
        steps: [
          "A: 30 000 + 40 000 = 70 000.",
          "B: 48 000 + 40 000 = 88 000 (lớn nhất).",
          "C: 60 000 + 21 000 = 81 000."
        ],
        answerDisplay: "B. 8 000 x 6 + 40 000"
      },
      {
        id: "b6_t1_q3b",
        label: "Câu 3b",
        type: "mcq",
        prompt: "b) Biểu thức nào dưới đây có giá trị bé nhất?",
        options: [
          { key: "A", text: "90 000 - 6 000 x 5" },
          { key: "B", text: "2 000 + 90 000 : 3" },
          { key: "C", text: "56 000 : 8 + 20 000" }
        ],
        correctOption: "C",
        steps: [
          "A: 90 000 - 30 000 = 60 000.",
          "B: 2 000 + 30 000 = 32 000.",
          "C: 7 000 + 20 000 = 27 000 (bé nhất)."
        ],
        answerDisplay: "C. 56 000 : 8 + 20 000"
      },
      {
        id: "b6_t1_q4",
        label: "Câu 4",
        type: "word_problem",
        prompt: "Một trận đấu bóng đá có 25 827 khán giả vào sân xem trực tiếp, trong đó có 19 473 khán giả nam. Hỏi số khán giả nữ ít hơn số khán giả nam bao nhiêu người?",
        unit: "người",
        finalAccepted: ["13119"],
        steps: [
          "Bước 1: Tính số khán giả nữ: 25 827 - 19 473 = 6 354 (người).",
          "Bước 2: Tính số khán giả nữ ít hơn khán giả nam: 19 473 - 6 354 = 13 119 (người)."
        ],
        answerDisplay: "13 119 người"
      },
      {
        id: "b6_t1_q5",
        label: "Câu 5",
        type: "fields",
        prompt: "Tính giá trị của biểu thức.",
        fields: [
          { label: "a) 32 750 - 27 750 : 5 =", accepted: ["27200"] },
          { label: "b) 3 653 + 5 103 x 9 =", accepted: ["49580"] }
        ],
        steps: [
          "a) 32 750 - 27 750 : 5 = 32 750 - 5 550 = 27 200.",
          "b) 3 653 + 5 103 x 9 = 3 653 + 45 927 = 49 580."
        ],
        answerDisplay: "a) 27 200; b) 49 580"
      }
    ]
  },
  {
    id: "bai-6-tiet-2",
    weekLabel: "Tuần 5",
    shortTitle: "Bài 6 (Tiết 2)",
    title: "Bài 6. Luyện tập chung — Tiết 2",
    bookPages: "22 – 23",
    questions: [
      {
        id: "b6_t2_q1",
        label: "Câu 1",
        type: "fields",
        prompt: "Đặt tính rồi tính và thử lại (theo mẫu).",
        fields: [
          { label: "a) 13 107 x 9 =", accepted: ["117963"] },
          { label: "b) 61 237 : 7 =", accepted: ["8748 dư 1", "8748 (dư 1)", "8748"] }
        ],
        steps: [
          "a) 13 107 x 9 = 117 963 (Thử lại: 117 963 : 9 = 13 107).",
          "b) 61 237 : 7 = 8 748 dư 1 (Thử lại: 8 748 x 7 + 1 = 61 237)."
        ],
        answerDisplay: "a) 117 963; b) 8 748 (dư 1)"
      },
      {
        id: "b6_t2_q2",
        label: "Câu 2",
        type: "fields",
        prompt: "Tính giá trị của biểu thức.",
        fields: [
          { label: "a) a + b - 457 với a = 643 và b = 96", accepted: ["282"] },
          { label: "b) 1 304 x m : n với m = 7 và n = 8", accepted: ["1141"] }
        ],
        steps: [
          "a) 643 + 96 - 457 = 739 - 457 = 282.",
          "b) 1 304 x 7 : 8 = 9 128 : 8 = 1 141."
        ],
        answerDisplay: "a) 282; b) 1 141"
      },
      {
        id: "b6_t2_q3",
        label: "Câu 3",
        type: "word_problem",
        prompt: "Việt mua 8 quyển vở và 1 quyển truyện thiếu nhi. Mỗi quyển vở giá 6 500 đồng, một quyển truyện thiếu nhi giá 18 000 đồng. Việt đưa cho cô bán hàng tờ tiền 100 000 đồng. Hỏi cô bán hàng phải trả lại Việt bao nhiêu tiền?",
        unit: "đồng",
        finalAccepted: ["30000"],
        steps: [
          "Bước 1: Tiền mua 8 quyển vở: 6 500 x 8 = 52 000 (đồng).",
          "Bước 2: Tổng tiền mua vở và truyện: 52 000 + 18 000 = 70 000 (đồng).",
          "Bước 3: Tiền cô bán hàng trả lại Việt: 100 000 - 70 000 = 30 000 (đồng)."
        ],
        answerDisplay: "30 000 đồng"
      },
      {
        id: "b6_t2_q4",
        label: "Câu 4",
        type: "fields",
        prompt: "Tính giá trị của biểu thức.",
        fields: [
          { label: "a) (13 528 - 7 425) x 5 =", accepted: ["30515"] },
          { label: "b) 18 463 + 7 520 + 4 380 =", accepted: ["30363"] }
        ],
        steps: [
          "a) (13 528 - 7 425) x 5 = 6 103 x 5 = 30 515.",
          "b) 18 463 + 7 520 + 4 380 = 25 983 + 4 380 = 30 363."
        ],
        answerDisplay: "a) 30 515; b) 30 363"
      },
      {
        id: "b6_t2_q5",
        label: "Câu 5",
        type: "fields",
        prompt: "Nam hỏi chị Lan: Chị Lan ơi, năm nay chị bao nhiêu tuổi?\nChị Lan trả lời: Năm nay, tuổi của chị là số lẻ bé nhất có hai chữ số khác nhau.\nEm hãy cùng Nam tìm tuổi của chị Lan năm nay.",
        fields: [
          { label: "Tuổi của chị Lan năm nay", unit: "tuổi", accepted: ["13"] }
        ],
        steps: [
          "Các số có hai chữ số khác nhau nhỏ nhất bắt đầu từ 10: 10 (chẵn), 11 (chữ số giống nhau), 12 (chẵn), 13 (lẻ, hai chữ số khác nhau).",
          "Vậy tuổi của chị Lan năm nay là 13 tuổi."
        ],
        answerDisplay: "13 tuổi"
      }
    ]
  },

  // ==================== BÀI 7 ====================
  {
    id: "bai-7-tiet-1",
    weekLabel: "Tuần 6",
    shortTitle: "Bài 7 (Tiết 1)",
    title: "Bài 7. Đo góc, đơn vị đo góc — Tiết 1",
    bookPages: "24 – 25",
    questions: [
      {
        id: "b7_t1_q1",
        label: "Câu 1",
        type: "fields",
        prompt: "Quan sát thước đo góc rồi viết số đo của mỗi góc vào chỗ chấm (hình trang 24 – 25).",
        fields: [
          { label: "Góc đỉnh O; cạnh OA, OB bằng", unit: "độ", accepted: ["70"] },
          { label: "Góc đỉnh O; cạnh OC, OD bằng", unit: "độ", accepted: ["90"] },
          { label: "Góc đỉnh O; cạnh OE, OG bằng", unit: "độ", accepted: ["120"] },
          { label: "Góc đỉnh O; cạnh OM, ON bằng", unit: "độ", accepted: ["180"] }
        ],
        steps: [
          "Đọc số đo góc trên thước đo góc: OA, OB là 70°; OC, OD là 90°; OE, OG là 120°; OM, ON là 180°."
        ],
        answerDisplay: "70°; 90°; 120°; 180°"
      },
      {
        id: "b7_t1_q2",
        label: "Câu 2",
        type: "fields",
        prompt: "a) Quan sát tranh rồi viết số đo các góc sau (hình trang 25: góc đỉnh N 45°, góc đỉnh H 90°, góc đỉnh C 36°, góc đỉnh D 52°).\nb) Trong các góc ở câu a, góc có số đo bé nhất là góc đỉnh nào?",
        fields: [
          { label: "Góc đỉnh N; cạnh NM, NH bằng", unit: "độ", accepted: ["45"] },
          { label: "Góc đỉnh H; cạnh HM, HN bằng", unit: "độ", accepted: ["90"] },
          { label: "Góc đỉnh C; cạnh CA, CB bằng", unit: "độ", accepted: ["36"] },
          { label: "Góc đỉnh D; cạnh DA, DB bằng", unit: "độ", accepted: ["52"] },
          { label: "b) Góc có số đo bé nhất là góc đỉnh", accepted: ["c"] }
        ],
        steps: [
          "Số đo các góc: đỉnh N là 45°, đỉnh H là 90°, đỉnh C là 36°, đỉnh D là 52°.",
          "Bé nhất là góc đỉnh C (36°)."
        ],
        answerDisplay: "a) 45°; 90°; 36°; 52° | b) Góc đỉnh C"
      }
    ]
  },
  {
    id: "bai-7-tiet-2",
    weekLabel: "Tuần 6",
    shortTitle: "Bài 7 (Tiết 2)",
    title: "Bài 7. Đo góc, đơn vị đo góc — Tiết 2",
    bookPages: "25 – 27",
    questions: [
      {
        id: "b7_t2_q1",
        label: "Câu 1",
        type: "fields",
        prompt: "Viết số đo góc vào ô trống (hình trang 25: góc đỉnh A 120°, góc đỉnh B 90°, góc đỉnh C 60°, góc đỉnh D 90°).",
        fields: [
          { label: "Góc đỉnh A; cạnh AB, AD", unit: "độ", accepted: ["120"] },
          { label: "Góc đỉnh B; cạnh BA, BC", unit: "độ", accepted: ["90"] },
          { label: "Góc đỉnh C; cạnh CB, CD", unit: "độ", accepted: ["60"] },
          { label: "Góc đỉnh D; cạnh DA, DC", unit: "độ", accepted: ["90"] }
        ],
        steps: [
          "Ghi đúng số đo góc tương ứng với các đỉnh A, B, C, D."
        ],
        answerDisplay: "120°; 90°; 60°; 90°"
      },
      {
        id: "b7_t2_q2",
        label: "Câu 2",
        type: "fields",
        prompt: "Dùng thước đo góc để đo các góc của tam giác ABC (hình trang 26) rồi viết vào chỗ chấm.",
        fields: [
          { label: "Góc đỉnh A; cạnh AB, AC bằng", unit: "độ", accepted: ["110"] },
          { label: "Góc đỉnh B; cạnh BA, BC bằng", unit: "độ", accepted: ["45"] },
          { label: "Góc đỉnh C; cạnh CA, CB bằng", unit: "độ", accepted: ["25"] }
        ],
        steps: [
          "Đặt tâm thước trùng với đỉnh góc, một cạnh trùng vạch 0° để đọc số đo từng góc của tam giác ABC (110°, 45°, 25°)."
        ],
        answerDisplay: "110°; 45°; 25°"
      },
      {
        id: "b7_t2_q3",
        label: "Câu 3",
        type: "fields",
        prompt: "Dùng thước đo góc để đo góc được tạo bởi hai kim đồng hồ (A: 3 giờ -> 90°; B: 2 giờ -> 60°; C: 4 giờ -> 120°; D: 6 giờ -> 180°).",
        fields: [
          { label: "Đồng hồ A (3 giờ)", unit: "độ", accepted: ["90"] },
          { label: "Đồng hồ B (2 giờ)", unit: "độ", accepted: ["60"] },
          { label: "Đồng hồ C (4 giờ)", unit: "độ", accepted: ["120"] },
          { label: "Đồng hồ D (6 giờ)", unit: "độ", accepted: ["180"] },
          { label: "b) Đồng hồ có góc lớn nhất", accepted: ["d"] }
        ],
        steps: [
          "Mỗi khoảng cách giữa 2 số kế tiếp trên mặt đồng hồ tương ứng 30°.",
          "3 giờ: 3 x 30° = 90°; 2 giờ: 2 x 30° = 60°; 4 giờ: 4 x 30° = 120°; 6 giờ: 6 x 30° = 180° (lớn nhất ở đồng hồ D)."
        ],
        answerDisplay: "a) 90°; 60°; 120°; 180° | b) D"
      }
    ]
  },

  // ==================== BÀI 8 ====================
  {
    id: "bai-8-tiet-1",
    weekLabel: "Tuần 7",
    shortTitle: "Bài 8 (Tiết 1)",
    title: "Bài 8. Góc nhọn, góc tù, góc bẹt — Tiết 1",
    bookPages: "27 – 28",
    questions: [
      {
        id: "b8_t1_q1",
        label: "Câu 1",
        type: "fields",
        prompt: "Viết tiếp vào chỗ chấm cho thích hợp (theo mẫu: Góc tù).",
        fields: [
          { label: "Góc thứ hai (nhọn)", accepted: ["góc nhọn"] },
          { label: "Góc thứ ba", accepted: ["góc tù", "góc nhọn", "góc vuông"] },
          { label: "Góc thứ tư", accepted: ["góc bẹt", "góc nhọn", "góc tù"] }
        ],
        steps: [
          "Góc nhọn bé hơn góc vuông; góc tù lớn hơn góc vuông và bé hơn góc bẹt; góc bẹt bằng hai góc vuông (180°)."
        ],
        answerDisplay: "Phân loại các góc theo góc nhọn, góc vuông, góc tù, góc bẹt"
      },
      {
        id: "b8_t1_q2",
        label: "Câu 2",
        type: "fields",
        prompt: "Bạn Nam vẽ hai mũi tàu như hình trang 27. Em hãy ghi chữ A vào con tàu có mũi là một góc tù và chữ B vào con tàu có mũi là một góc nhọn.",
        fields: [
          { label: "Mũi tàu góc tù", accepted: ["a"] },
          { label: "Mũi tàu góc nhọn", accepted: ["b"] }
        ],
        steps: [
          "Ghi chữ A vào tàu có mũi góc tù, chữ B vào tàu có mũi góc nhọn."
        ],
        answerDisplay: "Góc tù: A; Góc nhọn: B"
      },
      {
        id: "b8_t1_q3",
        label: "Câu 3",
        type: "fields",
        prompt: "Rô-bốt cắt chiếc bánh hình tròn thành 3 miếng như hình trang 28 (đỉnh H). Bạn Linh lấy miếng bánh không phải miếng lớn nhất và có góc ở đỉnh H không phải góc nhọn.",
        fields: [
          { label: "Góc ở đỉnh H của miếng Linh lấy là góc", accepted: ["góc tù"] }
        ],
        steps: [
          "Miếng bánh của Linh không phải miếng lớn nhất và góc ở đỉnh H không phải góc nhọn nên là góc tù."
        ],
        answerDisplay: "Góc tù"
      },
      {
        id: "b8_t1_q4",
        label: "Câu 4",
        type: "fields",
        prompt: "Viết tên hình tứ giác thích hợp vào chỗ chấm (hình trang 28).",
        fields: [
          { label: "Hình tứ giác có 2 góc nhọn và 2 góc tù", accepted: ["ghlp", "ghpl"] },
          { label: "Hình tứ giác có 2 góc vuông", accepted: ["sdlg", "sglp"] }
        ],
        steps: [
          "Quan sát các góc của từng tứ giác trên trang 28 để phân loại góc vuông, góc nhọn, góc tù."
        ],
        answerDisplay: "Gồm tứ giác có 2 góc nhọn, 2 góc tù và tứ giác có 2 góc vuông"
      },
      {
        id: "b8_t1_q5",
        label: "Câu 5",
        type: "fields",
        prompt: "a) Vẽ thêm đoạn thẳng XZ để tạo với đoạn thẳng XY một góc nhọn.\nb) Vẽ thêm đoạn thẳng OA để tạo với đoạn thẳng OB một góc tù.\nc) Vẽ thêm đoạn thẳng IH để tạo với đoạn thẳng IK một góc bẹt.",
        fields: [
          { label: "Góc tạo bởi IH và IK là góc", accepted: ["góc bẹt"] }
        ],
        steps: [
          "Góc bẹt có hai cạnh là hai tia đối nhau tạo thành một đường thẳng."
        ],
        answerDisplay: "Góc nhọn, góc tù, góc bẹt"
      }
    ]
  },
  {
    id: "bai-8-tiet-2",
    weekLabel: "Tuần 7",
    shortTitle: "Bài 8 (Tiết 2)",
    title: "Bài 8. Góc nhọn, góc tù, góc bẹt — Tiết 2",
    bookPages: "29 – 31",
    questions: [
      {
        id: "b8_t2_q1",
        label: "Câu 1",
        type: "fields",
        prompt: "Viết tiếp vào chỗ chấm cho thích hợp (hình trang 29).",
        fields: [
          { label: "Góc bẹt là góc đỉnh", accepted: ["e", "góc đỉnh e"] }
        ],
        steps: [
          "Xác định các góc nhọn, góc vuông, góc tù, góc bẹt trên hình vẽ trang 29."
        ],
        answerDisplay: "Đọc đúng tên đỉnh và cạnh của từng loại góc"
      },
      {
        id: "b8_t2_q2",
        label: "Câu 2",
        type: "fields",
        prompt: "a) Viết số thích hợp vào chỗ chấm (hình trang 29: đỉnh G với các tia GA, GE, GN, GM).\nb) Hoàn thành bảng số góc mỗi loại.",
        fields: [
          { label: "Số góc vuông", accepted: ["1"] },
          { label: "Số góc nhọn", accepted: ["3"] },
          { label: "Số góc tù", accepted: ["2"] }
        ],
        steps: [
          "Đếm cẩn thận các góc tạo bởi các tia chung gốc G trên hình trang 29."
        ],
        answerDisplay: "1 góc vuông, 3 góc nhọn, 2 góc tù"
      },
      {
        id: "b8_t2_q3",
        label: "Câu 3",
        type: "fields",
        prompt: "Quan sát các mặt đồng hồ trang 30 (1 giờ, 6 giờ, 4 giờ, 3 giờ) và viết tiếp vào chỗ chấm.",
        fields: [
          { label: "Lúc ... giờ kim giờ và kim phút tạo góc nhọn", accepted: ["1"] },
          { label: "Lúc ... giờ kim giờ và kim phút tạo góc tù", accepted: ["4"] },
          { label: "Lúc ... giờ kim giờ và kim phút tạo góc bẹt", accepted: ["6"] }
        ],
        steps: [
          "Mẫu: Lúc 3 giờ tạo góc vuông. Lúc 1 giờ tạo góc nhọn; lúc 4 giờ tạo góc tù; lúc 6 giờ tạo góc bẹt."
        ],
        answerDisplay: "1 giờ (nhọn); 4 giờ (tù); 6 giờ (bẹt)"
      },
      {
        id: "b8_t2_q4",
        label: "Câu 4",
        type: "fields",
        prompt: "Miệng của các chiếc hộp đựng dế than, dế lửa và dế út tiêu có dạng hình tứ giác như hình trang 30.",
        fields: [
          { label: "a) Hình tứ giác có nhiều góc nhọn nhất", accepted: ["dế than", "hình 1"] },
          { label: "b) Miệng hộp dế út tiêu có cả góc vuông, tù, nhọn", accepted: ["dế út tiêu", "hình 3"] }
        ],
        steps: [
          "So sánh số lượng góc nhọn, vuông, tù của từng hình tứ giác trên trang 30."
        ],
        answerDisplay: "Xác định đúng hình tương ứng"
      },
      {
        id: "b8_t2_q5",
        label: "Câu 5",
        type: "mcq",
        prompt: "Khoanh vào chữ đặt trước câu trả lời đúng.\nỞ một ngã tư, bốn anh em đi theo các đường dẫn đến Hoa Đỏ, Rồng, Suối Ếch và Bếp Sắt (hình trang 31). Anh cả đi đến vương quốc Rồng. Em út đi theo con đường không tạo với con đường của anh cả một góc bẹt hay góc nhọn. Vậy em út đi đến vương quốc nào?",
        options: [
          { key: "A", text: "Suối Éch" },
          { key: "B", text: "Bếp Sắt" },
          { key: "C", text: "Hoa Đỏ" }
        ],
        correctOption: "A",
        steps: [
          "Con đường đến Rồng thẳng đứng xuống dưới; con đường đến Bếp Sắt tạo góc bẹt; con đường đến Hoa Đỏ tạo góc nhọn; con đường đến Suối Éch tạo góc vuông nên em út đi đến Suối Éch."
        ],
        answerDisplay: "A. Suối Éch"
      }
    ]
  },
  {
    id: "bai-8-tiet-3",
    weekLabel: "Tuần 8",
    shortTitle: "Bài 8 (Tiết 3)",
    title: "Bài 8. Góc nhọn, góc tù, góc bẹt — Tiết 3",
    bookPages: "31 – 32",
    questions: [
      {
        id: "b8_t3_q1",
        label: "Câu 1",
        type: "fields",
        prompt: "Hãy tìm 1 góc tù, 1 góc nhọn và 1 góc bẹt trong hình trang 31 rồi viết tiếp vào chỗ chấm cho thích hợp.",
        fields: [
          { label: "Đỉnh của góc bẹt", accepted: ["a"] }
        ],
        steps: [
          "Quan sát các điểm A, B, C, D, E, M trên hình trang 31 để nêu đúng đỉnh và cạnh của góc tù, góc nhọn và góc bẹt."
        ],
        answerDisplay: "Nêu đúng 1 góc tù, 1 góc nhọn, 1 góc bẹt"
      },
      {
        id: "b8_t3_q2",
        label: "Câu 2",
        type: "fields",
        prompt: "Viết số thích hợp vào chỗ chấm cho hình trang 31.",
        fields: [
          { label: "Số góc nhọn", accepted: ["1"] },
          { label: "Số góc vuông", accepted: ["2"] },
          { label: "Số góc tù", accepted: ["1"] }
        ],
        steps: [
          "Kiểm tra bằng ê ke và so sánh với góc vuông trên hình trang 31."
        ],
        answerDisplay: "1 góc nhọn, 2 góc vuông, 1 góc tù"
      },
      {
        id: "b8_t3_q3",
        label: "Câu 3",
        type: "fields",
        prompt: "a) Vẽ thêm đoạn thẳng OP để tạo với OA một góc tù, đồng thời tạo với OB một góc nhọn (hình trang 32).\nb) Vẽ thêm đoạn thẳng OQ để tạo với mỗi đoạn thẳng OA và OB một góc nhọn.",
        fields: [
          { label: "Góc tạo bởi OP và OA", accepted: ["góc tù"] },
          { label: "Góc tạo bởi OP và OB", accepted: ["góc nhọn"] }
        ],
        steps: [
          "Xác định vị trí tia OP nằm giữa tia OA và tia OB sao cho góc AOP tù và góc BOP nhọn."
        ],
        answerDisplay: "OP tạo góc tù với OA, góc nhọn với OB"
      },
      {
        id: "b8_t3_q4",
        label: "Câu 4",
        type: "fields",
        prompt: "Viết số thích hợp vào chỗ chấm.\nQuan sát các bước hướng dẫn gấp một tờ giấy hình vuông như hình trang 32 (5 bước).",
        fields: [
          { label: "Số góc vuông sau bước thứ năm", accepted: ["1"] },
          { label: "Số góc tù sau bước thứ năm", accepted: ["2"] }
        ],
        steps: [
          "Đếm các góc vuông và góc tù ở các đỉnh của hình thu được sau bước 5 trên trang 32."
        ],
        answerDisplay: "1 góc vuông và 2 góc tù (hoặc theo hình gấp trang 32)"
      },
      {
        id: "b8_t3_q5",
        label: "Câu 5",
        type: "mcq",
        prompt: "Khoanh vào chữ đặt trước câu trả lời đúng.\nHai bạn đứng dựa lưng vào nhau rồi mỗi bạn đi thẳng về phía trước. Đường đi của mỗi bạn tạo ra một đoạn thẳng. Góc tạo bởi hai đoạn thẳng đó là góc gì?",
        options: [
          { key: "A", text: "Góc nhọn" },
          { key: "B", text: "Góc vuông" },
          { key: "C", text: "Góc tù" },
          { key: "D", text: "Góc bẹt" }
        ],
        correctOption: "D",
        steps: [
          "Hai bạn đứng dựa lưng vào nhau đi thẳng ngược chiều nhau tạo thành một đường thẳng, nên góc tạo thành là góc bẹt."
        ],
        answerDisplay: "D. Góc bẹt"
      }
    ]
  }
];
