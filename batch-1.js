// batch-1.js
// Vở bài tập Toán 4 - Tập 1 (Kết nối tri thức với cuộc sống)
// Phạm vi: Bài 1 đến Bài 8 (Trang 5 đến Trang 32)

const BATCH_1_LESSONS = [
  // =========================================================================
  // BÀI 1. ÔN TẬP CÁC SỐ ĐẾN 100 000 (Trang 5 - 7)
  // =========================================================================
  {
    id: "bai-1-tiet-1",
    bai: "Bài 1. Ôn tập các số đến 100 000",
    tiet: "Tiết 1",
    trang: "5 – 6",
    questions: [
      {
        id: "b1-t1-c1",
        soCau: "Câu 1 (Trang 5)",
        prompt: "Hoàn thành bảng sau (theo mẫu).",
        type: "table_fill",
        table: {
          headers: ["Viết số", "Hàng chục nghìn", "Hàng nghìn", "Hàng trăm", "Hàng chục", "Hàng đơn vị", "Đọc số"],
          rows: [
            {
              isSample: true,
              cells: [
                { type: "text", value: "41 706" },
                { type: "text", value: "4" },
                { type: "text", value: "1" },
                { type: "text", value: "7" },
                { type: "text", value: "0" },
                { type: "text", value: "6" },
                { type: "text", value: "bốn mươi mốt nghìn bảy trăm linh sáu" }
              ]
            },
            {
              cells: [
                { type: "input", key: "r2_viet", placeholder: "Viết số" },
                { type: "text", value: "5" },
                { type: "text", value: "3" },
                { type: "input", key: "r2_tram", placeholder: "?" },
                { type: "text", value: "1" },
                { type: "text", value: "4" },
                { type: "text", value: "năm mươi ba nghìn không trăm mười bốn" }
              ]
            },
            {
              cells: [
                { type: "input", key: "r3_viet", placeholder: "Viết số" },
                { type: "input", key: "r3_chuc_nghin", placeholder: "?" },
                { type: "text", value: "6" },
                { type: "text", value: "3" },
                { type: "input", key: "r3_chuc", placeholder: "?" },
                { type: "text", value: "5" },
                { type: "text", value: "chín mươi sáu nghìn ba trăm bảy mươi lăm" }
              ]
            },
            {
              cells: [
                { type: "input", key: "r4_viet", placeholder: "Viết số" },
                { type: "text", value: "" },
                { type: "text", value: "9" },
                { type: "text", value: "3" },
                { type: "input", key: "r4_chuc", placeholder: "?" },
                { type: "text", value: "9" },
                { type: "text", value: "chín nghìn ba trăm linh chín" }
              ]
            }
          ]
        },
        answers: {
          r2_viet: ["53014"],
          r2_tram: ["0"],
          r3_viet: ["96375"],
          r3_chuc_nghin: ["9"],
          r3_chuc: ["7"],
          r4_viet: ["9309"],
          r4_chuc: ["0"]
        },
        explain: "Dòng 2: 53 014 (hàng trăm là 0). Dòng 3: 96 375 (hàng chục nghìn là 9, hàng chục là 7). Dòng 4: 9 309 (không có hàng chục nghìn, hàng chục là 0)."
      },
      {
        id: "b1-t1-c2",
        soCau: "Câu 2 (Trang 5)",
        prompt: "Nối (theo mẫu). Hãy nhập số tương ứng với từng cách đọc / cấu tạo số.",
        type: "multi_input",
        items: [
          { key: "n1", label: "2 chục nghìn, 5 nghìn, 3 trăm, 7 chục và 1 đơn vị → Viết số:", placeholder: "Nhập số", answers: ["25371"] },
          { key: "n2", label: "6 chục nghìn, 3 nghìn, 1 trăm, 3 chục → Viết số:", placeholder: "Nhập số", answers: ["63130"] },
          { key: "n3", label: "8 chục nghìn, 8 nghìn, 4 trăm và 8 chục → Viết số:", placeholder: "Nhập số", answers: ["88480"] },
          { key: "n4", label: "9 chục nghìn, 5 nghìn và 6 đơn vị → Viết số:", placeholder: "Nhập số", answers: ["95006"] }
        ],
        explain: "25 371; 63 130; 88 480; 95 006."
      },
      {
        id: "b1-t1-c3",
        soCau: "Câu 3 (Trang 6)",
        prompt: "Viết số thích hợp vào chỗ chấm.",
        type: "multi_input",
        items: [
          { key: "a", label: "a) 8 741 = 8 000 + 700 + 40 +", placeholder: "Số", answers: ["1"] },
          { key: "b", label: "b) 54 283 = 50 000 + 4 000 +", suffix: "+ 80 + 3", placeholder: "Số", answers: ["200"] },
          { key: "c", label: "c) 69 240 = 60 000 + 9 000 + 200 +", placeholder: "Số", answers: ["40"] },
          { key: "d", label: "d) 95 602 = 90 000 + 5 000 +", suffix: "+ 2", placeholder: "Số", answers: ["600"] }
        ],
        explain: "a) 1; b) 200; c) 40; d) 600."
      },
      {
        id: "b1-t1-c4",
        soCau: "Câu 4 (Trang 6)",
        prompt: "Số ?",
        type: "multi_input",
        items: [
          { key: "a_1", label: "a) Dãy 23 156; 23 157; [ô 1]; 23 159; [ô 2]; 23 161; [ô 3]; 23 163 — Ô 1:", placeholder: "Số", answers: ["23158"] },
          { key: "a_2", label: "a) Ô 2:", placeholder: "Số", answers: ["23160"] },
          { key: "a_3", label: "a) Ô 3:", placeholder: "Số", answers: ["23162"] },
          { key: "b_1", label: "b) Dãy 80 100; [ô 1]; 80 300; 80 400; 80 500; [ô 2] — Ô 1:", placeholder: "Số", answers: ["80200"] },
          { key: "b_2", label: "b) Ô 2:", placeholder: "Số", answers: ["80600"] }
        ],
        explain: "a) 23 158; 23 160; 23 162. b) 80 200; 80 600."
      },
      {
        id: "b1-t1-c5",
        soCau: "Câu 5 (Trang 6)",
        prompt: "Số ?",
        type: "table_fill",
        table: {
          headers: ["Số liền trước", "Số đã cho", "Số liền sau"],
          rows: [
            {
              cells: [
                { type: "text", value: "40 317" },
                { type: "text", value: "40 318" },
                { type: "input", key: "s1", placeholder: "Số liền sau" }
              ]
            },
            {
              cells: [
                { type: "input", key: "s2", placeholder: "Số liền trước" },
                { type: "text", value: "21 420" },
                { type: "text", value: "21 421" }
              ]
            },
            {
              cells: [
                { type: "input", key: "s3_tr", placeholder: "Số liền trước" },
                { type: "text", value: "59 001" },
                { type: "input", key: "s3_sa", placeholder: "Số liền sau" }
              ]
            },
            {
              cells: [
                { type: "input", key: "s4_tr", placeholder: "Số liền trước" },
                { type: "text", value: "87 500" },
                { type: "input", key: "s4_sa", placeholder: "Số liền sau" }
              ]
            }
          ]
        },
        answers: {
          s1: ["40319"],
          s2: ["21419"],
          s3_tr: ["59000"],
          s3_sa: ["59002"],
          s4_tr: ["87499"],
          s4_sa: ["87501"]
        },
        explain: "Số liền trước kém 1 đơn vị; số liền sau hơn 1 đơn vị."
      }
    ]
  },
  {
    id: "bai-1-tiet-2",
    bai: "Bài 1. Ôn tập các số đến 100 000",
    tiet: "Tiết 2",
    trang: "6 – 7",
    questions: [
      {
        id: "b1-t2-c1",
        soCau: "Câu 1 (Trang 6)",
        prompt: ">, <, = ?",
        type: "multi_input",
        items: [
          { key: "a1", label: "a) 10 000 ... 9 999", placeholder: ">, <, =", answers: [">"] },
          { key: "a2", label: "a) 83 689 ... 83 700", placeholder: ">, <, =", answers: ["<"] },
          { key: "a3", label: "a) 42 000 ... 41 999", placeholder: ">, <, =", answers: [">"] },
          { key: "b1", label: "b) 7 452 ... 7 000 + 500 + 40 + 2", placeholder: ">, <, =", answers: ["="] },
          { key: "b2", label: "b) 68 704 ... 60 000 + 8 000 + 700 + 4", placeholder: ">, <, =", answers: ["="] },
          { key: "b3", label: "b) 90 990 ... 90 000 + 900 + 90", placeholder: ">, <, =", answers: ["="] }
        ],
        explain: "a) >; <; >. b) Cả 3 cặp đều bằng nhau (=)."
      },
      {
        id: "b1-t2-c2",
        soCau: "Câu 2 (Trang 6 – 7)",
        prompt: "Khoanh vào chữ đặt trước câu trả lời đúng.",
        type: "multi_choice",
        subQuestions: [
          {
            key: "a",
            label: "a) Trong các số 41 678, 40 768, 39 999, 50 000. Số bé nhất là:",
            options: ["A. 41 678", "B. 40 768", "C. 39 999", "D. 50 000"],
            answer: "C"
          },
          {
            key: "b",
            label: "b) Số nào dưới đây có chữ số hàng nghìn là 5?",
            options: ["A. 62 597", "B. 85 468", "C. 51 490", "D. 70 259"],
            answer: "B"
          },
          {
            key: "c",
            label: "c) Số dân của một phường là 16 469 người. Số dân của phường đó làm tròn đến hàng trăm là:",
            options: ["A. 16 400", "B. 16 000", "C. 16 470", "D. 16 500"],
            answer: "D"
          }
        ],
        explain: "a) C (39 999); b) B (85 468); c) D (16 500)."
      },
      {
        id: "b1-t2-c3",
        soCau: "Câu 3 (Trang 7)",
        prompt: "Số ?",
        type: "multi_input",
        items: [
          { key: "c1", label: "8 397 = 8 000 + 300 + 90 +", placeholder: "Số", answers: ["7"] },
          { key: "c2", label: "90 486 = 90 000 + [chỗ trống] + 80 + 6", placeholder: "Số", answers: ["400"] },
          { key: "c3", label: "70 691 = 70 000 + 600 + [chỗ trống] + 1", placeholder: "Số", answers: ["90"] },
          { key: "c4", label: "45 203 = [chỗ trống] + 5 000 + 200 + 3", placeholder: "Số", answers: ["40000"] }
        ],
        explain: "7; 400; 90; 40 000."
      },
      {
        id: "b1-t2-c4",
        soCau: "Câu 4 (Trang 7)",
        prompt: "Viết tiếp vào chỗ chấm cho thích hợp. (Thứ Năm: 29 650; Thứ Sáu: 26 986; Thứ Bảy: 31 875; Chủ nhật: 32 008)",
        type: "multi_input",
        items: [
          { key: "a_max", label: "a) Tiêm được nhiều liều vắc-xin nhất vào ngày:", placeholder: "Tên ngày", answers: ["Chủ nhật", "chu nhat"] },
          { key: "a_min", label: "a) Tiêm được ít liều vắc-xin nhất vào ngày:", placeholder: "Tên ngày", answers: ["Thứ Sáu", "thu sau"] },
          {
            key: "b_order",
            label: "b) Từ nhiều nhất đến ít nhất:",
            placeholder: "Chủ nhật, Thứ Bảy, Thứ Năm, Thứ Sáu",
            answers: ["Chủ nhật, Thứ Bảy, Thứ Năm, Thứ Sáu"]
          }
        ],
        explain: "32 008 > 31 875 > 29 650 > 26 986."
      },
      {
        id: "b1-t2-c5",
        soCau: "Câu 5 (Trang 7)",
        prompt: "Viết số thích hợp vào chỗ chấm. Lấy các que tính xếp thành số 39 458 như sau:",
        type: "multi_input",
        svgType: "matchsticks_39458",
        items: [
          { key: "max_num", label: "– Chuyển chỗ một que tính xếp được số lớn nhất có thể. Số đó là:", placeholder: "Nhập số", answers: ["99458"] },
          { key: "min_num", label: "– Chuyển chỗ hai que tính xếp được số bé nhất có thể. Số đó là:", placeholder: "Nhập số", answers: ["33458"] }
        ],
        explain: "Chuyển 1 que ở số 3 (thành 9) được 99 458. Chuyển 2 que ở số 9 (thành 3) được 33 458."
      }
    ]
  },

  // =========================================================================
  // BÀI 2. ÔN TẬP CÁC PHÉP TÍNH TRONG PHẠM VI 100 000 (Trang 8 - 11)
  // =========================================================================
  {
    id: "bai-2-tiet-1",
    bai: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 1",
    trang: "8 – 9",
    questions: [
      {
        id: "b2-t1-c1",
        soCau: "Câu 1 (Trang 8)",
        prompt: "Tính nhẩm.",
        type: "multi_input",
        items: [
          { key: "a1", label: "a) 6 000 + 5 000 =", placeholder: "Kết quả", answers: ["11000"] },
          { key: "a2", label: "a) 14 000 - 8 000 =", placeholder: "Kết quả", answers: ["6000"] },
          { key: "a3", label: "a) 48 000 + 50 000 =", placeholder: "Kết quả", answers: ["98000"] },
          { key: "b1", label: "b) 27 000 + 3 000 + 7 000 =", placeholder: "Kết quả", answers: ["37000"] },
          { key: "b2", label: "b) 52 000 - 2 000 - 30 000 =", placeholder: "Kết quả", answers: ["20000"] },
          { key: "b3", label: "b) 63 000 + 6 000 - 39 000 =", placeholder: "Kết quả", answers: ["30000"] }
        ],
        explain: "a) 11 000; 6 000; 98 000. b) 37 000; 20 000; 30 000."
      },
      {
        id: "b2-t1-c2",
        soCau: "Câu 2 (Trang 8)",
        prompt: "Đặt tính rồi tính.",
        type: "multi_input",
        items: [
          { key: "p1", label: "7 538 + 8 291 =", placeholder: "Kết quả", answers: ["15829"] },
          { key: "p2", label: "47 356 + 34 472 =", placeholder: "Kết quả", answers: ["81828"] },
          { key: "p3", label: "42 152 - 926 =", placeholder: "Kết quả", answers: ["41226"] },
          { key: "p4", label: "83 690 - 35 402 =", placeholder: "Kết quả", answers: ["48288"] }
        ],
        explain: "15 829; 81 828; 41 226; 48 288."
      },
      {
        id: "b2-t1-c3",
        soCau: "Câu 3 (Trang 8)",
        prompt: "Tính giá trị của biểu thức.",
        type: "multi_input",
        items: [
          { key: "a", label: "a) 53 820 - (38 517 - 6 517) =", placeholder: "Kết quả", answers: ["21820"] },
          { key: "b", label: "b) 20 400 + 7 250 + 3 250 =", placeholder: "Kết quả", answers: ["30900"] }
        ],
        explain: "a) 53 820 - 32 000 = 21 820. b) 20 400 + 10 500 = 30 900."
      },
      {
        id: "b2-t1-c4",
        soCau: "Câu 4 (Trang 8 – 9)",
        prompt: "Giá một đôi dép là 56 000 đồng, giá một hộp bút ít hơn giá một đôi dép là 43 500 đồng. Mẹ mua cho Lan một đôi dép và một hộp bút. Hỏi mẹ phải trả cho người bán hàng bao nhiêu tiền?",
        type: "multi_input",
        items: [
          { key: "box", label: "Giá một hộp bút:", suffix: "đồng", placeholder: "Nhập số", answers: ["12500"] },
          { key: "total", label: "Mẹ phải trả tất cả:", suffix: "đồng", placeholder: "Nhập số", answers: ["68500"] }
        ],
        explain: "Hộp bút: 56 000 - 43 500 = 12 500 (đồng). Tổng: 56 000 + 12 500 = 68 500 (đồng)."
      },
      {
        id: "b2-t1-c5",
        soCau: "Câu 5 (Trang 9)",
        prompt: "Viết chữ số thích hợp vào ô trống (theo phép cộng và phép trừ trên trang 9).",
        type: "multi_input",
        items: [
          { key: "a_1", label: "a) Ô hàng chục nghìn (phép cộng):", placeholder: "Chữ số", answers: ["4"] },
          { key: "a_2", label: "a) Ô hàng nghìn (phép cộng):", placeholder: "Chữ số", answers: ["3"] },
          { key: "b_1", label: "b) Ô hàng chục nghìn số bị trừ (phép trừ):", placeholder: "Chữ số", answers: ["8"] },
          { key: "b_2", label: "b) Ô hàng chục nghìn số trừ (phép trừ):", placeholder: "Chữ số", answers: ["5"] }
        ],
        explain: "Đối chiếu phép tính ở Câu 5 trang 9."
      }
    ]
  },
  {
    id: "bai-2-tiet-2",
    bai: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 2",
    trang: "9 – 10",
    questions: [
      {
        id: "b2-t2-c1",
        soCau: "Câu 1 (Trang 9)",
        prompt: "Nối các phép tính có cùng kết quả. Nhập kết quả của từng phép tính:",
        type: "multi_input",
        items: [
          { key: "m1", label: "20 000 × 2 =", placeholder: "Kết quả", answers: ["40000"] },
          { key: "m2", label: "5 000 × 4 =", placeholder: "Kết quả", answers: ["20000"] },
          { key: "m3", label: "6 000 × 5 =", placeholder: "Kết quả", answers: ["30000"] },
          { key: "m4", label: "60 000 : 3 =", placeholder: "Kết quả", answers: ["20000"] }
        ],
        explain: "5 000 × 4 và 60 000 : 3 cùng bằng 20 000."
      },
      {
        id: "b2-t2-c2",
        soCau: "Câu 2 (Trang 9)",
        prompt: "Đặt tính rồi tính.",
        type: "multi_input",
        items: [
          { key: "p1", label: "6 152 × 4 =", placeholder: "Kết quả", answers: ["24608"] },
          { key: "p2", label: "80 000 : 2 =", placeholder: "Kết quả", answers: ["40000"] },
          { key: "p3", label: "13 051 × 7 =", placeholder: "Kết quả", answers: ["91357"] },
          { key: "p4", label: "42 516 : 6 =", placeholder: "Kết quả", answers: ["7086"] },
          { key: "p5", label: "72 915 : 9 =", placeholder: "Kết quả", answers: ["8101.666", "8101 dư 6", "8101"] }
        ],
        explain: "24 608; 40 000; 91 357; 7 086."
      },
      {
        id: "b2-t2-c3",
        soCau: "Câu 3 (Trang 10)",
        prompt: "Có 5 xe ô tô, mỗi xe ô tô chở 3 800 kg muối lên miền núi. Dự kiến tất cả số muối đó được chia đều cho 8 xã. Hỏi mỗi xã sẽ nhận được bao nhiêu ki-lô-gam muối?",
        type: "multi_input",
        items: [
          { key: "ans", label: "Mỗi xã nhận được:", suffix: "kg", placeholder: "Nhập số", answers: ["2375"] }
        ],
        explain: "3 800 × 5 : 8 = 19 000 : 8 = 2 375 (kg)."
      },
      {
        id: "b2-t2-c4",
        soCau: "Câu 4 (Trang 10)",
        prompt: "Tính giá trị của biểu thức.",
        type: "multi_input",
        items: [
          { key: "a", label: "a) 24 000 : 6 × 5 =", placeholder: "Kết quả", answers: ["20000"] },
          { key: "b", label: "b) 20 219 × (32 : 8) =", placeholder: "Kết quả", answers: ["80876"] }
        ],
        explain: "a) 20 000. b) 80 876."
      },
      {
        id: "b2-t2-c5",
        soCau: "Câu 5 (Trang 10)",
        prompt: "Viết chữ số thích hợp vào ô trống (theo phép tính trên trang 10).",
        type: "multi_input",
        items: [
          { key: "c5", label: "Chữ số thích hợp điền vào ô trống:", placeholder: "Chữ số", answers: ["2", "4", "6", "8"] }
        ],
        explain: "Đối chiếu phép tính ở Câu 5 trang 10."
      }
    ]
  },
  {
    id: "bai-2-tiet-3",
    bai: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    tiet: "Tiết 3",
    trang: "10 – 11",
    questions: [
      {
        id: "b2-t3-c1",
        soCau: "Câu 1 (Trang 10 – 11)",
        prompt: "Khoanh vào chữ đặt trước câu trả lời đúng.",
        type: "multi_choice",
        subQuestions: [
          { key: "a", label: "a) Tổng của 46 583 và 7 360 là:", options: ["A. 53 843", "B. 53 943", "C. 43 943", "D. 39 223"], answer: "B" },
          { key: "b", label: "b) Hiệu của 76 539 và 57 492 là:", options: ["A. 19 047", "B. 29 147", "C. 19 147", "D. 19 074"], answer: "A" },
          { key: "c", label: "c) Tích của 18 106 và 5 là:", options: ["A. 50 530", "B. 90 500", "C. 90 530", "D. 90 503"], answer: "C" },
          {
            key: "d",
            label: "d) Thực hiện phép tính 48 724 : 7 được:",
            options: [
              "A. Thương là 6 960 và số dư là 11.",
              "B. Thương là 696 và số dư là 4.",
              "C. Thương là 6 960 và số dư là 3.",
              "D. Thương là 6 960 và số dư là 4."
            ],
            answer: "D"
          }
        ],
        explain: "a) B; b) A; c) C; d) D."
      },
      {
        id: "b2-t3-c2",
        soCau: "Câu 2 (Trang 11)",
        prompt: "Ở một siêu thị sách, tháng Tám bán được 10 620 quyển sách. Số sách bán được trong tháng Chín giảm 3 lần so với tháng Tám. Hỏi tháng Chín siêu thị đó bán được bao nhiêu quyển sách?",
        type: "multi_input",
        items: [
          { key: "ans", label: "Tháng Chín bán được:", suffix: "quyển sách", placeholder: "Nhập số", answers: ["3540"] }
        ],
        explain: "10 620 : 3 = 3 540 (quyển sách)."
      },
      {
        id: "b2-t3-c3",
        soCau: "Câu 3 (Trang 11)",
        prompt: "Tính giá trị của biểu thức.",
        type: "multi_input",
        items: [
          { key: "a", label: "a) (49 600 - 25 300) : 9 =", placeholder: "Kết quả", answers: ["2700"] },
          { key: "b", label: "b) 59 360 + 4 050 × 8 =", placeholder: "Kết quả", answers: ["91760"] }
        ],
        explain: "a) 2 700. b) 91 760."
      },
      {
        id: "b2-t3-c4",
        soCau: "Câu 4 (Trang 11)",
        prompt: "Một cửa hàng xăng dầu nhập về 8 500 l dầu. Số lít xăng nhập về gấp 4 lần số lít dầu nhập về. Hỏi cửa hàng đó nhập về tất cả bao nhiêu lít dầu và xăng?",
        type: "multi_input",
        items: [
          { key: "xang", label: "Số lít xăng:", suffix: "l", placeholder: "Nhập số", answers: ["34000"] },
          { key: "tong", label: "Tất cả số lít dầu và xăng:", suffix: "l", placeholder: "Nhập số", answers: ["42500"] }
        ],
        explain: "Xăng: 8 500 × 4 = 34 000 (l). Tổng: 8 500 + 34 000 = 42 500 (l)."
      },
      {
        id: "b2-t3-c5",
        soCau: "Câu 5 (Trang 11)",
        prompt: "Tính nhẩm.",
        type: "multi_input",
        items: [
          { key: "a", label: "a) (46 000 - 40 000) × 5 =", placeholder: "Kết quả", answers: ["30000"] },
          { key: "b", label: "b) 9 000 + 42 000 : 6 =", placeholder: "Kết quả", answers: ["16000"] }
        ],
        explain: "a) 30 000. b) 16 000."
      }
    ]
  },

  // =========================================================================
  // BÀI 3. SỐ CHẴN, SỐ LẺ (Trang 12 - 13)
  // =========================================================================
  {
    id: "bai-3-tiet-1",
    bai: "Bài 3. Số chẵn, số lẻ",
    tiet: "Tiết 1",
    trang: "12",
    questions: [
      {
        id: "b3-t1-c1",
        soCau: "Câu 1 (Trang 12)",
        prompt: "Phân loại số chẵn và số lẻ trong các số: 129; 3 150; 5 108; 371; 943; 6 565; 6 496; 872; 1 134; 207.",
        type: "multi_input",
        items: [
          { key: "chan", label: "Các số chẵn:", placeholder: "3 150, 5 108, 6 496, 872, 1 134", answers: ["3150, 5108, 6496, 872, 1134"] },
          { key: "le", label: "Các số lẻ:", placeholder: "129, 371, 943, 6 565, 207", answers: ["129, 371, 943, 6565, 207"] }
        ],
        explain: "Số chẵn tận cùng 0, 2, 4, 6, 8; số lẻ tận cùng 1, 3, 5, 7, 9."
      },
      {
        id: "b3-t1-c2",
        soCau: "Câu 2 (Trang 12)",
        prompt: "Viết tiếp vào chỗ chấm cho thích hợp (tia số từ 10 đến 22).",
        type: "multi_input",
        items: [
          { key: "chan", label: "Các số chẵn là:", placeholder: "10, 12, 14, 16, 18, 20, 22", answers: ["10, 12, 14, 16, 18, 20, 22"] },
          { key: "le", label: "Các số lẻ là:", placeholder: "11, 13, 15, 17, 19, 21", answers: ["11, 13, 15, 17, 19, 21"] }
        ],
        explain: "Chẵn: 10, 12, 14, 16, 18, 20, 22. Lẻ: 11, 13, 15, 17, 19, 21."
      },
      {
        id: "b3-t1-c3",
        soCau: "Câu 3 (Trang 12)",
        prompt: "Từ 110 đến 131 có ... số chẵn, có ... số lẻ.",
        type: "multi_input",
        items: [
          { key: "chan", label: "Số lượng số chẵn:", placeholder: "Số", answers: ["11"] },
          { key: "le", label: "Số lượng số lẻ:", placeholder: "Số", answers: ["11"] }
        ],
        explain: "Có 22 số liên tiếp từ 110 đến 131 nên gồm 11 số chẵn và 11 số lẻ."
      },
      {
        id: "b3-t1-c4",
        soCau: "Câu 4 (Trang 12)",
        prompt: "Việt đếm các số cách đều 5 từ 0 đến 100. Hỏi Việt đã đếm được bao nhiêu số chẵn, bao nhiêu số lẻ?",
        type: "multi_input",
        items: [
          { key: "chan", label: "Số lượng số chẵn:", placeholder: "Số", answers: ["11"] },
          { key: "le", label: "Số lượng số lẻ:", placeholder: "Số", answers: ["10"] }
        ],
        explain: "0, 10, ..., 100 có 11 số chẵn; 5, 15, ..., 95 có 10 số lẻ."
      }
    ]
  },
  {
    id: "bai-3-tiet-2",
    bai: "Bài 3. Số chẵn, số lẻ",
    tiet: "Tiết 2",
    trang: "12 – 13",
    questions: [
      {
        id: "b3-t2-c1",
        soCau: "Câu 1 (Trang 12)",
        prompt: "Số ?",
        type: "multi_input",
        items: [
          { key: "a1", label: "a) Dãy số chẵn 120; 122; ...; ...; 130 — Số thứ 3:", placeholder: "Số", answers: ["124"] },
          { key: "a2", label: "a) Số thứ 4:", placeholder: "Số", answers: ["126"] },
          { key: "a3", label: "a) Số thứ 5:", placeholder: "Số", answers: ["128"] },
          { key: "b1", label: "b) Dãy số lẻ 121; 123; ...; ...; 131 — Số thứ 3:", placeholder: "Số", answers: ["125"] },
          { key: "b2", label: "b) Số thứ 4:", placeholder: "Số", answers: ["127"] },
          { key: "b3", label: "b) Số thứ 5:", placeholder: "Số", answers: ["129"] }
        ],
        explain: "a) 124, 126, 128. b) 125, 127, 129."
      },
      {
        id: "b3-t2-c2",
        soCau: "Câu 2 (Trang 13)",
        prompt: "Viết tên bông hoa A, B, C hoặc D thích hợp vào chỗ chấm.",
        type: "multi_input",
        svgType: "bee_flowers",
        items: [
          { key: "a", label: "a) Ghi các số chẵn thì đến bông hoa:", placeholder: "A, B, C hoặc D", answers: ["D"] },
          { key: "b", label: "b) Ghi các số lẻ thì đến bông hoa:", placeholder: "A, B, C hoặc D", answers: ["A"] },
          { key: "c", label: "c) Ghi số chẵn rồi đến số lẻ thì đến bông hoa:", placeholder: "A, B, C hoặc D", answers: ["C"] },
          { key: "d", label: "d) Ghi số lẻ rồi đến số chẵn thì đến bông hoa:", placeholder: "A, B, C hoặc D", answers: ["B"] }
        ],
        explain: "a) D; b) A; c) C; d) B."
      },
      {
        id: "b3-t2-c3",
        soCau: "Câu 3 (Trang 13)",
        prompt: "a) Hai số chẵn / lẻ liên tiếp hơn kém nhau ... đơn vị. b) Viết tiếp các số liên tiếp.",
        type: "multi_input",
        items: [
          { key: "a_step", label: "a) Hơn kém nhau:", suffix: "đơn vị", placeholder: "Số", answers: ["2"] },
          { key: "b_chan", label: "b) 112; ...; ... (ba số chẵn liên tiếp):", placeholder: "114, 116", answers: ["114, 116"] },
          { key: "b_le", label: "b) 261; ...; ... (ba số lẻ liên tiếp):", placeholder: "263, 265", answers: ["263, 265"] }
        ],
        explain: "Hơn kém nhau 2 đơn vị; 114, 116; 263, 265."
      },
      {
        id: "b3-t2-c4",
        soCau: "Câu 4 (Trang 13)",
        prompt: "Từ ba thẻ số 9, 3, 0 lập được các số có ba chữ số:",
        type: "multi_input",
        items: [
          { key: "le", label: "Các số lẻ có ba chữ số là:", placeholder: "309, 390, 903", answers: ["309, 390, 903"] },
          { key: "chan", label: "Số chẵn có ba chữ số là:", placeholder: "930", answers: ["930"] }
        ],
        explain: "Số lẻ: 309, 390, 903. Số chẵn: 930."
      }
    ]
  },

  // =========================================================================
  // BÀI 4. BIỂU THỨC CHỨA CHỮ (Trang 14 - 16)
  // =========================================================================
  {
    id: "bai-4-tiet-1",
    bai: "Bài 4. Biểu thức chứa chữ",
    tiet: "Tiết 1",
    trang: "14",
    questions: [
      {
        id: "b4-t1-c1",
        soCau: "Câu 1 (Trang 14)",
        prompt: "Tính giá trị của biểu thức.",
        type: "multi_input",
        items: [
          { key: "a", label: "a) 20 × (a + 6) với a = 3:", placeholder: "Kết quả", answers: ["180"] },
          { key: "b", label: "b) 120 - 72 : b với b = 6:", placeholder: "Kết quả", answers: ["108"] }
        ],
        explain: "a) 180. b) 108."
      },
      {
        id: "b4-t1-c2",
        soCau: "Câu 2 (Trang 14)",
        prompt: "Chu vi P của hình vuông có cạnh a: P = a × 4.",
        type: "multi_input",
        items: [
          { key: "a1", label: "Với a = 6 m: P = [ô 1] × 4 =", suffix: "m", placeholder: "Số", answers: ["6"] },
          { key: "a2", label: "Với a = 6 m: Giá trị P =", suffix: "m", placeholder: "Số", answers: ["24"] },
          { key: "b1", label: "Với a = 7 dm: P = 7 × 4 =", suffix: "dm", placeholder: "Số", answers: ["28"] }
        ],
        explain: "6 × 4 = 24 m; 7 × 4 = 28 dm."
      },
      {
        id: "b4-t1-c3",
        soCau: "Câu 3 (Trang 14)",
        prompt: "a) Tính giá trị biểu thức 35 + 5 × a. b) Với giá trị nào của a thì biểu thức có giá trị lớn nhất?",
        type: "multi_input",
        items: [
          { key: "a1", label: "a = 1 →", placeholder: "Kết quả", answers: ["40"] },
          { key: "a3", label: "a = 3 →", placeholder: "Kết quả", answers: ["50"] },
          { key: "a8", label: "a = 8 →", placeholder: "Kết quả", answers: ["75"] },
          { key: "a4", label: "a = 4 →", placeholder: "Kết quả", answers: ["55"] },
          { key: "b_max", label: "b) Đáp án đúng (A, B, C, D):", placeholder: "C", answers: ["C"] }
        ],
        explain: "Với a = 8 giá trị bằng 75 (lớn nhất) → C."
      }
    ]
  },
  {
    id: "bai-4-tiet-2",
    bai: "Bài 4. Biểu thức chứa chữ",
    tiet: "Tiết 2",
    trang: "15",
    questions: [
      {
        id: "b4-t2-c1",
        soCau: "Câu 1 (Trang 15)",
        prompt: "Chu vi mảnh đất hình chữ nhật theo P = (a + b) × 2.",
        type: "multi_input",
        items: [
          { key: "r1", label: "Dài 16 m, rộng 9 m → Chu vi:", suffix: "m", placeholder: "Số", answers: ["50"] },
          { key: "r2", label: "Dài 42 m, rộng 29 m → Chu vi:", suffix: "m", placeholder: "Số", answers: ["142"] },
          { key: "r3", label: "Dài 75 m, rộng 50 m → Chu vi:", suffix: "m", placeholder: "Số", answers: ["250"] }
        ],
        explain: "50 m; 142 m; 250 m."
      },
      {
        id: "b4-t2-c2",
        soCau: "Câu 2 (Trang 15)",
        prompt: "Tính giá trị của biểu thức.",
        type: "multi_input",
        items: [
          { key: "a", label: "a) a + b : 2 với a = 34, b = 16:", placeholder: "Kết quả", answers: ["42"] },
          { key: "b", label: "b) (a + b) × 2 với a = 28, b = 42:", placeholder: "Kết quả", answers: ["140"] }
        ],
        explain: "a) 42. b) 140."
      },
      {
        id: "b4-t2-c3",
        soCau: "Câu 3 (Trang 15)",
        prompt: "Độ dài quãng đường ABCD tính theo S = m + n + p. Biết CD gấp 2 lần AB, m = 5 km, n = 8 km.",
        type: "multi_input",
        svgType: "path_abcd",
        items: [
          { key: "p", label: "Độ dài đoạn CD (p):", suffix: "km", placeholder: "Số", answers: ["10"] },
          { key: "s", label: "Độ dài quãng đường ABCD (S):", suffix: "km", placeholder: "Số", answers: ["23"] }
        ],
        explain: "p = 10 km; S = 5 + 8 + 10 = 23 km."
      },
      {
        id: "b4-t2-c4",
        soCau: "Câu 4 (Trang 15)",
        prompt: "Khoanh vào chữ đặt trước câu trả lời đúng: Với giá trị nào của m thì 12 : (3 - m) có giá trị bé nhất?",
        type: "single_choice",
        options: ["A. m = 2", "B. m = 1", "C. m = 0"],
        answer: "C",
        explain: "m = 0 cho giá trị 12 : 3 = 4 (bé nhất)."
      }
    ]
  },
  {
    id: "bai-4-tiet-3",
    bai: "Bài 4. Biểu thức chứa chữ",
    tiet: "Tiết 3",
    trang: "16",
    questions: [
      {
        id: "b4-t3-c1",
        soCau: "Câu 1 (Trang 16)",
        prompt: "Chu vi P của hình tam giác: P = a + b + c.",
        type: "multi_input",
        items: [
          { key: "a", label: "a) a = 62 cm, b = 75 cm, c = 81 cm → P =", suffix: "cm", placeholder: "Số", answers: ["218"] },
          { key: "b", label: "b) a = 50 dm, b = 61 dm, c = 72 dm → P =", suffix: "dm", placeholder: "Số", answers: ["183"] }
        ],
        explain: "a) 218 cm. b) 183 dm."
      },
      {
        id: "b4-t3-c2",
        soCau: "Câu 2 (Trang 16)",
        prompt: "Đ, S? (A) m - (n - p); (B) m × (n - p); (C) m × n - m × p; (D) m - n + p.",
        type: "multi_input",
        items: [
          { key: "a", label: "a) (A) = (B):", placeholder: "Đ hoặc S", answers: ["S"] },
          { key: "b", label: "b) (A) = (C):", placeholder: "Đ hoặc S", answers: ["S"] },
          { key: "c", label: "c) (A) = (D):", placeholder: "Đ hoặc S", answers: ["Đ", "D"] }
        ],
        explain: "m - (n - p) = m - n + p → (A) = (D) đúng."
      },
      {
        id: "b4-t3-c3",
        soCau: "Câu 3 (Trang 16)",
        prompt: "Nối mỗi biểu thức với quả bưởi ghi giá trị của biểu thức đó.",
        type: "multi_input",
        items: [
          { key: "e1", label: "a + b (a = 8, b = 6) =", placeholder: "Số", answers: ["14"] },
          { key: "e2", label: "a × 4 (a = 7) =", placeholder: "Số", answers: ["28"] },
          { key: "e3", label: "(m - 3) × 9 (m = 8) =", placeholder: "Số", answers: ["45"] },
          { key: "e4", label: "a × 2 + b × 2 (a = 7, b = 3) =", placeholder: "Số", answers: ["20"] },
          { key: "e5", label: "a × a (a = 5) =", placeholder: "Số", answers: ["25"] },
          { key: "e6", label: "a + b + c (a = 15, b = 6, c = 7) =", placeholder: "Số", answers: ["28"] }
        ],
        explain: "14; 28; 45; 20; 25; 28."
      }
    ]
  },

  // =========================================================================
  // BÀI 5. GIẢI BÀI TOÁN CÓ BA BƯỚC TÍNH (Trang 17 - 19)
  // =========================================================================
  {
    id: "bai-5-tiet-1",
    bai: "Bài 5. Giải bài toán có ba bước tính",
    tiet: "Tiết 1",
    trang: "17",
    questions: [
      {
        id: "b5-t1-c1",
        soCau: "Câu 1 (Trang 17)",
        prompt: "Mai mua 9 bông hoa hồng (6 000 đồng/bông) và 2 bó hoa cúc (30 000 đồng/bó). Hỏi Mai phải trả tất cả bao nhiêu tiền?",
        type: "multi_input",
        items: [
          { key: "total", label: "Mai phải trả tất cả:", suffix: "đồng", placeholder: "Nhập số", answers: ["114000"] }
        ],
        explain: "6 000 × 9 + 30 000 × 2 = 54 000 + 60 000 = 114 000 (đồng)."
      },
      {
        id: "b5-t1-c2",
        soCau: "Câu 2 (Trang 17)",
        prompt: "Chia 48 cái bánh nướng (4 cái/hộp) và 28 cái bánh dẻo (2 cái/hộp). Loại nào nhiều hộp hơn và nhiều hơn bao nhiêu hộp?",
        type: "multi_input",
        items: [
          { key: "who", label: "Loại nhiều hộp hơn:", placeholder: "bánh dẻo", answers: ["bánh dẻo", "banh deo"] },
          { key: "diff", label: "Nhiều hơn:", suffix: "hộp", placeholder: "Số", answers: ["2"] }
        ],
        explain: "Bánh nướng: 12 hộp; bánh dẻo: 14 hộp → bánh dẻo nhiều hơn 2 hộp."
      },
      {
        id: "b5-t1-c3",
        soCau: "Câu 3 (Trang 17)",
        prompt: "Tính chu vi hình tam giác ABC, biết AB = 15 cm, AC gấp 2 lần AB, AB ngắn hơn BC là 10 cm.",
        type: "multi_input",
        items: [
          { key: "ac", label: "Cạnh AC:", suffix: "cm", placeholder: "Số", answers: ["30"] },
          { key: "bc", label: "Cạnh BC:", suffix: "cm", placeholder: "Số", answers: ["25"] },
          { key: "cv", label: "Chu vi ABC:", suffix: "cm", placeholder: "Số", answers: ["70"] }
        ],
        explain: "AC = 30 cm; BC = 25 cm; Chu vi = 15 + 30 + 25 = 70 cm."
      }
    ]
  },
  {
    id: "bai-5-tiet-2",
    bai: "Bài 5. Giải bài toán có ba bước tính",
    tiet: "Tiết 2",
    trang: "18 – 19",
    questions: [
      {
        id: "b5-t2-c1",
        soCau: "Câu 1 (Trang 18)",
        prompt: "Đàn thứ nhất có 1 500 con, đàn thứ hai nhiều hơn đàn thứ nhất 400 con, đàn thứ ba ít hơn đàn thứ hai 300 con. Cả ba đàn có bao nhiêu con?",
        type: "multi_input",
        items: [
          { key: "total", label: "Cả ba đàn có:", suffix: "con", placeholder: "Nhập số", answers: ["5000"] }
        ],
        explain: "1 500 + 1 900 + 1 600 = 5 000 (con)."
      },
      {
        id: "b5-t2-c2",
        soCau: "Câu 2 (Trang 18)",
        prompt: "Cửa hàng có 350 m vải hoa. Lần 1 bán 75 m, lần 2 bán gấp đôi lần 1, lần 3 bán phần còn lại. Lần 3 bán được bao nhiêu mét?",
        type: "multi_input",
        items: [
          { key: "ans", label: "Lần thứ ba bán được:", suffix: "m", placeholder: "Nhập số", answers: ["125"] }
        ],
        explain: "350 - (75 + 150) = 125 (m)."
      },
      {
        id: "b5-t2-c3",
        soCau: "Câu 3 (Trang 18 – 19)",
        prompt: "Đặt đề toán theo tóm tắt rồi giải (Ngỗng, Vịt nhiều hơn Ngỗng 18 con, Gà nhiều hơn Vịt 15 con).",
        type: "multi_input",
        svgType: "diagram_b5_c3",
        items: [
          { key: "ans", label: "Biểu thức tổng 3 loại theo số ngỗng (a):", placeholder: "3a + 51", answers: ["3a + 51", "3xa+51"] }
        ],
        explain: "Tổng = a + (a + 18) + (a + 33) = 3a + 51."
      },
      {
        id: "b5-t2-c4",
        soCau: "Câu 4 (Trang 19)",
        prompt: "Thứ Sáu bán 12 máy tính, thứ Bảy nhiều hơn thứ Sáu 5 máy, Chủ nhật nhiều hơn thứ Bảy 10 máy. Chủ nhật bán bao nhiêu máy tính?",
        type: "multi_input",
        items: [
          { key: "ans", label: "Ngày Chủ nhật bán được:", suffix: "máy tính", placeholder: "Nhập số", answers: ["27"] }
        ],
        explain: "12 + 5 + 10 = 27 (máy tính)."
      }
    ]
  },

  // =========================================================================
  // BÀI 6. LUYỆN TẬP CHUNG (Trang 20 - 23)
  // =========================================================================
  {
    id: "bai-6-tiet-1",
    bai: "Bài 6. Luyện tập chung",
    tiet: "Tiết 1",
    trang: "20 – 21",
    questions: [
      {
        id: "b6-t1-c1",
        soCau: "Câu 1 (Trang 20)",
        prompt: "Trong các số: 63 968, 57 379, 56 949, 65 607.",
        type: "multi_input",
        items: [
          { key: "a_chan", label: "a) Số chẵn là:", placeholder: "63 968", answers: ["63968"] },
          { key: "a_le", label: "a) Các số lẻ là:", placeholder: "57 379, 56 949, 65 607", answers: ["57379, 56949, 65607"] },
          { key: "b_desc", label: "b) Từ lớn đến bé:", placeholder: "65 607, 63 968, 57 379, 56 949", answers: ["65607, 63968, 57379, 56949"] },
          { key: "c_round_min", label: "c) Làm tròn số bé nhất (56 949) đến hàng trăm:", placeholder: "56 900", answers: ["56900"] },
          { key: "d_round_max", label: "d) Làm tròn số lớn nhất (65 607) đến hàng nghìn:", placeholder: "66 000", answers: ["66000"] }
        ],
        explain: "a) 63 968 và 57 379, 56 949, 65 607. b) 65 607; 63 968; 57 379; 56 949. c) 56 900. d) 66 000."
      },
      {
        id: "b6-t1-c2",
        soCau: "Câu 2 (Trang 20)",
        prompt: "Đặt tính rồi tính.",
        type: "multi_input",
        items: [
          { key: "p1", label: "53 746 - 6 352 =", placeholder: "Kết quả", answers: ["47394"] },
          { key: "p2", label: "48 207 + 39 568 =", placeholder: "Kết quả", answers: ["87775"] },
          { key: "p3", label: "9 014 × 6 =", placeholder: "Kết quả", answers: ["54084"] },
          { key: "p4", label: "67 219 : 8 =", placeholder: "8402 dư 3", answers: ["8402 dư 3", "8402"] }
        ],
        explain: "47 394; 87 775; 54 084; 8 402 (dư 3)."
      },
      {
        id: "b6-t1-c3",
        soCau: "Câu 3 (Trang 21)",
        prompt: "Khoanh vào chữ đặt trước câu trả lời đúng.",
        type: "multi_choice",
        subQuestions: [
          {
            key: "a",
            label: "a) Biểu thức nào có giá trị lớn nhất?",
            options: ["A. 30 000 + 20 000 × 2", "B. 8 000 × 6 + 40 000", "C. 60 000 + 3 000 × 7"],
            answer: "B"
          },
          {
            key: "b",
            label: "b) Biểu thức nào có giá trị bé nhất?",
            options: ["A. 90 000 - 6 000 × 5", "B. 2 000 + 90 000 : 3", "C. 56 000 : 8 + 20 000"],
            answer: "C"
          }
        ],
        explain: "a) B (88 000); b) C (27 000)."
      },
      {
        id: "b6-t1-c4",
        soCau: "Câu 4 (Trang 21)",
        prompt: "Có 25 827 khán giả, gồm 19 473 khán giả nam. Khán giả nữ ít hơn khán giả nam bao nhiêu người?",
        type: "multi_input",
        items: [
          { key: "nu", label: "Số khán giả nữ:", suffix: "người", placeholder: "Số", answers: ["6354"] },
          { key: "diff", label: "Ít hơn khán giả nam:", suffix: "người", placeholder: "Số", answers: ["13119"] }
        ],
        explain: "Nữ: 6 354 người; ít hơn nam: 19 473 - 6 354 = 13 119 người."
      },
      {
        id: "b6-t1-c5",
        soCau: "Câu 5 (Trang 21)",
        prompt: "Tính giá trị của biểu thức.",
        type: "multi_input",
        items: [
          { key: "a", label: "a) 32 750 - 27 750 : 5 =", placeholder: "Kết quả", answers: ["27200"] },
          { key: "b", label: "b) 3 653 + 5 103 × 9 =", placeholder: "Kết quả", answers: ["49580"] }
        ],
        explain: "a) 27 200. b) 49 580."
      }
    ]
  },
  {
    id: "bai-6-tiet-2",
    bai: "Bài 6. Luyện tập chung",
    tiet: "Tiết 2",
    trang: "22 – 23",
    questions: [
      {
        id: "b6-t2-c1",
        soCau: "Câu 1 (Trang 22)",
        prompt: "Đặt tính rồi tính.",
        type: "multi_input",
        items: [
          { key: "a", label: "a) 13 107 × 9 =", placeholder: "Kết quả", answers: ["117963"] },
          { key: "b", label: "b) 61 237 : 7 =", placeholder: "8748 dư 1", answers: ["8748 dư 1", "8748"] }
        ],
        explain: "a) 117 963. b) 8 748 (dư 1)."
      },
      {
        id: "b6-t2-c2",
        soCau: "Câu 2 (Trang 22)",
        prompt: "Tính giá trị của biểu thức.",
        type: "multi_input",
        items: [
          { key: "a", label: "a) a + b - 457 với a = 643, b = 96:", placeholder: "Kết quả", answers: ["282"] },
          { key: "b", label: "b) 1 304 × m : n với m = 7, n = 8:", placeholder: "Kết quả", answers: ["1141"] }
        ],
        explain: "a) 282. b) 1 141."
      },
      {
        id: "b6-t2-c3",
        soCau: "Câu 3 (Trang 23)",
        prompt: "Việt mua 8 quyển vở (6 500 đồng/quyển) và 1 quyển truyện (18 000 đồng), đưa tờ 100 000 đồng. Tiền trả lại là bao nhiêu?",
        type: "multi_input",
        items: [
          { key: "change", label: "Tiền trả lại:", suffix: "đồng", placeholder: "Nhập số", answers: ["30000"] }
        ],
        explain: "100 000 - (6 500 × 8 + 18 000) = 30 000 (đồng)."
      },
      {
        id: "b6-t2-c4",
        soCau: "Câu 4 (Trang 23)",
        prompt: "Tính giá trị của biểu thức.",
        type: "multi_input",
        items: [
          { key: "a", label: "a) (13 528 - 7 425) × 5 =", placeholder: "Kết quả", answers: ["30515"] },
          { key: "b", label: "b) 18 463 + 7 520 + 4 380 =", placeholder: "Kết quả", answers: ["30363"] }
        ],
        explain: "a) 30 515. b) 30 363."
      },
      {
        id: "b6-t2-c5",
        soCau: "Câu 5 (Trang 23)",
        prompt: "Tuổi chị Lan là số lẻ bé nhất có hai chữ số khác nhau.",
        type: "multi_input",
        items: [
          { key: "age", label: "Tuổi của chị Lan:", suffix: "tuổi", placeholder: "Số", answers: ["13"] }
        ],
        explain: "Số lẻ bé nhất có hai chữ số khác nhau là 13."
      }
    ]
  },

  // =========================================================================
  // BÀI 7. ĐO GÓC, ĐƠN VỊ ĐO GÓC (Trang 24 - 26)
  // =========================================================================
  {
    id: "bai-7-tiet-1",
    bai: "Bài 7. Đo góc, đơn vị đo góc",
    tiet: "Tiết 1",
    trang: "24 – 25",
    questions: [
      {
        id: "b7-t1-c1",
        soCau: "Câu 1 (Trang 24 – 25)",
        prompt: "Quan sát thước đo góc rồi viết số đo của mỗi góc vào chỗ chấm.",
        type: "multi_input",
        svgType: "protractor_b7",
        items: [
          { key: "aob", label: "Góc đỉnh O; cạnh OA, OB bằng:", suffix: "°", placeholder: "Số đo", answers: ["70"] },
          { key: "cod", label: "Góc đỉnh O; cạnh OC, OD bằng:", suffix: "°", placeholder: "Số đo", answers: ["90"] },
          { key: "eog", label: "Góc đỉnh O; cạnh OE, OG bằng:", suffix: "°", placeholder: "Số đo", answers: ["120"] },
          { key: "mon", label: "Góc đỉnh O; cạnh OM, ON bằng:", suffix: "°", placeholder: "Số đo", answers: ["180"] }
        ],
        explain: "70°; 90°; 120°; 180°."
      },
      {
        id: "b7-t1-c2",
        soCau: "Câu 2 (Trang 25)",
        prompt: "Quan sát tranh rồi viết số đo các góc (45°, 90°, 36°, 52°).",
        type: "multi_input",
        svgType: "angles_b7_c2",
        items: [
          { key: "n", label: "Góc đỉnh N; cạnh NM, NH bằng:", suffix: "°", placeholder: "Số đo", answers: ["45"] },
          { key: "h", label: "Góc đỉnh H; cạnh HM, HN bằng:", suffix: "°", placeholder: "Số đo", answers: ["90"] },
          { key: "c", label: "Góc đỉnh C; cạnh CA, CB bằng:", suffix: "°", placeholder: "Số đo", answers: ["36"] },
          { key: "d", label: "Góc đỉnh D; cạnh DA, DB bằng:", suffix: "°", placeholder: "Số đo", answers: ["52"] },
          { key: "min_vtx", label: "b) Góc có số đo bé nhất là góc đỉnh:", placeholder: "C", answers: ["C"] }
        ],
        explain: "45°, 90°, 36°, 52°; bé nhất là góc đỉnh C (36°)."
      }
    ]
  },
  {
    id: "bai-7-tiet-2",
    bai: "Bài 7. Đo góc, đơn vị đo góc",
    tiet: "Tiết 2",
    trang: "25 – 26",
    questions: [
      {
        id: "b7-t2-c1",
        soCau: "Câu 1 (Trang 25)",
        prompt: "Viết số đo góc vào ô trống (120°, 90°, 60°, 90°).",
        type: "multi_input",
        svgType: "quad_120_90_60_90",
        items: [
          { key: "a", label: "Góc đỉnh A; cạnh AB, AD:", suffix: "°", placeholder: "Số đo", answers: ["120"] },
          { key: "b", label: "Góc đỉnh B; cạnh BA, BC:", suffix: "°", placeholder: "Số đo", answers: ["90"] },
          { key: "c", label: "Góc đỉnh C; cạnh CB, CD:", suffix: "°", placeholder: "Số đo", answers: ["60"] },
          { key: "d", label: "Góc đỉnh D; cạnh DA, DC:", suffix: "°", placeholder: "Số đo", answers: ["90"] }
        ],
        explain: "120°, 90°, 60°, 90°."
      },
      {
        id: "b7-t2-c2",
        soCau: "Câu 2 (Trang 26)",
        prompt: "Dùng thước đo góc để đo các góc của tam giác ABC.",
        type: "multi_input",
        svgType: "triangle_abc",
        items: [
          { key: "a", label: "Góc đỉnh A; cạnh AB, AC bằng:", suffix: "°", placeholder: "Số đo", answers: ["120"] },
          { key: "b", label: "Góc đỉnh B; cạnh BA, BC bằng:", suffix: "°", placeholder: "Số đo", answers: ["30"] },
          { key: "c", label: "Góc đỉnh C; cạnh CA, CB bằng:", suffix: "°", placeholder: "Số đo", answers: ["30"] }
        ],
        explain: "120°, 30°, 30°."
      },
      {
        id: "b7-t2-c3",
        soCau: "Câu 3 (Trang 26)",
        prompt: "Đo góc tạo bởi hai kim đồng hồ A (3 giờ), B (2 giờ), C (4 giờ), D (6 giờ).",
        type: "multi_input",
        svgType: "clocks_b7_c3",
        items: [
          { key: "a", label: "Đồng hồ A (3 giờ):", suffix: "°", placeholder: "Số đo", answers: ["90"] },
          { key: "b", label: "Đồng hồ B (2 giờ):", suffix: "°", placeholder: "Số đo", answers: ["60"] },
          { key: "c", label: "Đồng hồ C (4 giờ):", suffix: "°", placeholder: "Số đo", answers: ["120"] },
          { key: "d", label: "Đồng hồ D (6 giờ):", suffix: "°", placeholder: "Số đo", answers: ["180"] },
          { key: "max_clock", label: "b) Đồng hồ có góc lớn nhất:", placeholder: "D", answers: ["D"] }
        ],
        explain: "90°, 60°, 120°, 180° (đồng hồ D lớn nhất)."
      }
    ]
  },

  // =========================================================================
  // BÀI 8. GÓC NHỌN, GÓC TÙ, GÓC BẸT (Trang 27 - 32)
  // =========================================================================
  {
    id: "bai-8-tiet-1",
    bai: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 1",
    trang: "27 – 28",
    questions: [
      {
        id: "b8-t1-c1",
        soCau: "Câu 1 (Trang 27)",
        prompt: "Viết tiếp vào chỗ chấm cho thích hợp (theo mẫu: Góc tù).",
        type: "multi_input",
        svgType: "angles_b8_c1",
        items: [
          { key: "bnt", label: "Góc đỉnh N; cạnh NB, NT:", placeholder: "Góc nhọn", answers: ["góc nhọn", "goc nhon"] },
          { key: "lag", label: "Góc đỉnh A; cạnh AL, AG:", placeholder: "Góc bẹt", answers: ["góc bẹt", "goc bet"] },
          { key: "btq", label: "Góc đỉnh T; cạnh TB, TQ:", placeholder: "Góc tù", answers: ["góc tù", "goc tu"] },
          { key: "scl", label: "Góc đỉnh L; cạnh LS, LC:", placeholder: "Góc tù", answers: ["góc tù", "goc tu"] },
          { key: "th", label: "Góc ở dưới cùng bên phải:", placeholder: "Góc nhọn", answers: ["góc nhọn", "goc nhon"] }
        ],
        explain: "Góc nhọn (< 90°), góc tù (> 90° và < 180°), góc bẹt (180°)."
      },
      {
        id: "b8-t1-c2",
        soCau: "Câu 2 (Trang 27)",
        prompt: "Ghi chữ A vào mũi tàu góc tù và chữ B vào mũi tàu góc nhọn.",
        type: "multi_input",
        items: [
          { key: "tu", label: "Mũi tàu góc tù:", placeholder: "A hoặc B", answers: ["A"] },
          { key: "nhon", label: "Mũi tàu góc nhọn:", placeholder: "A hoặc B", answers: ["B"] }
        ],
        explain: "Ghi A cho góc tù, B cho góc nhọn."
      },
      {
        id: "b8-t1-c3",
        soCau: "Câu 3 (Trang 28)",
        prompt: "Miếng bánh của Linh không phải miếng lớn nhất và có góc ở đỉnh H không phải góc nhọn.",
        type: "multi_input",
        svgType: "pie_h_b8_c3",
        items: [
          { key: "ang_type", label: "Góc ở đỉnh H của miếng bánh Linh lấy là:", placeholder: "Góc tù", answers: ["góc tù", "goc tu"] }
        ],
        explain: "Góc ở đỉnh H là góc tù."
      },
      {
        id: "b8-t1-c4",
        soCau: "Câu 4 (Trang 28)",
        prompt: "Viết tên hình tứ giác thích hợp vào chỗ chấm (SDGL và NTHP).",
        type: "multi_input",
        svgType: "quads_b8_c4",
        items: [
          { key: "q1", label: "Tứ giác có 2 góc nhọn và 2 góc tù:", placeholder: "NTHP", answers: ["NTHP"] },
          { key: "q2", label: "Tứ giác có 2 góc vuông:", placeholder: "SDGL", answers: ["SDGL"] }
        ],
        explain: "NTHP có 2 góc nhọn và 2 góc tù; SDGL có 2 góc vuông."
      },
      {
        id: "b8-t1-c5",
        soCau: "Câu 5 (Trang 28)",
        prompt: "Vẽ thêm đoạn thẳng tạo góc nhọn, góc tù, góc bẹt.",
        type: "multi_input",
        svgType: "draw_b8_c5",
        items: [
          { key: "c_type", label: "c) IH và IK tạo thành:", placeholder: "Góc bẹt", answers: ["góc bẹt", "goc bet"] }
        ],
        explain: "IH và IK tạo góc bẹt."
      }
    ]
  },
  {
    id: "bai-8-tiet-2",
    bai: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 2",
    trang: "29 – 31",
    questions: [
      {
        id: "b8-t2-c1",
        soCau: "Câu 1 (Trang 29)",
        prompt: "Phân loại các góc nhọn, góc tù, góc bẹt, góc vuông trên hình trang 29.",
        type: "multi_input",
        items: [
          { key: "nhon", label: "Các góc nhọn:", placeholder: "góc đỉnh A; góc đỉnh M; góc đỉnh N; góc đỉnh S; góc đỉnh T", answers: ["góc đỉnh A; góc đỉnh M; góc đỉnh N; góc đỉnh S; góc đỉnh T"] },
          { key: "tu", label: "Các góc tù:", placeholder: "góc đỉnh B; góc đỉnh E; góc đỉnh K; góc đỉnh V", answers: ["góc đỉnh B; góc đỉnh E; góc đỉnh K; góc đỉnh V"] },
          { key: "bet", label: "Góc bẹt:", placeholder: "góc đỉnh L", answers: ["góc đỉnh L", "goc dinh L"] },
          { key: "vuong", label: "Góc vuông:", placeholder: "góc đỉnh C; góc đỉnh H; góc đỉnh P", answers: ["góc đỉnh C; góc đỉnh H; góc đỉnh P"] }
        ],
        explain: "Phân loại theo số đo so với góc vuông 90° và góc bẹt 180°."
      },
      {
        id: "b8-t2-c2",
        soCau: "Câu 2 (Trang 29)",
        prompt: "Đếm số góc vuông, góc nhọn, góc tù trong hình trang 29.",
        type: "multi_input",
        svgType: "rays_g_b8_c2",
        items: [
          { key: "vuong", label: "Số góc vuông:", placeholder: "Số", answers: ["1"] },
          { key: "nhon", label: "Số góc nhọn:", placeholder: "Số", answers: ["3"] },
          { key: "tu", label: "Số góc tù:", placeholder: "Số", answers: ["2"] }
        ],
        explain: "1 góc vuông, 3 góc nhọn, 2 góc tù."
      },
      {
        id: "b8-t2-c3",
        soCau: "Câu 3 (Trang 30)",
        prompt: "Quan sát mặt đồng hồ trang 30 và điền thời điểm tạo góc nhọn, góc tù, góc bẹt.",
        type: "multi_input",
        items: [
          { key: "nhon_time", label: "Lúc ... giờ tạo góc nhọn:", placeholder: "1 giờ", answers: ["1 giờ", "11 giờ", "1 gio", "11 gio"] },
          { key: "tu_time", label: "Lúc ... giờ tạo góc tù:", placeholder: "7 giờ", answers: ["7 giờ", "10 giờ", "7 gio", "10 gio"] },
          { key: "bet_time", label: "Lúc ... giờ tạo góc bẹt:", placeholder: "6 giờ", answers: ["6 giờ", "6 gio"] }
        ],
        explain: "1 giờ, 11 giờ: góc nhọn; 7 giờ, 10 giờ: góc tù; 6 giờ: góc bẹt."
      },
      {
        id: "b8-t2-c4",
        soCau: "Câu 4 (Trang 30)",
        prompt: "Miệng hộp đựng dế than, dế lửa và dế út tiêu (trang 30).",
        type: "multi_input",
        items: [
          { key: "many_acute", label: "a) Tứ giác có nhiều góc nhọn nhất:", placeholder: "ABCD", answers: ["ABCD", "ABCE"] },
          { key: "ut_tieu", label: "b) Miệng hộp dế út tiêu:", placeholder: "H", answers: ["H"] }
        ],
        explain: "Đối chiếu hình tứ giác ở Câu 4 trang 30."
      },
      {
        id: "b8-t2-c5",
        soCau: "Câu 5 (Trang 31)",
        prompt: "Anh cả đi đường Rồng. Em út đi đường không tạo với Rồng góc bẹt hay góc nhọn. Em út đi đến vương quốc nào?",
        type: "single_choice",
        svgType: "crossroads_b8_c5",
        options: ["A. Suối Ếch", "B. Bếp Sắt", "C. Hoa Đỏ"],
        answer: "A",
        explain: "Đường Suối Ếch vuông góc với đường Rồng → A. Suối Ếch."
      }
    ]
  },
  {
    id: "bai-8-tiet-3",
    bai: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    tiet: "Tiết 3",
    trang: "31 – 32",
    questions: [
      {
        id: "b8-t3-c1",
        soCau: "Câu 1 (Trang 31)",
        prompt: "Tìm 1 góc tù, 1 góc nhọn và 1 góc bẹt trong hình trang 31.",
        type: "multi_input",
        items: [
          { key: "tu", label: "Góc tù:", placeholder: "đỉnh A; cạnh AB, AC", answers: ["đỉnh A; cạnh AB, AC", "dinh A; canh AB, AC"] },
          { key: "nhon", label: "Góc nhọn:", placeholder: "đỉnh C; cạnh CA, CB", answers: ["đỉnh C; cạnh CA, CB", "dinh C; canh CA, CB"] },
          { key: "bet", label: "Góc bẹt:", placeholder: "đỉnh A; cạnh AE, AD", answers: ["đỉnh A; cạnh AE, AD", "dinh A; canh AE, AD"] }
        ],
        explain: "Xác định đúng đỉnh và cạnh của từng góc."
      },
      {
        id: "b8-t3-c2",
        soCau: "Câu 2 (Trang 31)",
        prompt: "Đếm số góc nhọn, góc vuông, góc tù trong hình trang 31.",
        type: "multi_input",
        items: [
          { key: "nhon", label: "Số góc nhọn:", placeholder: "Số", answers: ["4"] },
          { key: "vuong", label: "Số góc vuông:", placeholder: "Số", answers: ["2"] },
          { key: "tu", label: "Số góc tù:", placeholder: "Số", answers: ["2"] }
        ],
        explain: "4 góc nhọn, 2 góc vuông, 2 góc tù."
      },
      {
        id: "b8-t3-c3",
        soCau: "Câu 3 (Trang 32)",
        prompt: "Vẽ thêm đoạn thẳng OP và OQ theo yêu cầu (trang 32).",
        type: "multi_input",
        svgType: "oa_ob_b8_c3",
        items: [
          { key: "a_check", label: "a) OP tạo với OA:", placeholder: "Góc tù", answers: ["góc tù", "goc tu"] },
          { key: "b_check", label: "b) OQ tạo với OA và OB:", placeholder: "Góc nhọn", answers: ["góc nhọn", "goc nhon"] }
        ],
        explain: "OP tạo góc tù với OA; OQ tạo góc nhọn với OA và OB."
      },
      {
        id: "b8-t3-c4",
        soCau: "Câu 4 (Trang 32)",
        prompt: "Sau bước thứ năm gấp tờ giấy hình vuông, hình thu được có mấy góc vuông và mấy góc tù ở các đỉnh?",
        type: "multi_input",
        svgType: "origami_b8_c4",
        items: [
          { key: "vuong", label: "Số góc vuông:", placeholder: "Số", answers: ["1"] },
          { key: "tu", label: "Số góc tù:", placeholder: "Số", answers: ["2"] }
        ],
        explain: "1 góc vuông và 2 góc tù."
      },
      {
        id: "b8-t3-c5",
        soCau: "Câu 5 (Trang 32)",
        prompt: "Hai bạn đứng dựa lưng vào nhau rồi mỗi bạn đi thẳng về phía trước. Góc tạo bởi hai đoạn thẳng đó là góc gì?",
        type: "single_choice",
        options: ["A. Góc nhọn", "B. Góc vuông", "C. Góc tù", "D. Góc bẹt"],
        answer: "D",
        explain: "Hai đoạn thẳng đối nhau tạo thành đường thẳng → Góc bẹt (D)."
      }
    ]
  }
];

function normalizeVietnamese(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeNumberToken(str) {
  return String(str || "")
    .replace(/[.,_]/g, "")
    .replace(/\s+/g, "")
    .trim();
}

function isSmartMatch(userVal, acceptedList) {
  const raw = String(userVal || "").trim();
  if (!raw) return false;

  const normUserNoSpace = normalizeNumberToken(raw);
  const normUserText = normalizeVietnamese(raw);

  for (const ans of acceptedList) {
    const ansStr = String(ans).trim();
    const ansNoSpace = normalizeNumberToken(ansStr);
    const ansText = normalizeVietnamese(ansStr);

    if (/^\d+$/.test(ansNoSpace) && /^\d+$/.test(normUserNoSpace)) {
      if (normUserNoSpace === ansNoSpace) return true;
    }

    if (ansStr.includes(",")) {
      const expectedItems = ansStr
        .split(",")
        .map(x => normalizeNumberToken(x) || normalizeVietnamese(x))
        .filter(Boolean);
      const userItems = raw
        .split(/[,;]+/)
        .map(x => normalizeNumberToken(x) || normalizeVietnamese(x))
        .filter(Boolean);
      if (
        expectedItems.length === userItems.length &&
        expectedItems.every((exp, idx) => exp === userItems[idx])
      ) {
        return true;
      }
    }

    if (normUserText === ansText) return true;
  }
  return false;
}

function gradeQuestion(q, state) {
  if (q.type === "single_choice") {
    const ok = state[q.id] === q.answer;
    return { correct: ok ? 1 : 0, total: 1, isCorrect: ok };
  }
  if (q.type === "multi_choice") {
    let okCount = 0;
    q.subQuestions.forEach(sq => {
      if (state[`${q.id}__${sq.key}`] === sq.answer) okCount++;
    });
    return { correct: okCount, total: q.subQuestions.length, isCorrect: okCount === q.subQuestions.length };
  }
  if (q.type === "multi_input") {
    let okCount = 0;
    q.items.forEach(it => {
      if (isSmartMatch(state[`${q.id}__${it.key}`], it.answers)) okCount++;
    });
    return { correct: okCount, total: q.items.length, isCorrect: okCount === q.items.length };
  }
  if (q.type === "table_fill") {
    const keys = Object.keys(q.answers || {});
    let okCount = 0;
    keys.forEach(k => {
      if (isSmartMatch(state[`${q.id}__${k}`], q.answers[k])) okCount++;
    });
    return { correct: okCount, total: keys.length, isCorrect: okCount === keys.length };
  }
  return { correct: 0, total: 1, isCorrect: false };
}

window.BATCH_1_LESSONS = BATCH_1_LESSONS;
window.gradeQuestion = gradeQuestion;
