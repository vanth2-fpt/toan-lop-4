addLessonBatch("ky1", [
  {
    id: "bai-01",
    title: "Bài 1. Ôn tập các số đến 100 000",
    pageInfo: "Trang 5–7",
    questions: [
      {
        id: "t1-b1",
        section: "Tiết 1",
        number: "Bài 1",
        type: "table_grid",
        prompt: "Hoàn thành bảng sau (theo mẫu).",
        headers: ["Viết số", "Hàng chục nghìn", "Hàng nghìn", "Hàng trăm", "Hàng chục", "Hàng đơn vị", "Đọc số"],
        rows: [
          { cells: [{ fixed: "41 706" }, { fixed: "4" }, { fixed: "1" }, { fixed: "7" }, { fixed: "0" }, { fixed: "6" }, { fixed: "bốn mươi mốt nghìn bảy trăm linh sáu", left: true }] },
          { cells: [{ key: "r1c0", answer: "53014", matchType: "number" }, { fixed: "5" }, { fixed: "3" }, { key: "r1c3", answer: "0", matchType: "number" }, { fixed: "1" }, { fixed: "4" }, { fixed: "năm mươi ba nghìn không trăm mười bốn", left: true }] },
          { cells: [{ key: "r2c0", answer: "96375", matchType: "number" }, { key: "r2c1", answer: "9", matchType: "number" }, { key: "r2c2", answer: "6" }, { fixed: "3" }, { key: "r2c4", answer: "7", matchType: "number" }, { fixed: "5" }, { fixed: "chín mươi sáu nghìn ba trăm bảy mươi lăm", left: true }] },
          { cells: [{ key: "r3c0", answer: "9309", matchType: "number" }, { key: "r3c1", answer: "0", matchType: "number" }, { fixed: "9" }, { key: "r3c3", answer: "3", matchType: "number" }, { key: "r3c4", answer: "0", matchType: "number" }, { key: "r3c5", answer: "9", matchType: "number" }, { fixed: "chín nghìn ba trăm linh chín", left: true }] }
        ],
        steps: ["Ghép các chữ số theo từng hàng để viết số tương ứng."],
        answerText: "53 014 (trăm: 0) · 96 375 (chục nghìn: 9, nghìn: 6, chục: 7) · 9 309 (chục nghìn: 0, trăm: 3, chục: 0, đơn vị: 9)"
      },
      {
        id: "t1-b2",
        section: "Tiết 1",
        number: "Bài 2",
        type: "multi_number",
        prompt: "Viết số ứng với mỗi cách phân tích (theo mẫu).",
        items: [
          { id: "m1", label: "2 chục nghìn, 5 nghìn, 3 trăm, 7 chục và 1 đơn vị:", answer: 25371 },
          { id: "m2", label: "6 chục nghìn, 3 nghìn, 1 trăm, 3 chục:", answer: 63130 },
          { id: "m3", label: "8 chục nghìn, 8 nghìn, 4 trăm và 8 chục:", answer: 88480 },
          { id: "m4", label: "9 chục nghìn, 5 nghìn và 6 đơn vị:", answer: 95006 }
        ],
        steps: ["Xác định chữ số ở từng hàng từ hàng chục nghìn đến hàng đơn vị."],
        answerText: "25 371 ; 63 130 ; 88 480 ; 95 006"
      },
      {
        id: "t1-b3",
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
        steps: ["Tách số theo giá trị các chữ số ở từng hàng."],
        answerText: "a) 1 ; b) 200 ; c) 40 ; d) 600"
      },
      {
        id: "t1-b4",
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
        steps: ["a) Dãy số tăng đều 1 đơn vị.", "b) Dãy số tăng đều 100 đơn vị."],
        answerText: "a) 23 158 ; 23 160 ; 23 162 · b) 80 200"
      },
      {
        id: "t1-b5",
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
        id: "t2-b1",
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
        steps: ["So sánh từng cặp số hoặc tính tổng vế phải rồi so sánh."],
        answerText: "a) >, <, > · b) =, =, ="
      },
      {
        id: "t2-b2a",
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
        steps: ["39 999 có chữ số hàng chục nghìn là 3, nhỏ nhất trong các số."],
        answerText: "C (39 999)"
      },
      {
        id: "t2-b2b",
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
        steps: ["Số 85 468 có chữ số 5 ở hàng nghìn."],
        answerText: "B (85 468)"
      }
    ]
  }
]);
