addLessonBatch("ky1", [
  {
    id: "bai-01",
    title: "Bài 1. Ôn tập các số đến 100 000",
    pageInfo: "Trang 5–7",
    questions: [
      {
        id: "b1-t1-b1",
        section: "Tiết 1",
        number: "Bài 1",
        type: "table_grid",
        prompt: "Hoàn thành bảng sau (theo mẫu).",
        headers: ["Viết số", "Hàng chục nghìn", "Hàng nghìn", "Hàng trăm", "Hàng chục", "Hàng đơn vị", "Đọc số"],
        rows: [
          { cells: [{ fixed: "41 706" }, { fixed: "4" }, { fixed: "1" }, { fixed: "7" }, { fixed: "0" }, { fixed: "6" }, { fixed: "bốn mươi mốt nghìn bảy trăm linh sáu", left: true }] },
          { cells: [{ key: "r1c0", answer: "53014", matchType: "number" }, { fixed: "5" }, { fixed: "3" }, { key: "r1c3", answer: "0", matchType: "number" }, { fixed: "1" }, { fixed: "4" }, { fixed: "năm mươi ba nghìn không trăm mười bốn", left: true }] },
          { cells: [{ key: "r2c0", answer: "96375", matchType: "number" }, { key: "r2c1", answer: "9", matchType: "number" }, { key: "r2c2", answer: "6" }, { fixed: "3" }, { key: "r2c4", answer: "7", matchType: "number" }, { fixed: "5" }, { fixed: "chín mươi sáu nghìn ba trăm bảy mươi lăm", left: true }] },
          { cells: [{ key: "r3c0", answer: "9309", matchType: "number" }, { key: "r3c1", answer: "0", matchType: "number" }, { fixed: "9" }, { key: "r3c3", answer: "3", matchType: "number" }, { fixed: "0" }, { key: "r3c5", answer: "9", matchType: "number" }, { fixed: "chín nghìn ba trăm linh chín", left: true }] }
        ],
        steps: ["Xác định chữ số ở từng hàng để viết và đọc số đúng."],
        answerText: "53 014 (trăm: 0) · 96 375 (chục nghìn: 9, nghìn: 6, chục: 7) · 9 309 (chục nghìn: 0, trăm: 3, chục: 0, đơn vị: 9)"
      },
      {
        id: "b1-t1-b2",
        section: "Tiết 1",
        number: "Bài 2",
        type: "multi_number",
        prompt: "Nối (theo mẫu) — Nhập số tương ứng với mỗi cách viết theo hàng.",
        items: [
          { id: "m1", label: "2 chục nghìn, 5 nghìn, 3 trăm, 7 chục và 1 đơn vị:", answer: 25371 },
          { id: "m2", label: "6 chục nghìn, 3 nghìn, 1 trăm, 3 chục:", answer: 63130 },
          { id: "m3", label: "8 chục nghìn, 8 nghìn, 4 trăm và 8 chục:", answer: 88480 },
          { id: "m4", label: "9 chục nghìn, 5 nghìn và 6 đơn vị:", answer: 95006 }
        ],
        steps: ["Ghép các chữ số theo đúng thứ tự các hàng từ cao xuống thấp."],
        answerText: "25 371 · 63 130 · 88 480 · 95 006"
      },
      {
        id: "b1-t1-b3",
        section: "Tiết 1",
        number: "Bài 3",
        type: "multi_number",
        prompt: "Viết số thích hợp vào chỗ chấm.",
        items: [
          { id: "a", label: "a) 8 741 = 8 000 + 700 + 40 +", answer: 1 },
          { id: "b", label: "b) 54 283 = 50 000 + 4 000 +", suffix: "+ 80 + 3", answer: 200 },
          { id: "c", label: "c) 69 240 = 60 000 + 9 000 + 200 +", answer: 40 },
          { id: "d", label: "d) 95 602 = 90 000 + 5 000 +", suffix: "+ 2", answer: 600 }
        ],
        steps: ["Phân tích số thành tổng giá trị các chữ số theo từng hàng."],
        answerText: "a) 1 · b) 200 · c) 40 · d) 600"
      },
      {
        id: "b1-t1-b4",
        section: "Tiết 1",
        number: "Bài 4",
        type: "multi_number",
        prompt: "Số?",
        items: [
          { id: "a1", label: "a) 23 156 ; 23 157 ; [ô 1] ; 23 159 → ô 1:", answer: 23158 },
          { id: "a2", label: "a) ... ; 23 159 ; [ô 2] ; 23 161 → ô 2:", answer: 23160 },
          { id: "a3", label: "a) ... ; 23 161 ; [ô 3] ; 23 163 → ô 3:", answer: 23162 },
          { id: "b1", label: "b) 80 100 ; [ô 1] ; 80 300 ; 80 400 ; 80 500 → ô 1:", answer: 80200 }
        ],
        steps: ["a) Dãy số liên tiếp hơn kém nhau 1 đơn vị.", "b) Dãy số tròn trăm liên tiếp hơn kém nhau 100 đơn vị."],
        answerText: "a) 23 158 ; 23 160 ; 23 162 · b) 80 200"
      },
      {
        id: "b1-t1-b5",
        section: "Tiết 1",
        number: "Bài 5",
        type: "table_grid",
        prompt: "Số?",
        headers: ["Số liền trước", "Số đã cho", "Số liền sau"],
        rows: [
          { cells: [{ fixed: "40 317" }, { fixed: "40 318" }, { key: "s0", answer: "40319", matchType: "number" }] },
          { cells: [{ key: "s1_pre", answer: "21419", matchType: "number" }, { fixed: "21 420" }, { fixed: "21 421" }] },
          { cells: [{ key: "s2_pre", answer: "59000", matchType: "number" }, { fixed: "59 001" }, { key: "s2_next", answer: "59002", matchType: "number" }] },
          { cells: [{ key: "s3_pre", answer: "87499", matchType: "number" }, { fixed: "87 500" }, { key: "s3_next", answer: "87501", matchType: "number" }] }
        ],
        steps: ["Số liền trước kém số đã cho 1 đơn vị; số liền sau hơn số đã cho 1 đơn vị."],
        answerText: "40 319 · 21 419 · 59 000 và 59 002 · 87 499 và 87 501"
      },
      {
        id: "b1-t2-b1",
        section: "Tiết 2",
        number: "Bài 1",
        type: "sign_list",
        prompt: "Điền dấu >, < hoặc = thích hợp.",
        items: [
          { id: "a1", label: "a) 10 000", right: "9 999", answer: ">" },
          { id: "a2", label: "a) 83 689", right: "83 700", answer: "<" },
          { id: "a3", label: "a) 42 000", right: "41 999", answer: ">" },
          { id: "b1", label: "b) 7 452", right: "7 000 + 500 + 40 + 2", answer: "=" },
          { id: "b2", label: "b) 68 704", right: "60 000 + 8 000 + 700 + 4", answer: "=" },
          { id: "b3", label: "b) 90 990", right: "90 000 + 900 + 90", answer: "=" }
        ],
        steps: ["So sánh từng cặp số hoặc tính giá trị biểu thức ở vế phải rồi so sánh."],
        answerText: "a) >, <, > · b) =, =, ="
      },
      {
        id: "b1-t2-b2a",
        section: "Tiết 2",
        number: "Bài 2a",
        type: "choice",
        prompt: "Trong các số 41 678, 40 768, 39 999, 50 000. Số bé nhất là:",
        choices: [
          { key: "A", label: "41 678" },
          { key: "B", label: "40 768" },
          { key: "C", label: "39 999" },
          { key: "D", label: "50 000" }
        ],
        answerChoice: "C",
        steps: ["39 999 có chữ số hàng chục nghìn là 3, bé nhất trong các số đã cho."],
        answerText: "C (39 999)"
      },
      {
        id: "b1-t2-b2b",
        section: "Tiết 2",
        number: "Bài 2b",
        type: "choice",
        prompt: "Số nào dưới đây có chữ số hàng nghìn là 5?",
        choices: [
          { key: "A", label: "62 597" },
          { key: "B", label: "85 468" },
          { key: "C", label: "51 490" },
          { key: "D", label: "70 259" }
        ],
        answerChoice: "B",
        steps: ["Số 85 468 có chữ số 5 nằm ở hàng nghìn."],
        answerText: "B (85 468)"
      },
      {
        id: "b1-t2-b2c",
        section: "Tiết 2",
        number: "Bài 2c",
        type: "choice",
        prompt: "Số dân của một phường là 16 469 người. Số dân của phường đó làm tròn đến hàng trăm là:",
        choices: [
          { key: "A", label: "16 400" },
          { key: "B", label: "16 000" },
          { key: "C", label: "16 470" },
          { key: "D", label: "16 500" }
        ],
        answerChoice: "D",
        steps: ["Chữ số hàng chục của 16 469 là 6 (≥ 5) nên làm tròn lên thành 16 500."],
        answerText: "D (16 500)"
      },
      {
        id: "b1-t2-b3",
        section: "Tiết 2",
        number: "Bài 3",
        type: "multi_number",
        prompt: "Số? (Phân tích số thành tổng theo hàng).",
        items: [
          { id: "n1", label: "8 397 = 8 000 + 300 + 90 +", answer: 7 },
          { id: "n2", label: "70 691 = 70 000 + 600 + ... + 1 → giá trị hàng chục:", answer: 90 },
          { id: "n3", label: "90 486 = 90 000 + ... + 80 + 6 → giá trị hàng nghìn:", answer: 0 },
          { id: "n4", label: "45 203 = ... + 5 000 + 200 + 3 → giá trị hàng chục nghìn:", answer: 40000 }
        ],
        steps: ["Xác định giá trị của từng chữ số theo vị trí hàng."],
        answerText: "7 · 90 · 0 · 40 000"
      },
      {
        id: "b1-t2-b4",
        section: "Tiết 2",
        number: "Bài 4",
        type: "multi_number",
        prompt: "Số liều vắc-xin Sởi: Thứ Năm 29 650; Thứ Bảy 31 875; Thứ Sáu 26 986; Chủ nhật 32 008.",
        items: [
          { id: "max", label: "a) Ngày tiêm nhiều nhất (số liều cao nhất):", answer: 32008 },
          { id: "min", label: "a) Ngày tiêm ít nhất (số liều thấp nhất):", answer: 26986 }
        ],
        steps: ["So sánh: 26 986 < 29 650 < 31 875 < 32 008.", "Nhiều nhất: Chủ nhật (32 008); Ít nhất: Thứ Sáu (26 986).", "Thứ tự từ nhiều đến ít: Chủ nhật, Thứ Bảy, Thứ Năm, Thứ Sáu."],
        answerText: "Nhiều nhất: Chủ nhật (32 008) · Ít nhất: Thứ Sáu (26 986) · Thứ tự: Chủ nhật, Thứ Bảy, Thứ Năm, Thứ Sáu"
      },
      {
        id: "b1-t2-b5",
        section: "Tiết 2",
        number: "Bài 5",
        type: "multi_number",
        prompt: "Từ các que tính xếp số 39 458.",
        items: [
          { id: "s1", label: "Chuyển chỗ 1 que tính xếp được số lớn nhất:", answer: 39958 },
          { id: "s2", label: "Chuyển chỗ 2 que tính xếp được số bé nhất:", answer: 35458 }
        ],
        steps: ["Chuyển que tính phù hợp để xếp số lớn nhất hoặc bé nhất có thể."],
        answerText: "Số lớn nhất: 39 958 · Số bé nhất: 35 458"
      }
    ]
  },
  {
    id: "bai-02",
    title: "Bài 2. Ôn tập các phép tính trong phạm vi 100 000",
    pageInfo: "Trang 8–11",
    questions: [
      {
        id: "b2-t1-b1",
        section: "Tiết 1",
        number: "Bài 1",
        type: "multi_number",
        prompt: "Tính nhẩm.",
        items: [
          { id: "a1", label: "a) 6 000 + 5 000 =", answer: 11000 },
          { id: "a2", label: "a) 14 000 - 8 000 =", answer: 6000 },
          { id: "a3", label: "a) 48 000 + 50 000 =", answer: 98000 },
          { id: "b1", label: "b) 27 000 + 3 000 + 7 000 =", answer: 37000 },
          { id: "b2", label: "b) 52 000 - 2 000 - 30 000 =", answer: 20000 },
          { id: "b3", label: "b) 63 000 + 6 000 - 39 000 =", answer: 30000 }
        ],
        steps: ["Thực hiện cộng, trừ nhẩm theo đơn vị nghìn."],
        answerText: "a) 11 000 ; 6 000 ; 98 000 · b) 37 000 ; 20 000 ; 30 000"
      },
      {
        id: "b2-t1-b2",
        section: "Tiết 1",
        number: "Bài 2",
        type: "multi_number",
        prompt: "Đặt tính rồi tính.",
        items: [
          { id: "p1", label: "7 538 + 8 291 =", answer: 15829 },
          { id: "p2", label: "47 356 + 34 472 =", answer: 81828 },
          { id: "p3", label: "42 152 - 926 =", answer: 41226 },
          { id: "p4", label: "83 690 - 35 402 =", answer: 48288 }
        ],
        steps: ["Đặt tính thẳng hàng và thực hiện cộng, trừ từ phải sang trái."],
        answerText: "15 829 ; 81 828 ; 41 226 ; 48 288"
      },
      {
        id: "b2-t1-b3",
        section: "Tiết 1",
        number: "Bài 3",
        type: "multi_number",
        prompt: "Tính giá trị của biểu thức.",
        items: [
          { id: "a", label: "a) 53 820 - (38 517 - 6 517) =", answer: 21820 },
          { id: "b", label: "b) 20 400 + 7 250 + 3 250 =", answer: 30900 }
        ],
        steps: ["a) 38 517 - 6 517 = 32 000; 53 820 - 32 000 = 21 820.", "b) 20 400 + (7 250 + 3 250) = 20 400 + 10 500 = 30 900."],
        answerText: "a) 21 820 · b) 30 900"
      },
      {
        id: "b2-t1-b4",
        section: "Tiết 1",
        number: "Bài 4",
        type: "multi_number",
        prompt: "Đôi dép giá 56 000 đồng, hộp bút ít hơn đôi dép 43 500 đồng. Mẹ mua 1 đôi dép và 1 hộp bút hết bao nhiêu tiền?",
        items: [
          { id: "tong", label: "Tổng số tiền mẹ phải trả (đồng):", answer: 68500 }
        ],
        steps: ["Giá hộp bút: 56 000 - 43 500 = 12 500 (đồng).", "Tổng tiền: 56 000 + 12 500 = 68 500 (đồng)."],
        answerText: "68 500 đồng"
      },
      {
        id: "b2-t1-b5",
        section: "Tiết 1",
        number: "Bài 5",
        type: "multi_number",
        prompt: "Viết chữ số thích hợp vào ô trống (phép cộng và phép trừ đặt cột dọc trong sách).",
        items: [
          { id: "a", label: "a) Giá trị tổng hàng trăm (49 + 368):", answer: 417 },
          { id: "b", label: "b) Giá trị hiệu (8 967 - 569):", answer: 8398 }
        ],
        steps: ["Điền các chữ số còn thiếu sao cho phép cộng và phép trừ thẳng hàng chính xác."],
        answerText: "Điền các chữ số khớp với từng cột hàng đơn vị, chục, trăm, nghìn."
      },
      {
        id: "b2-t2-b1",
        section: "Tiết 2",
        number: "Bài 1",
        type: "multi_number",
        prompt: "Nối các phép tính có cùng kết quả.",
        items: [
          { id: "c1", label: "Giá trị của 20 000 × 2 và 80 000 : 2:", answer: 40000 },
          { id: "c2", label: "Giá trị của 5 000 × 4 và 60 000 : 3:", answer: 20000 },
          { id: "c3", label: "Giá trị của 6 000 × 5:", answer: 30000 }
        ],
        steps: ["20 000 × 2 = 40 000; 5 000 × 4 = 20 000; 6 000 × 5 = 30 000; 60 000 : 3 = 20 000; 80 000 : 2 = 40 000."],
        answerText: "40 000 · 20 000 · 30 000"
      },
      {
        id: "b2-t2-b2",
        section: "Tiết 2",
        number: "Bài 2",
        type: "multi_number",
        prompt: "Đặt tính rồi tính.",
        items: [
          { id: "p1", label: "6 152 × 4 =", answer: 24608 },
          { id: "p2", label: "13 051 × 7 =", answer: 91357 },
          { id: "p3", label: "42 516 : 6 =", answer: 7086 },
          { id: "p4", label: "72 915 : 9 =", answer: 8101 }
        ],
        steps: ["Thực hiện nhân, chia các số trong phạm vi 100 000."],
        answerText: "24 608 ; 91 357 ; 7 086 ; 8 101"
      },
      {
        id: "b2-t2-b3",
        section: "Tiết 2",
        number: "Bài 3",
        type: "multi_number",
        prompt: "5 xe chở mỗi xe 3 800 kg muối, chia đều cho 8 xã. Mỗi xã nhận được bao nhiêu ki-lô-gam muối?",
        items: [
          { id: "kq", label: "Số ki-lô-gam muối mỗi xã nhận được:", answer: 2375 }
        ],
        steps: ["Tổng số muối: 3 800 × 5 = 19 000 (kg).", "Mỗi xã nhận: 19 000 : 8 = 2 375 (kg)."],
        answerText: "2 375 kg"
      },
      {
        id: "b2-t2-b4",
        section: "Tiết 2",
        number: "Bài 4",
        type: "multi_number",
        prompt: "Tính giá trị của biểu thức.",
        items: [
          { id: "a", label: "a) 24 000 : 6 × 5 =", answer: 20000 },
          { id: "b", label: "b) 20 219 × (32 : 8) =", answer: 80876 }
        ],
        steps: ["a) 24 000 : 6 = 4 000; 4 000 × 5 = 20 000.", "b) 32 : 8 = 4; 20 219 × 4 = 80 876."],
        answerText: "a) 20 000 · b) 80 876"
      },
      {
        id: "b2-t2-b5",
        section: "Tiết 2",
        number: "Bài 5",
        type: "multi_number",
        prompt: "Viết chữ số thích hợp vào ô trống (phép nhân ...8 × ... = ...07).",
        items: [
          { id: "tich", label: "Giá trị tích đúng (ví dụ 29 × 7 hoặc 58 × 7 = 406; với ...07: 101 × 7 = 707):", answer: 707 }
        ],
        steps: ["Tìm chữ số thích hợp sao cho hàng đơn vị và hàng trăm của tích khớp với đề bài."],
        answerText: "Điền chữ số đúng theo phép nhân trong vở."
      },
      {
        id: "b2-t3-b1a",
        section: "Tiết 3",
        number: "Bài 1a",
        type: "choice",
        prompt: "Tổng của 46 583 và 7 360 là:",
        choices: [
          { key: "A", label: "53 843" },
          { key: "B", label: "53 943" },
          { key: "C", label: "43 943" },
          { key: "D", label: "39 223" }
        ],
        answerChoice: "B",
        steps: ["46 583 + 7 360 = 53 943."],
        answerText: "B (53 943)"
      },
      {
        id: "b2-t3-b1b",
        section: "Tiết 3",
        number: "Bài 1b",
        type: "choice",
        prompt: "Hiệu của 76 539 và 57 492 là:",
        choices: [
          { key: "A", label: "19 047" },
          { key: "B", label: "29 147" },
          { key: "C", label: "19 147" },
          { key: "D", label: "19 074" }
        ],
        answerChoice: "A",
        steps: ["76 539 - 57 492 = 19 047."],
        answerText: "A (19 047)"
      },
      {
        id: "b2-t3-b1c",
        section: "Tiết 3",
        number: "Bài 1c",
        type: "choice",
        prompt: "Tích của 18 106 và 5 là:",
        choices: [
          { key: "A", label: "50 530" },
          { key: "B", label: "90 500" },
          { key: "C", label: "90 530" },
          { key: "D", label: "90 503" }
        ],
        answerChoice: "C",
        steps: ["18 106 × 5 = 90 530."],
        answerText: "C (90 530)"
      },
      {
        id: "b2-t3-b1d",
        section: "Tiết 3",
        number: "Bài 1d",
        type: "choice",
        prompt: "Thực hiện phép tính 48 724 : 7 được:",
        choices: [
          { key: "A", label: "Thương là 6 960 và số dư là 11." },
          { key: "B", label: "Thương là 696 và số dư là 4." },
          { key: "C", label: "Thương là 6 960 và số dư là 3." },
          { key: "D", label: "Thương là 6 960 và số dư là 4." }
        ],
        answerChoice: "D",
        steps: ["48 724 : 7 = 6 960 (dư 4)."],
        answerText: "D (Thương là 6 960 và số dư là 4)"
      },
      {
        id: "b2-t3-b2",
        section: "Tiết 3",
        number: "Bài 2",
        type: "multi_number",
        prompt: "Tháng Tám bán được 10 620 quyển sách, tháng Chín giảm 3 lần so với tháng Tám. Tháng Chín bán được bao nhiêu quyển?",
        items: [
          { id: "sach", label: "Số sách bán được trong tháng Chín:", answer: 3540 }
        ],
        steps: ["10 620 : 3 = 3 540 (quyển sách)."],
        answerText: "3 540 quyển sách"
      },
      {
        id: "b2-t3-b3",
        section: "Tiết 3",
        number: "Bài 3",
        type: "multi_number",
        prompt: "Tính giá trị của biểu thức.",
        items: [
          { id: "a", label: "a) (49 600 - 25 300) : 9 =", answer: 2700 },
          { id: "b", label: "b) 59 360 + 4 050 × 8 =", answer: 91760 }
        ],
        steps: ["a) 24 300 : 9 = 2 700.", "b) 59 360 + 32 400 = 91 760."],
        answerText: "a) 2 700 · b) 91 760"
      },
      {
        id: "b2-t3-b4",
        section: "Tiết 3",
        number: "Bài 4",
        type: "multi_number",
        prompt: "Nhập về 8 500 l dầu; số lít xăng gấp 4 lần số lít dầu. Cửa hàng nhập về tất cả bao nhiêu lít dầu và xăng?",
        items: [
          { id: "tong", label: "Tổng số lít dầu và xăng:", answer: 42500 }
        ],
        steps: ["Số lít xăng: 8 500 × 4 = 34 000 (l).", "Tổng cộng: 8 500 + 34 000 = 42 500 (l)."],
        answerText: "42 500 l"
      },
      {
        id: "b2-t3-b5",
        section: "Tiết 3",
        number: "Bài 5",
        type: "multi_number",
        prompt: "Tính nhẩm.",
        items: [
          { id: "a", label: "a) (46 000 - 40 000) × 5 =", answer: 30000 },
          { id: "b", label: "b) 9 000 + 42 000 : 6 =", answer: 16000 }
        ],
        steps: ["a) 6 000 × 5 = 30 000.", "b) 9 000 + 7 000 = 16 000."],
        answerText: "a) 30 000 · b) 16 000"
      }
    ]
  },
  {
    id: "bai-03",
    title: "Bài 3. Số chẵn, số lẻ",
    pageInfo: "Trang 12–13",
    questions: [
      {
        id: "b3-t1-b1",
        section: "Tiết 1",
        number: "Bài 1",
        type: "multi_number",
        prompt: "Khoanh màu đỏ vào số chẵn, màu xanh vào số lẻ trong các số: 129; 3 150; 5 108; 371; 943; 6 565; 6 496; 872; 1 134; 207.",
        items: [
          { id: "chan", label: "Số lượng số chẵn:", answer: 5 },
          { id: "le", label: "Số lượng số lẻ:", answer: 5 }
        ],
        steps: ["Số chẵn: 3 150; 5 108; 6 496; 872; 1 134.", "Số lẻ: 129; 371; 943; 6 565; 207."],
        answerText: "Số chẵn: 3 150; 5 108; 6 496; 872; 1 134 · Số lẻ: 129; 371; 943; 6 565; 207"
      },
      {
        id: "b3-t1-b2",
        section: "Tiết 1",
        number: "Bài 2",
        type: "multi_number",
        prompt: "Trên tia số từ 10 đến 22: đếm số lượng số chẵn và số lẻ.",
        items: [
          { id: "chan", label: "Số lượng số chẵn trên tia số:", answer: 7 },
          { id: "le", label: "Số lượng số lẻ trên tia số:", answer: 6 }
        ],
        steps: ["Số chẵn: 10, 12, 14, 16, 18, 20, 22.", "Số lẻ: 11, 13, 15, 17, 19, 21."],
        answerText: "Số chẵn: 10; 12; 14; 16; 18; 20; 22 · Số lẻ: 11; 13; 15; 17; 19; 21"
      },
      {
        id: "b3-t1-b3",
        section: "Tiết 1",
        number: "Bài 3",
        type: "multi_number",
        prompt: "Từ 110 đến 131 có bao nhiêu số chẵn, bao nhiêu số lẻ?",
        items: [
          { id: "chan", label: "Số lượng số chẵn:", answer: 11 },
          { id: "le", label: "Số lượng số lẻ:", answer: 11 }
        ],
        steps: ["Có 22 số tự nhiên liên tiếp từ 110 đến 131, gồm 11 số chẵn và 11 số lẻ."],
        answerText: "11 số chẵn và 11 số lẻ"
      },
      {
        id: "b3-t1-b4",
        section: "Tiết 1",
        number: "Bài 4",
        type: "multi_number",
        prompt: "Việt đếm các số cách đều 5 từ 0 đến 100. Hỏi Việt đếm được bao nhiêu số chẵn, bao nhiêu số lẻ?",
        items: [
          { id: "chan", label: "Số lượng số chẵn:", answer: 11 },
          { id: "le", label: "Số lượng số lẻ:", answer: 10 }
        ],
        steps: ["Dãy gồm 0, 5, 10, ..., 100 có 11 số chẵn (0, 10, ..., 100) và 10 số lẻ (5, 15, ..., 95)."],
        answerText: "11 số chẵn và 10 số lẻ"
      },
      {
        id: "b3-t2-b1",
        section: "Tiết 2",
        number: "Bài 1",
        type: "multi_number",
        prompt: "Số?",
        items: [
          { id: "a", label: "a) Bên dãy số chẵn: 120, 122, [ô tiếp theo]:", answer: 124 },
          { id: "b", label: "b) Bên dãy số lẻ: 121, 123, [ô tiếp theo]:", answer: 125 }
        ],
        steps: ["Mỗi số cách nhau 2 đơn vị."],
        answerText: "a) 124 · b) 125"
      },
      {
        id: "b3-t2-b2",
        section: "Tiết 2",
        number: "Bài 2",
        type: "choice",
        prompt: "Con ong bay theo đường ghi số chẵn (4 210) rồi đến số lẻ (1 965) thì đến bông hoa nào?",
        choices: [
          { key: "A", label: "Bông hoa A" },
          { key: "B", label: "Bông hoa B" },
          { key: "C", label: "Bông hoa C" },
          { key: "D", label: "Bông hoa D" }
        ],
        answerChoice: "C",
        steps: ["a) Bông hoa D (4 210 → 1 954); b) Bông hoa A (2 107 → 361); c) Bông hoa C (4 210 → 1 965); d) Bông hoa B (2 107 → 6 408)."],
        answerText: "a) D · b) A · c) C · d) B"
      },
      {
        id: "b3-t2-b3",
        section: "Tiết 2",
        number: "Bài 3",
        type: "multi_number",
        prompt: "Hai số chẵn liên tiếp hoặc hai số lẻ liên tiếp hơn kém nhau bao nhiêu đơn vị?",
        items: [
          { id: "hc", label: "Hai số chẵn liên tiếp hơn kém nhau:", answer: 2 },
          { id: "hl", label: "Hai số lẻ liên tiếp hơn kém nhau:", answer: 2 }
        ],
        steps: ["Hai số chẵn liên tiếp hoặc hai số lẻ liên tiếp hơn kém nhau 2 đơn vị."],
        answerText: "2 đơn vị · b) 112, 114, 116; 261, 263, 265"
      },
      {
        id: "b3-t2-b4",
        section: "Tiết 2",
        number: "Bài 4",
        type: "multi_number",
        prompt: "Từ ba thẻ số 9, 3, 0: đếm số lượng số lẻ có 3 chữ số và số chẵn có 3 chữ số lập được.",
        items: [
          { id: "le", label: "Số lượng số lẻ có ba chữ số (309; 903):", answer: 2 },
          { id: "chan", label: "Số lượng số chẵn có ba chữ số (390; 930):", answer: 2 }
        ],
        steps: ["Số lẻ: 309; 903. Số chẵn: 390; 930."],
        answerText: "Số lẻ: 309; 903 · Số chẵn: 390; 930"
      }
    ]
  },
  {
    id: "bai-04",
    title: "Bài 4. Biểu thức chứa chữ",
    pageInfo: "Trang 14–16",
    questions: [
      {
        id: "b4-t1-b1",
        section: "Tiết 1",
        number: "Bài 1",
        type: "multi_number",
        prompt: "Tính giá trị của biểu thức.",
        items: [
          { id: "a", label: "a) 20 × (a + 6) với a = 3:", answer: 180 },
          { id: "b", label: "b) 120 - 72 : b với b = 6:", answer: 108 }
        ],
        steps: ["a) 20 × (3 + 6) = 180.", "b) 120 - 72 : 6 = 108."],
        answerText: "a) 180 · b) 108"
      },
      {
        id: "b4-t1-b2",
        section: "Tiết 1",
        number: "Bài 2",
        type: "multi_number",
        prompt: "Chu vi P của hình vuông cạnh a: P = a × 4.",
        items: [
          { id: "a", label: "Với a = 6 m, chu vi P (m):", answer: 24 },
          { id: "b", label: "Với a = 7 dm, chu vi P (dm):", answer: 28 }
        ],
        steps: ["6 × 4 = 24 (m); 7 × 4 = 28 (dm)."],
        answerText: "24 m · 28 dm"
      },
      {
        id: "b4-t1-b3",
        section: "Tiết 1",
        number: "Bài 3",
        type: "choice",
        prompt: "Với giá trị nào của a thì biểu thức 35 + 5 × a có giá trị lớn nhất?",
        choices: [
          { key: "A", label: "a = 1 (giá trị 40)" },
          { key: "B", label: "a = 3 (giá trị 50)" },
          { key: "C", label: "a = 8 (giá trị 75)" },
          { key: "D", label: "a = 4 (giá trị 55)" }
        ],
        answerChoice: "C",
        steps: ["a = 8 cho giá trị lớn nhất là 75."],
        answerText: "a) a=1→40; a=3→50; a=8→75; a=4→55 · b) C"
      },
      {
        id: "b4-t2-b1",
        section: "Tiết 2",
        number: "Bài 1",
        type: "multi_number",
        prompt: "Chu vi P của hình chữ nhật: P = (a + b) × 2.",
        items: [
          { id: "r1", label: "Dài 16 m, rộng 9 m → Chu vi (m):", answer: 50 },
          { id: "r2", label: "Dài 42 m, rộng 29 m → Chu vi (m):", answer: 142 },
          { id: "r3", label: "Dài 75 m, rộng 50 m → Chu vi (m):", answer: 250 }
        ],
        steps: ["(16 + 9) × 2 = 50 (m); (42 + 29) × 2 = 142 (m); (75 + 50) × 2 = 250 (m)."],
        answerText: "50 m · 142 m · 250 m"
      },
      {
        id: "b4-t2-b2",
        section: "Tiết 2",
        number: "Bài 2",
        type: "multi_number",
        prompt: "Tính giá trị của biểu thức.",
        items: [
          { id: "a", label: "a) a + b : 2 với a = 34, b = 16:", answer: 42 },
          { id: "b", label: "b) (a + b) × 2 với a = 28, b = 42:", answer: 140 }
        ],
        steps: ["a) 34 + 16 : 2 = 42.", "b) (28 + 42) × 2 = 140."],
        answerText: "a) 42 · b) 140"
      },
      {
        id: "b4-t2-b3",
        section: "Tiết 2",
        number: "Bài 3",
        type: "multi_number",
        prompt: "S = m + n + p; CD gấp đôi AB, m = 5 km, n = 8 km. Độ dài quãng đường ABCD là:",
        items: [
          { id: "s", label: "Độ dài quãng đường ABCD (km):", answer: 23 }
        ],
        steps: ["CD = 5 × 2 = 10 (km); S = 5 + 8 + 10 = 23 (km)."],
        answerText: "23 km"
      },
      {
        id: "b4-t2-b4",
        section: "Tiết 2",
        number: "Bài 4",
        type: "choice",
        prompt: "Với giá trị nào của m thì biểu thức 12 : (3 - m) có giá trị bé nhất?",
        choices: [
          { key: "A", label: "m = 2" },
          { key: "B", label: "m = 1" },
          { key: "C", label: "m = 0" }
        ],
        answerChoice: "C",
        steps: ["m = 0 → 12 : 3 = 4 (bé nhất)."],
        answerText: "C (m = 0)"
      },
      {
        id: "b4-t3-b1",
        section: "Tiết 3",
        number: "Bài 1",
        type: "multi_number",
        prompt: "Chu vi hình tam giác P = a + b + c.",
        items: [
          { id: "a", label: "a) a = 62 cm, b = 75 cm, c = 81 cm → P (cm):", answer: 218 },
          { id: "b", label: "b) a = 50 dm, b = 61 dm, c = 72 dm → P (dm):", answer: 183 }
        ],
        steps: ["a) 62 + 75 + 81 = 218 (cm).", "b) 50 + 61 + 72 = 183 (dm)."],
        answerText: "a) 218 cm · b) 183 dm"
      },
      {
        id: "b4-t3-b2",
        section: "Tiết 3",
        number: "Bài 2",
        type: "multi_number",
        prompt: "Đ, S? — Đếm số phát biểu đúng trong a) (A)=(B); b) (A)=(C); c) (A)=(D); d) (B)=(C) (với m=10, n=6, p=2).",
        items: [
          { id: "dung", label: "Số phát biểu đúng (chỉ d) (B)=(C) đúng):", answer: 1 }
        ],
        steps: ["m × (n - p) = m × n - m × p nên d) đúng; các câu còn lại sai."],
        answerText: "a) S · b) S · c) S · d) Đ"
      },
      {
        id: "b4-t3-b3",
        section: "Tiết 3",
        number: "Bài 3",
        type: "multi_number",
        prompt: "Tính giá trị từng biểu thức.",
        items: [
          { id: "e1", label: "a + b (a = 8, b = 6):", answer: 14 },
          { id: "e2", label: "a × 4 (a = 7):", answer: 28 },
          { id: "e3", label: "(m - 3) × 9 (m = 8):", answer: 45 },
          { id: "e4", label: "a × 2 + b × 2 (a = 7, b = 3):", answer: 20 },
          { id: "e5", label: "a × a (a = 5):", answer: 25 },
          { id: "e6", label: "a + b + c (a = 15, b = 6, c = 7):", answer: 28 }
        ],
        steps: ["Thay số và tính giá trị từng biểu thức."],
        answerText: "14 ; 28 ; 45 ; 20 ; 25 ; 28"
      }
    ]
  },
  {
    id: "bai-05",
    title: "Bài 5. Giải bài toán có ba bước tính",
    pageInfo: "Trang 17–19",
    questions: [
      {
        id: "b5-t1-b1",
        section: "Tiết 1",
        number: "Bài 1",
        type: "multi_number",
        prompt: "Mai mua 9 bông hoa hồng (6 000 đồng/bông) và 2 bó hoa cúc (30 000 đồng/bó). Mai phải trả tất cả bao nhiêu tiền?",
        items: [
          { id: "tien", label: "Tổng số tiền Mai phải trả (đồng):", answer: 114000 }
        ],
        steps: ["6 000 × 9 = 54 000; 30 000 × 2 = 60 000; 54 000 + 60 000 = 114 000 (đồng)."],
        answerText: "114 000 đồng"
      },
      {
        id: "b5-t1-b2",
        section: "Tiết 1",
        number: "Bài 2",
        type: "multi_number",
        prompt: "48 bánh nướng xếp vào hộp 4 cái; 28 bánh dẻo xếp vào hộp 2 cái. Số hộp bánh dẻo nhiều hơn số hộp bánh nướng mấy hộp?",
        items: [
          { id: "chenh", label: "Số hộp nhiều hơn:", answer: 2 }
        ],
        steps: ["48 : 4 = 12 (hộp); 28 : 2 = 14 (hộp); 14 - 12 = 2 (hộp)."],
        answerText: "Số hộp bánh dẻo nhiều hơn 2 hộp"
      },
      {
        id: "b5-t1-b3",
        section: "Tiết 1",
        number: "Bài 3",
        type: "multi_number",
        prompt: "Tam giác ABC có AB = 15 cm, AC gấp đôi AB, AB ngắn hơn BC 10 cm. Chu vi tam giác ABC là:",
        items: [
          { id: "cv", label: "Chu vi hình tam giác ABC (cm):", answer: 70 }
        ],
        steps: ["AC = 30 cm; BC = 25 cm; Chu vi = 15 + 30 + 25 = 70 (cm)."],
        answerText: "70 cm"
      },
      {
        id: "b5-t2-b1",
        section: "Tiết 2",
        number: "Bài 1",
        type: "multi_number",
        prompt: "Đàn thứ nhất: 1 500 con; đàn thứ hai nhiều hơn 400 con; đàn thứ ba ít hơn đàn thứ hai 300 con. Cả ba đàn có bao nhiêu con?",
        items: [
          { id: "tong", label: "Tổng số vịt cả ba đàn (con):", answer: 5000 }
        ],
        steps: ["Đàn 2: 1 900 con; Đàn 3: 1 600 con; Tổng: 1 500 + 1 900 + 1 600 = 5 000 (con)."],
        answerText: "5 000 con"
      },
      {
        id: "b5-t2-b2",
        section: "Tiết 2",
        number: "Bài 2",
        type: "multi_number",
        prompt: "Cửa hàng có 350 m vải. Lần 1 bán 75 m, lần 2 bán gấp đôi lần 1, lần 3 bán phần còn lại. Lần 3 bán bao nhiêu mét?",
        items: [
          { id: "l3", label: "Số mét vải lần thứ ba bán được (m):", answer: 125 }
        ],
        steps: ["Lần 2: 150 m; Đã bán: 225 m; Lần 3: 350 - 225 = 125 (m)."],
        answerText: "125 m"
      },
      {
        id: "b5-t2-b3",
        section: "Tiết 2",
        number: "Bài 3",
        type: "multi_number",
        prompt: "Đặt đề toán theo tóm tắt sơ đồ (Ngỗng, Vịt nhiều hơn Ngỗng 18 con, Gà nhiều hơn Vịt 15 con; giả sử Ngỗng có 20 con) rồi giải.",
        items: [
          { id: "tong", label: "Tổng 3 loại nếu Ngỗng có 20 con (20 + 38 + 53):", answer: 111 }
        ],
        steps: ["Nêu đề toán phù hợp với sơ đồ đoạn thẳng và thực hiện 3 phép tính."],
        answerText: "Đặt đề toán và giải theo sơ đồ."
      },
      {
        id: "b5-t2-b4",
        section: "Tiết 2",
        number: "Bài 4",
        type: "multi_number",
        prompt: "Thứ Sáu bán 12 máy tính, thứ Bảy nhiều hơn 5 máy, Chủ nhật nhiều hơn thứ Bảy 10 máy. Chủ nhật bán bao nhiêu máy?",
        items: [
          { id: "cn", label: "Số máy tính bán được ngày Chủ nhật:", answer: 27 }
        ],
        steps: ["Thứ Bảy: 17 máy; Chủ nhật: 17 + 10 = 27 (máy)."],
        answerText: "27 máy tính"
      }
    ]
  },
  {
    id: "bai-06",
    title: "Bài 6. Luyện tập chung",
    pageInfo: "Trang 20–23",
    questions: [
      {
        id: "b6-t1-b1",
        section: "Tiết 1",
        number: "Bài 1",
        type: "multi_number",
        prompt: "Cho các số: 63 968, 57 379, 56 949, 65 607.",
        items: [
          { id: "min100", label: "c) Làm tròn số bé nhất (56 949) đến hàng trăm:", answer: 56900 },
          { id: "max1000", label: "d) Làm tròn số lớn nhất (65 607) đến hàng nghìn:", answer: 66000 }
        ],
        steps: ["Số chẵn: 63 968; Số lẻ: 57 379, 56 949, 65 607. Thứ tự lớn đến bé: 65 607; 63 968; 57 379; 56 949."],
        answerText: "c) 56 900 · d) 66 000"
      },
      {
        id: "b6-t1-b2",
        section: "Tiết 1",
        number: "Bài 2",
        type: "multi_number",
        prompt: "Đặt tính rồi tính.",
        items: [
          { id: "p1", label: "53 746 - 6 352 =", answer: 47394 },
          { id: "p2", label: "48 207 + 39 568 =", answer: 87775 },
          { id: "p3", label: "9 014 × 6 =", answer: 54084 },
          { id: "p4", label: "67 219 : 8 (phần nguyên thương):", answer: 8402 }
        ],
        steps: ["Thực hiện các phép tính cộng, trừ, nhân, chia."],
        answerText: "47 394 ; 87 775 ; 54 084 ; 8 402 (dư 3)"
      },
      {
        id: "b6-t1-b3a",
        section: "Tiết 1",
        number: "Bài 3a",
        type: "choice",
        prompt: "Biểu thức nào dưới đây có giá trị lớn nhất?",
        choices: [
          { key: "A", label: "30 000 + 20 000 × 2 (= 70 000)" },
          { key: "B", label: "8 000 × 6 + 40 000 (= 88 000)" },
          { key: "C", label: "60 000 + 3 000 × 7 (= 81 000)" }
        ],
        answerChoice: "B",
        steps: ["B có giá trị 88 000 lớn nhất."],
        answerText: "B"
      },
      {
        id: "b6-t1-b3b",
        section: "Tiết 1",
        number: "Bài 3b",
        type: "choice",
        prompt: "Biểu thức nào dưới đây có giá trị bé nhất?",
        choices: [
          { key: "A", label: "90 000 - 6 000 × 5 (= 60 000)" },
          { key: "B", label: "2 000 + 90 000 : 3 (= 32 000)" },
          { key: "C", label: "56 000 : 8 + 20 000 (= 27 000)" }
        ],
        answerChoice: "C",
        steps: ["C có giá trị 27 000 bé nhất."],
        answerText: "C"
      },
      {
        id: "b6-t1-b4",
        section: "Tiết 1",
        number: "Bài 4",
        type: "multi_number",
        prompt: "Có 25 827 khán giả, gồm 19 473 nam. Số khán giả nữ ít hơn số khán giả nam bao nhiêu người?",
        items: [
          { id: "it", label: "Số người ít hơn:", answer: 13119 }
        ],
        steps: ["Nữ: 25 827 - 19 473 = 6 354; Ít hơn: 19 473 - 6 354 = 13 119 (người)."],
        answerText: "13 119 người"
      },
      {
        id: "b6-t1-b5",
        section: "Tiết 1",
        number: "Bài 5",
        type: "multi_number",
        prompt: "Tính giá trị của biểu thức.",
        items: [
          { id: "a", label: "a) 32 750 - 27 750 : 5 =", answer: 27200 },
          { id: "b", label: "b) 3 653 + 5 103 × 9 =", answer: 49580 }
        ],
        steps: ["a) 32 750 - 5 550 = 27 200.", "b) 3 653 + 45 927 = 49 580."],
        answerText: "a) 27 200 · b) 49 580"
      },
      {
        id: "b6-t2-b1",
        section: "Tiết 2",
        number: "Bài 1",
        type: "multi_number",
        prompt: "Đặt tính rồi tính và thử lại.",
        items: [
          { id: "a", label: "a) 13 107 × 9 =", answer: 117963 },
          { id: "b", label: "b) 61 237 : 7 (phần nguyên thương):", answer: 8748 }
        ],
        steps: ["13 107 × 9 = 117 963; 61 237 : 7 = 8 748 (dư 1)."],
        answerText: "a) 117 963 · b) 8 748 (dư 1)"
      },
      {
        id: "b6-t2-b2",
        section: "Tiết 2",
        number: "Bài 2",
        type: "multi_number",
        prompt: "Tính giá trị của biểu thức.",
        items: [
          { id: "a", label: "a) a + b - 457 với a = 643, b = 96:", answer: 282 },
          { id: "b", label: "b) 1 304 × m : n với m = 7, n = 8:", answer: 1141 }
        ],
        steps: ["a) 643 + 96 - 457 = 282.", "b) 1 304 × 7 : 8 = 1 141."],
        answerText: "a) 282 · b) 1 141"
      },
      {
        id: "b6-t2-b3",
        section: "Tiết 2",
        number: "Bài 3",
        type: "multi_number",
        prompt: "Việt mua 8 vở (6 500 đồng/quyển) và 1 truyện (18 000 đồng), đưa tờ 100 000 đồng. Trả lại Việt bao nhiêu tiền?",
        items: [
          { id: "thua", label: "Tiền trả lại Việt (đồng):", answer: 30000 }
        ],
        steps: ["Tiền mua: 52 000 + 18 000 = 70 000; Trả lại: 100 000 - 70 000 = 30 000 (đồng)."],
        answerText: "30 000 đồng"
      },
      {
        id: "b6-t2-b4",
        section: "Tiết 2",
        number: "Bài 4",
        type: "multi_number",
        prompt: "Tính giá trị của biểu thức.",
        items: [
          { id: "a", label: "a) (13 528 - 7 425) × 5 =", answer: 30515 },
          { id: "b", label: "b) 18 463 + 7 520 + 4 380 =", answer: 30363 }
        ],
        steps: ["a) 6 103 × 5 = 30 515.", "b) 18 463 + 11 900 = 30 363."],
        answerText: "a) 30 515 · b) 30 363"
      },
      {
        id: "b6-t2-b5",
        section: "Tiết 2",
        number: "Bài 5",
        type: "multi_number",
        prompt: "Tuổi chị Lan là số lẻ bé nhất có hai chữ số khác nhau. Tuổi chị Lan năm nay là:",
        items: [
          { id: "tuoi", label: "Tuổi của chị Lan:", answer: 13 }
        ],
        steps: ["Số lẻ bé nhất có hai chữ số khác nhau là 13."],
        answerText: "13 tuổi"
      }
    ]
  },
  {
    id: "bai-07",
    title: "Bài 7. Đo góc, đơn vị đo góc",
    pageInfo: "Trang 24–26",
    questions: [
      {
        id: "b7-t1-b1",
        section: "Tiết 1",
        number: "Bài 1",
        type: "multi_number",
        prompt: "Quan sát thước đo góc rồi viết số đo của mỗi góc (nhập số độ).",
        items: [
          { id: "ab", label: "Góc đỉnh O; cạnh OA, OB:", answer: 70 },
          { id: "cd", label: "Góc đỉnh O; cạnh OC, OD:", answer: 90 },
          { id: "eg", label: "Góc đỉnh O; cạnh OE, OG:", answer: 120 },
          { id: "mn", label: "Góc đỉnh O; cạnh OM, ON:", answer: 180 }
        ],
        steps: ["Đọc số đo các góc trên thước đo góc."],
        answerText: "70° ; 90° ; 120° ; 180°"
      },
      {
        id: "b7-t1-b2",
        section: "Tiết 1",
        number: "Bài 2",
        type: "multi_number",
        prompt: "Quan sát tranh rồi viết số đo các góc (nhập số độ).",
        items: [
          { id: "n", label: "Góc đỉnh N; cạnh NM, NH:", answer: 45 },
          { id: "h", label: "Góc đỉnh H; cạnh HM, HN:", answer: 90 },
          { id: "c", label: "Góc đỉnh C; cạnh CA, CB:", answer: 36 },
          { id: "d", label: "Góc đỉnh D; cạnh DA, DB:", answer: 52 }
        ],
        steps: ["Đọc số đo ghi trên hình vẽ; góc bé nhất ở câu a là góc đỉnh C (36°)."],
        answerText: "45° ; 90° ; 36° ; 52° · b) Góc đỉnh C"
      },
      {
        id: "b7-t2-b1",
        section: "Tiết 2",
        number: "Bài 1",
        type: "multi_number",
        prompt: "Viết số đo góc vào ô trống (nhập số độ).",
        items: [
          { id: "a", label: "Góc đỉnh A; cạnh AB, AD:", answer: 120 },
          { id: "b", label: "Góc đỉnh B; cạnh BA, BC:", answer: 90 },
          { id: "c", label: "Góc đỉnh C; cạnh CB, CD:", answer: 60 },
          { id: "d", label: "Góc đỉnh D; cạnh DA, DC:", answer: 90 }
        ],
        steps: ["Đọc số đo các góc theo hình vẽ."],
        answerText: "120° ; 90° ; 60° ; 90°"
      },
      {
        id: "b7-t2-b2",
        section: "Tiết 2",
        number: "Bài 2",
        type: "multi_number",
        prompt: "Dùng thước đo góc đo các góc của tam giác ABC (nhập số đo độ các góc theo hình).",
        items: [
          { id: "a", label: "Góc đỉnh A; cạnh AB, AC:", answer: 90 },
          { id: "b", label: "Góc đỉnh B; cạnh BA, BC:", answer: 60 },
          { id: "c", label: "Góc đỉnh C; cạnh CA, CB:", answer: 30 }
        ],
        steps: ["Dùng thước đo góc đo chính xác từng góc trên hình tam giác ABC."],
        answerText: "Đo bằng thước đo góc trên hình tam giác ABC."
      },
      {
        id: "b7-t2-b3",
        section: "Tiết 2",
        number: "Bài 3",
        type: "multi_number",
        prompt: "Đo góc tạo bởi hai kim đồng hồ A (3 giờ), B (2 giờ), C (4 giờ), D (6 giờ) (nhập số độ).",
        items: [
          { id: "da", label: "Đồng hồ A (3 giờ):", answer: 90 },
          { id: "db", label: "Đồng hồ B (2 giờ):", answer: 60 },
          { id: "dc", label: "Đồng hồ C (4 giờ):", answer: 120 },
          { id: "dd", label: "Đồng hồ D (6 giờ):", answer: 180 }
        ],
        steps: ["a) 90°; 60°; 120°; 180°. b) Đồng hồ D có góc lớn nhất (180°)."],
        answerText: "a) 90°; 60°; 120°; 180° · b) D"
      }
    ]
  },
  {
    id: "bai-08",
    title: "Bài 8. Góc nhọn, góc tù, góc bẹt",
    pageInfo: "Trang 27–32",
    questions: [
      {
        id: "b8-t1-b1",
        section: "Tiết 1",
        number: "Bài 1",
        type: "multi_number",
        prompt: "Phân loại các góc ở Bài 1 Tiết 1 (Góc đỉnh N (BNT), Góc đỉnh A (LAG), Góc đỉnh T (BTQ), Góc đỉnh L (SCL), Góc đỉnh N (THN)) — đếm số góc nhọn và góc tù.",
        items: [
          { id: "nhon", label: "Số góc nhọn (góc đỉnh A, L, N):", answer: 3 },
          { id: "tu", label: "Số góc tù (mẫu đỉnh B và góc đỉnh T):", answer: 2 }
        ],
        steps: ["Góc tù lớn hơn góc vuông (90°) và bé hơn góc bẹt (180°); góc nhọn bé hơn góc vuông."],
        answerText: "Góc tù: đỉnh B (mẫu), đỉnh T · Góc nhọn: đỉnh A, đỉnh L, đỉnh N"
      },
      {
        id: "b8-t1-b2",
        section: "Tiết 1",
        number: "Bài 2",
        type: "choice",
        prompt: "Nam vẽ hai mũi tàu: tàu bên trái có mũi là góc tù (ghi chữ A), tàu bên phải có mũi là góc nhọn (ghi chữ B). Nhận xét nào đúng?",
        choices: [
          { key: "A", label: "Mũi tàu bên trái là góc tù (A), mũi tàu bên phải là góc nhọn (B)." },
          { key: "B", label: "Mũi tàu bên trái là góc nhọn (B), mũi tàu bên phải là góc tù (A)." }
        ],
        answerChoice: "A",
        steps: ["Mũi tàu bên trái mở rộng hơn góc vuông → góc tù (A); bên phải nhọn → góc nhọn (B)."],
        answerText: "Tàu trái: A (góc tù) · Tàu phải: B (góc nhọn)"
      },
      {
        id: "b8-t1-b3",
        section: "Tiết 1",
        number: "Bài 3",
        type: "choice",
        prompt: "Bánh hình tròn cắt thành 3 miếng. Linh không lấy miếng lớn nhất; góc ở đỉnh H không phải góc nhọn. Miếng bánh Linh lấy là:",
        choices: [
          { key: "A", label: "Miếng có góc đỉnh H là góc tù (nhỏ hơn miếng lớn nhất)." },
          { key: "B", label: "Miếng lớn nhất." },
          { key: "C", label: "Miếng có góc đỉnh H là góc nhọn." }
        ],
        answerChoice: "A",
        steps: ["Tô màu miếng bánh có góc ở đỉnh H là góc tù (không phải miếng lớn nhất và không phải góc nhọn)."],
        answerText: "Tô màu miếng bánh có góc đỉnh H là góc tù."
      },
      {
        id: "b8-t1-b4",
        section: "Tiết 1",
        number: "Bài 4",
        type: "choice",
        prompt: "Hình tứ giác THAN có 2 góc nhọn và 2 góc tù; hình tứ giác SGLD có 2 góc vuông. Khẳng định nào đúng?",
        choices: [
          { key: "A", label: "THAN có 2 góc nhọn, 2 góc tù; SGLD có 2 góc vuông." },
          { key: "B", label: "THAN có 2 góc vuông; SGLD có 2 góc nhọn, 2 góc tù." }
        ],
        answerChoice: "A",
        steps: ["Quan sát các góc của tứ giác THAN và tứ giác SGLD."],
        answerText: "THAN · SGLD"
      },
      {
        id: "b8-t1-b5",
        section: "Tiết 1",
        number: "Bài 5",
        type: "choice",
        prompt: "Vẽ thêm đoạn thẳng XZ tạo góc nhọn với XY; OA tạo góc tù với OB; IH tạo góc bẹt với IK (làm trên vở/hình).",
        choices: [
          { key: "A", label: "a) XZ tạo góc nhọn với XY; b) OA tạo góc tù với OB; c) IH là tia đối IK tạo góc bẹt." },
          { key: "B", label: "c) IH trùng IK tạo góc bẹt." }
        ],
        answerChoice: "A",
        steps: ["Góc bẹt có hai cạnh là hai tia đối nhau tạo thành đường thẳng (IH thẳng hàng với IK)."],
        answerText: "Vẽ trên vở theo từng yêu cầu a), b), c)."
      },
      {
        id: "b8-t2-b1",
        section: "Tiết 2",
        number: "Bài 1",
        type: "multi_number",
        prompt: "Đếm các loại góc trên hình vẽ Tiết 2 Bài 1.",
        items: [
          { id: "nhon", label: "Số góc nhọn:", answer: 2 },
          { id: "vuong", label: "Số góc vuông:", answer: 1 },
          { id: "tu", label: "Số góc tù:", answer: 1 },
          { id: "bet", label: "Số góc bẹt:", answer: 1 }
        ],
        steps: ["Phân loại từng góc theo góc nhọn, góc vuông, góc tù, góc bẹt."],
        answerText: "Phân loại các góc trên hình vẽ."
      },
      {
        id: "b8-t2-b2",
        section: "Tiết 2",
        number: "Bài 2",
        type: "multi_number",
        prompt: "Đếm số góc vuông, góc nhọn, góc tù ở hình bên (đỉnh G: A, E, M, N).",
        items: [
          { id: "vuong", label: "a) Số góc vuông (góc đỉnh G; cạnh GA, GE):", answer: 1 },
          { id: "nhon", label: "a) Số góc nhọn:", answer: 2 },
          { id: "tu", label: "a) Số góc tù:", answer: 2 }
        ],
        steps: ["Đếm số góc mỗi loại và ghi số gạch tương ứng ở bảng câu b)."],
        answerText: "a) 1 góc vuông, 2 góc nhọn, 2 góc tù · b) Điền gạch tương ứng."
      },
      {
        id: "b8-t2-b3",
        section: "Tiết 2",
        number: "Bài 3",
        type: "multi_number",
        prompt: "Giờ tạo góc nhọn, góc tù, góc bẹt trên các mặt đồng hồ (1 giờ, 6 giờ, 4 giờ, 7 giờ).",
        items: [
          { id: "nhon1", label: "Kim giờ và kim phút tạo góc nhọn lúc (giờ):", answer: 1 },
          { id: "tu", label: "Kim giờ và kim phút tạo góc tù lúc (giờ):", answer: 4 },
          { id: "bet", label: "Kim giờ và kim phút tạo góc bẹt lúc (giờ):", answer: 6 }
        ],
        steps: ["1 giờ (hoặc 7 giờ) → góc nhọn; 4 giờ → góc tù; 6 giờ → góc bẹt."],
        answerText: "Góc nhọn: 1 giờ (hoặc 7 giờ) · Góc tù: 4 giờ · Góc bẹt: 6 giờ"
      },
      {
        id: "b8-t2-b4",
        section: "Tiết 2",
        number: "Bài 4",
        type: "choice",
        prompt: "Miệng hộp đựng dế than, dế lửa, dế ũi tiêu có dạng tứ giác. Miệng hộp dế ũi tiêu có cả góc vuông, góc tù và góc nhọn là hình nào?",
        choices: [
          { key: "A", label: "Hình tứ giác có đủ góc vuông, góc tù và góc nhọn." },
          { key: "B", label: "Hình tứ giác chỉ toàn góc vuông." }
        ],
        answerChoice: "A",
        steps: ["a) Đếm số góc nhọn của từng tứ giác. b) Khoanh hình tứ giác có cả góc vuông, góc tù và góc nhọn."],
        answerText: "a) Tứ giác nhiều góc nhọn nhất · b) Khoanh hình miệng hộp dế ũi tiêu."
      },
      {
        id: "b8-t2-b5",
        section: "Tiết 2",
        number: "Bài 5",
        type: "choice",
        prompt: "Anh cả đi đến vương quốc Rồng. Em út đi theo con đường không tạo với con đường của anh cả góc bẹt hay góc nhọn. Em út đi đến vương quốc nào?",
        choices: [
          { key: "A", label: "Suối Éch (tạo góc vuông với Rồng)" },
          { key: "B", label: "Bếp Sắt (tạo góc bẹt với Rồng)" },
          { key: "C", label: "Hoa Đỏ (tạo góc nhọn với Rồng)" }
        ],
        answerChoice: "A",
        steps: ["Đường đi đến Suối Éch tạo với đường đến Rồng một góc vuông."],
        answerText: "A (Suối Éch)"
      },
      {
        id: "b8-t3-b1",
        section: "Tiết 3",
        number: "Bài 1",
        type: "multi_number",
        prompt: "Tìm góc tù, góc nhọn và góc bẹt trong hình bên (nhập số lượng mỗi loại: 1 góc tù, 1 góc nhọn, 1 góc bẹt).",
        items: [
          { id: "tu", label: "Số góc tù tìm được:", answer: 1 },
          { id: "nhon", label: "Số góc nhọn tìm được:", answer: 1 },
          { id: "bet", label: "Số góc bẹt tìm được:", answer: 1 }
        ],
        steps: ["Nêu tên đỉnh và hai cạnh của 1 góc tù, 1 góc nhọn và 1 góc bẹt trên hình."],
        answerText: "Nêu đúng 1 góc tù, 1 góc nhọn, 1 góc bẹt."
      },
      {
        id: "b8-t3-b2",
        section: "Tiết 3",
        number: "Bài 2",
        type: "multi_number",
        prompt: "Đếm số góc nhọn, góc vuông, góc tù trên hình ghép khối ở Bài 2 Tiết 3.",
        items: [
          { id: "nhon", label: "Số góc nhọn:", answer: 4 },
          { id: "vuong", label: "Số góc vuông:", answer: 4 },
          { id: "tu", label: "Số góc tù:", answer: 4 }
        ],
        steps: ["Quan sát kỹ các góc tạo bởi các cạnh trên hình."],
        answerText: "Đếm và ghi số thích hợp vào chỗ chấm."
      },
      {
        id: "b8-t3-b3",
        section: "Tiết 3",
        number: "Bài 3",
        type: "choice",
        prompt: "a) Vẽ OP tạo với OA góc tù và với OB góc nhọn; b) Vẽ OQ tạo với cả OA và OB góc nhọn.",
        choices: [
          { key: "A", label: "OP nằm giữa OA và OB (gần OB); OQ nằm ngoài góc AOB phía dưới OA." },
          { key: "B", label: "OP trùng OA; OQ trùng OB." }
        ],
        answerChoice: "A",
        steps: ["Vẽ tia OP sao cho góc AOP là góc tù và góc BOP là góc nhọn; vẽ OQ sao cho góc AOQ và BOQ đều là góc nhọn."],
        answerText: "Vẽ thêm đoạn thẳng OP và OQ theo yêu cầu."
      },
      {
        id: "b8-t3-b4",
        section: "Tiết 3",
        number: "Bài 4",
        type: "multi_number",
        prompt: "Gấp tờ giấy hình vuông qua 5 bước. Sau bước 5, hình thu được có mấy góc vuông và mấy góc tù ở các đỉnh?",
        items: [
          { id: "vuong", label: "Số góc vuông:", answer: 1 },
          { id: "tu", label: "Số góc tù:", answer: 3 }
        ],
        steps: ["Quan sát hình sau bước 5 để đếm số góc vuông và góc tù ở các đỉnh."],
        answerText: "1 góc vuông và 3 góc tù"
      },
      {
        id: "b8-t3-b5",
        section: "Tiết 3",
        number: "Bài 5",
        type: "choice",
        prompt: "Hai bạn đứng dựa lưng vào nhau rồi mỗi bạn đi thẳng về phía trước. Góc tạo bởi hai đoạn thẳng đó là góc gì?",
        choices: [
          { key: "A", label: "Góc nhọn" },
          { key: "B", label: "Góc vuông" },
          { key: "C", label: "Góc tù" },
          { key: "D", label: "Góc bẹt" }
        ],
        answerChoice: "D",
        steps: ["Hai tia đối nhau tạo thành góc bẹt (180°)."],
        answerText: "D (Góc bẹt)"
      }
    ]
  }
]);
