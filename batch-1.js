window.VBT_BATCH_1 = {
  batchId: "batch-1",
  book: "Vở bài tập Toán 4 (Tập 1) – Kết nối tri thức với cuộc sống",
  lessons: [
    // =========================================================================
    // BÀI 1. ÔN TẬP CÁC SỐ ĐẾN 100 000 (Trang 5–7)
    // =========================================================================
    {
      code: "Bài 1",
      title: "Ôn tập các số đến 100 000",
      tiets: [
        {
          name: "Tiết 1",
          exercises: [
            {
              id: "b1-t1-ex1",
              title: "Bài 1. Hoàn thành bảng sau (theo mẫu).",
              prompt: "Điền số vào các hàng và cách đọc số còn thiếu trong bảng (mẫu: 41 706 – chục nghìn: 4, nghìn: 1, trăm: 7, chục: 0, đơn vị: 6 – bốn mươi mốt nghìn bảy trăm linh sáu).",
              bookRef: "Trang 5, Bài 1",
              items: [
                {
                  id: "b1-t1-ex1-s1",
                  type: "sequence",
                  label: "Số 53 014 (hàng chục nghìn, nghìn, trăm, chục, đơn vị):",
                  count: 5,
                  answers: ["5", "3", "0", "1", "4"]
                },
                {
                  id: "b1-t1-ex1-s2",
                  type: "sequence",
                  label: "Số 96 375 (hàng chục nghìn, nghìn, trăm, chục, đơn vị):",
                  count: 5,
                  answers: ["9", "6", "3", "7", "5"]
                },
                {
                  id: "b1-t1-ex1-s3",
                  type: "sequence",
                  label: "Số 9 309 (hàng chục nghìn, nghìn, trăm, chục, đơn vị):",
                  count: 5,
                  answers: [["0", ""], "9", "3", "0", "9"]
                },
                {
                  id: "b1-t1-ex1-read3",
                  type: "text",
                  label: "Đọc số 9 309:",
                  answer: ["chín nghìn ba trăm linh chín", "chín nghìn ba trăm lẻ chín"]
                }
              ]
            },
            {
              id: "b1-t1-ex2",
              title: "Bài 2. Nối (theo mẫu).",
              prompt: "Ghi số tương ứng với mỗi cách đọc / cấu tạo số.",
              bookRef: "Trang 5, Bài 2",
              items: [
                { id: "b1-t1-ex2-1", type: "text", label: "2 chục nghìn, 5 nghìn, 3 trăm, 7 chục và 1 đơn vị:", answer: "25371" },
                { id: "b1-t1-ex2-2", type: "text", label: "6 chục nghìn, 3 nghìn, 1 trăm, 3 chục:", answer: "63130" },
                { id: "b1-t1-ex2-3", type: "text", label: "8 chục nghìn, 8 nghìn, 4 trăm và 8 chục:", answer: "88480" },
                { id: "b1-t1-ex2-4", type: "text", label: "9 chục nghìn, 5 nghìn và 6 đơn vị:", answer: "95006" }
              ]
            },
            {
              id: "b1-t1-ex3",
              title: "Bài 3. Viết số thích hợp vào chỗ chấm.",
              prompt: "Điền số còn thiếu vào chỗ chấm.",
              bookRef: "Trang 6, Bài 3",
              items: [
                { id: "b1-t1-ex3-a", type: "text", label: "a) 8 741 = 8 000 + 700 + 40 + ...", answer: "1" },
                { id: "b1-t1-ex3-b", type: "text", label: "b) 54 283 = 50 000 + 4 000 + ... + 80 + 3", answer: "200" },
                { id: "b1-t1-ex3-c", type: "text", label: "c) 69 240 = 60 000 + 9 000 + 200 + ...", answer: "40" },
                { id: "b1-t1-ex3-d", type: "text", label: "d) 95 602 = 90 000 + 5 000 + ... + 2", answer: "600" }
              ]
            },
            {
              id: "b1-t1-ex4",
              title: "Bài 4. Số ?",
              prompt: "Điền từng số còn thiếu vào ô tương ứng của mỗi dãy số.",
              bookRef: "Trang 6, Bài 4",
              items: [
                {
                  id: "b1-t1-ex4-a",
                  type: "sequence",
                  label: "a) 23 156; 23 157; [Ô 1]; 23 159; [Ô 2]; 23 161; [Ô 3]; 23 163:",
                  count: 3,
                  answers: ["23158", "23160", "23162"]
                },
                {
                  id: "b1-t1-ex4-b",
                  type: "sequence",
                  label: "b) 80 100; [Ô 1]; 80 300; 80 400; 80 500; [Ô 2]:",
                  count: 2,
                  answers: ["80200", "80600"]
                }
              ]
            },
            {
              id: "b1-t1-ex5",
              title: "Bài 5. Số ?",
              prompt: "Tìm số liền trước hoặc số liền sau theo bảng.",
              bookRef: "Trang 6, Bài 5",
              items: [
                { id: "b1-t1-ex5-1", type: "text", label: "Số liền sau của 40 318:", answer: "40319" },
                { id: "b1-t1-ex5-2", type: "text", label: "Số liền trước của 21 421:", answer: "21420" },
                { id: "b1-t1-ex5-3", type: "text", label: "Số liền trước của 59 001:", answer: "59000" },
                { id: "b1-t1-ex5-4", type: "text", label: "Số liền sau của 87 500:", answer: "87501" }
              ]
            }
          ]
        },
        {
          name: "Tiết 2",
          exercises: [
            {
              id: "b1-t2-ex1",
              title: "Bài 1. >, <, = ?",
              prompt: "Điền dấu >, < hoặc = thích hợp.",
              bookRef: "Trang 6, Tiết 2, Bài 1",
              items: [
                { id: "b1-t2-ex1-a1", type: "text", label: "10 000 ... 9 999:", answer: ">" },
                { id: "b1-t2-ex1-a2", type: "text", label: "83 689 ... 83 700:", answer: "<" },
                { id: "b1-t2-ex1-a3", type: "text", label: "42 000 ... 41 999:", answer: ">" },
                { id: "b1-t2-ex1-b1", type: "text", label: "7 452 ... 7 000 + 500 + 40 + 2:", answer: "<" },
                { id: "b1-t2-ex1-b2", type: "text", label: "68 704 ... 60 000 + 8 000 + 700 + 4:", answer: "=" },
                { id: "b1-t2-ex1-b3", type: "text", label: "90 990 ... 90 000 + 900 + 90:", answer: "=" }
              ]
            },
            {
              id: "b1-t2-ex2",
              title: "Bài 2. Khoanh vào chữ đặt trước câu trả lời đúng.",
              prompt: "Chọn đáp án đúng cho từng câu a, b, c.",
              bookRef: "Trang 6–7, Tiết 2, Bài 2",
              items: [
                {
                  id: "b1-t2-ex2-a",
                  type: "choice",
                  label: "a) Trong 41 678, 40 768, 39 999, 50 000. Số bé nhất là:",
                  options: ["A", "B", "C", "D"],
                  answer: "C"
                },
                {
                  id: "b1-t2-ex2-b",
                  type: "choice",
                  label: "b) Số có chữ số hàng nghìn là 5:",
                  options: ["A", "B", "C", "D"],
                  answer: "B"
                },
                {
                  id: "b1-t2-ex2-c",
                  type: "choice",
                  label: "c) Số dân 16 469 người làm tròn đến hàng trăm:",
                  options: ["A", "B", "C", "D"],
                  answer: "D"
                }
              ]
            },
            {
              id: "b1-t2-ex3",
              title: "Bài 3. Số ?",
              prompt: "Điền số thích hợp vào chỗ chấm.",
              bookRef: "Trang 7, Tiết 2, Bài 3",
              items: [
                { id: "b1-t2-ex3-1", type: "text", label: "8 397 = 8 000 + 300 + 90 + ...:", answer: "7" },
                { id: "b1-t2-ex3-2", type: "text", label: "70 691 = 70 000 + 600 + ...:", answer: "91" },
                { id: "b1-t2-ex3-3", type: "text", label: "90 486 = 90 000 + ... + 80 + 6:", answer: "400" },
                { id: "b1-t2-ex3-4", type: "text", label: "45 203 = ... + 5 000 + 200 + 3:", answer: "40000" }
              ]
            },
            {
              id: "b1-t2-ex4",
              title: "Bài 4. Viết tiếp vào chỗ chấm cho thích hợp.",
              prompt: "Thứ Năm: 29 650 liều; Thứ Bảy: 31 875 liều; Thứ Sáu: 26 986 liều; Chủ nhật: 32 008 liều.",
              bookRef: "Trang 7, Tiết 2, Bài 4",
              items: [
                { id: "b1-t2-ex4-a1", type: "text", label: "a) Tiêm nhiều nhất vào ngày:", answer: "Chủ nhật" },
                { id: "b1-t2-ex4-a2", type: "text", label: "a) Tiêm ít nhất vào ngày:", answer: "Thứ Sáu" },
                {
                  id: "b1-t2-ex4-b",
                  type: "sequence",
                  label: "b) Thứ tự từ nhiều nhất đến ít nhất (4 ngày):",
                  count: 4,
                  answers: ["Chủ nhật", "Thứ Bảy", "Thứ Năm", "Thứ Sáu"]
                }
              ]
            },
            {
              id: "b1-t2-ex5",
              title: "Bài 5. Viết số thích hợp vào chỗ chấm (que diêm).",
              prompt: "Lấy các que tính xếp thành số 39 458 như hình dưới đây.",
              bookRef: "Trang 7, Tiết 2, Bài 5",
              visual: { kind: "matchsticks", digits: "39458" },
              items: [
                {
                  id: "b1-t2-ex5-1",
                  type: "text",
                  label: "Chuyển chỗ một que tính xếp được số lớn nhất có thể:",
                  answer: ["99459", "99458", "39459", "39469"]
                },
                {
                  id: "b1-t2-ex5-2",
                  type: "text",
                  label: "Chuyển chỗ hai que tính xếp được số bé nhất có thể:",
                  answer: ["18458", "19450", "18450", "11458"]
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BÀI 2. ÔN TẬP CÁC PHÉP TÍNH TRONG PHẠM VI 100 000 (Trang 8–11)
    // =========================================================================
    {
      code: "Bài 2",
      title: "Ôn tập các phép tính trong phạm vi 100 000",
      tiets: [
        {
          name: "Tiết 1",
          exercises: [
            {
              id: "b2-t1-ex1",
              title: "Bài 1. Tính nhẩm.",
              prompt: "Tính nhẩm kết quả từng phép tính.",
              bookRef: "Trang 8, Bài 1",
              items: [
                { id: "b2-t1-ex1-a1", type: "text", label: "a) 6 000 + 5 000 =", answer: "11000" },
                { id: "b2-t1-ex1-a2", type: "text", label: "14 000 - 8 000 =", answer: "6000" },
                { id: "b2-t1-ex1-a3", type: "text", label: "48 000 + 50 000 =", answer: "98000" },
                { id: "b2-t1-ex1-b1", type: "text", label: "b) 27 000 + 3 000 + 7 000 =", answer: "37000" },
                { id: "b2-t1-ex1-b2", type: "text", label: "52 000 - 2 000 - 30 000 =", answer: "20000" },
                { id: "b2-t1-ex1-b3", type: "text", label: "63 000 + 6 000 - 39 000 =", answer: "30000" }
              ]
            },
            {
              id: "b2-t1-ex2",
              title: "Bài 2. Đặt tính rồi tính.",
              prompt: "Tính kết quả các phép cộng, trừ.",
              bookRef: "Trang 8, Bài 2",
              items: [
                { id: "b2-t1-ex2-1", type: "text", label: "7 538 + 8 291 =", answer: "15829" },
                { id: "b2-t1-ex2-2", type: "text", label: "47 356 + 34 472 =", answer: "81828" },
                { id: "b2-t1-ex2-3", type: "text", label: "42 152 - 926 =", answer: "41226" },
                { id: "b2-t1-ex2-4", type: "text", label: "83 690 - 35 402 =", answer: "48288" }
              ]
            },
            {
              id: "b2-t1-ex3",
              title: "Bài 3. Tính giá trị của biểu thức.",
              prompt: "Tính giá trị từng biểu thức.",
              bookRef: "Trang 8, Bài 3",
              items: [
                { id: "b2-t1-ex3-a", type: "text", label: "a) 53 820 - (38 517 - 6 517) =", answer: "21820" },
                { id: "b2-t1-ex3-b", type: "text", label: "b) 20 400 + 7 250 + 3 250 =", answer: "30900" }
              ]
            },
            {
              id: "b2-t1-ex4",
              title: "Bài 4.",
              prompt: "Giá một đôi dép là 56 000 đồng, giá một hộp bút ít hơn giá một đôi dép là 43 500 đồng. Mẹ mua cho Lan một đôi dép và một hộp bút. Hỏi mẹ phải trả cho người bán hàng bao nhiêu tiền?",
              bookRef: "Trang 8–9, Bài 4",
              items: [
                { id: "b2-t1-ex4-1", type: "text", label: "Số tiền mẹ phải trả:", unit: "đồng", answer: "68500" }
              ]
            }
          ]
        },
        {
          name: "Tiết 2",
          exercises: [
            {
              id: "b2-t2-ex2",
              title: "Bài 2. Đặt tính rồi tính.",
              prompt: "Thực hiện các phép nhân, chia.",
              bookRef: "Trang 9, Tiết 2, Bài 2",
              items: [
                { id: "b2-t2-ex2-1", type: "text", label: "6 152 × 4 =", answer: "24608" },
                { id: "b2-t2-ex2-2", type: "text", label: "80 000 : 2 =", answer: "40000" },
                { id: "b2-t2-ex2-3", type: "text", label: "13 051 × 7 =", answer: "91357" },
                { id: "b2-t2-ex2-4", type: "text", label: "42 516 : 6 =", answer: "7086" },
                { id: "b2-t2-ex2-5", type: "text", label: "72 915 : 9 =", answer: "8101" }
              ]
            },
            {
              id: "b2-t2-ex3",
              title: "Bài 3.",
              prompt: "Có 5 xe ô tô, mỗi xe ô tô chở 3 800 kg muối lên miền núi. Dự kiến tất cả số muối đó được chia đều cho 8 xã. Hỏi mỗi xã sẽ nhận được bao nhiêu ki-lô-gam muối?",
              bookRef: "Trang 10, Bài 3",
              items: [
                { id: "b2-t2-ex3-1", type: "text", label: "Mỗi xã nhận được:", unit: "kg", answer: "2375" }
              ]
            },
            {
              id: "b2-t2-ex4",
              title: "Bài 4. Tính giá trị của biểu thức.",
              prompt: "Tính giá trị biểu thức a và b.",
              bookRef: "Trang 10, Bài 4",
              items: [
                { id: "b2-t2-ex4-a", type: "text", label: "a) 24 000 : 6 × 5 =", answer: "20000" },
                { id: "b2-t2-ex4-b", type: "text", label: "b) 20 219 × (32 : 8) =", answer: "80876" }
              ]
            }
          ]
        },
        {
          name: "Tiết 3",
          exercises: [
            {
              id: "b2-t3-ex1",
              title: "Bài 1. Khoanh vào chữ đặt trước câu trả lời đúng.",
              prompt: "Chọn đáp án đúng cho a, b, c, d.",
              bookRef: "Trang 10–11, Tiết 3, Bài 1",
              items: [
                { id: "b2-t3-ex1-a", type: "choice", label: "a) Tổng của 46 583 và 7 360:", options: ["A", "B", "C", "D"], answer: "B" },
                { id: "b2-t3-ex1-b", type: "choice", label: "b) Hiệu của 76 539 và 57 492:", options: ["A", "B", "C", "D"], answer: "A" },
                { id: "b2-t3-ex1-c", type: "choice", label: "c) Tích của 18 106 và 5:", options: ["A", "B", "C", "D"], answer: "C" },
                { id: "b2-t3-ex1-d", type: "choice", label: "d) 48 724 : 7:", options: ["A", "B", "C", "D"], answer: "D" }
              ]
            },
            {
              id: "b2-t3-ex2",
              title: "Bài 2.",
              prompt: "Tháng Tám bán được 10 620 quyển sách. Số sách bán được trong tháng Chín giảm 3 lần so với tháng Tám. Hỏi tháng Chín bán được bao nhiêu quyển sách?",
              bookRef: "Trang 11, Bài 2",
              items: [
                { id: "b2-t3-ex2-1", type: "text", label: "Tháng Chín bán được:", unit: "quyển sách", answer: "3540" }
              ]
            },
            {
              id: "b2-t3-ex3",
              title: "Bài 3. Tính giá trị của biểu thức.",
              prompt: "Tính giá trị biểu thức a và b.",
              bookRef: "Trang 11, Bài 3",
              items: [
                { id: "b2-t3-ex3-a", type: "text", label: "a) (49 600 - 25 300) : 9 =", answer: "2700" },
                { id: "b2-t3-ex3-b", type: "text", label: "b) 59 360 + 4 050 × 8 =", answer: "91760" }
              ]
            },
            {
              id: "b2-t3-ex4",
              title: "Bài 4.",
              prompt: "Một cửa hàng xăng dầu nhập về 8 500 l dầu. Số lít xăng nhập về gấp 4 lần số lít dầu nhập về. Hỏi cửa hàng đó nhập về tất cả bao nhiêu lít dầu và xăng?",
              bookRef: "Trang 11, Bài 4",
              items: [
                { id: "b2-t3-ex4-1", type: "text", label: "Tất cả số lít dầu và xăng:", unit: "l", answer: "42500" }
              ]
            },
            {
              id: "b2-t3-ex5",
              title: "Bài 5. Tính nhẩm.",
              prompt: "Tính nhẩm a và b.",
              bookRef: "Trang 11, Bài 5",
              items: [
                { id: "b2-t3-ex5-a", type: "text", label: "a) (46 000 - 40 000) × 5 =", answer: "30000" },
                { id: "b2-t3-ex5-b", type: "text", label: "b) 9 000 + 42 000 : 6 =", answer: "16000" }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BÀI 3. SỐ CHẴN, SỐ LẺ (Trang 12–13)
    // =========================================================================
    {
      code: "Bài 3",
      title: "Số chẵn, số lẻ",
      tiets: [
        {
          name: "Tiết 1",
          exercises: [
            {
              id: "b3-t1-ex1",
              title: "Bài 1. Phân loại số chẵn, số lẻ.",
              prompt: "Các số cho: 129, 3 150, 5 108, 371, 943, 6 565, 6 496, 872, 1 134, 207. Điền từng số vào từng ô (không phân biệt thứ tự trong nhóm).",
              bookRef: "Trang 12, Bài 1",
              items: [
                {
                  id: "b3-t1-ex1-even",
                  type: "sequence",
                  label: "Các số chẵn (5 số):",
                  count: 5,
                  unordered: true,
                  answers: ["3150", "5108", "6496", "872", "1134"]
                },
                {
                  id: "b3-t1-ex1-odd",
                  type: "sequence",
                  label: "Các số lẻ (5 số):",
                  count: 5,
                  unordered: true,
                  answers: ["129", "371", "943", "6565", "207"]
                }
              ]
            },
            {
              id: "b3-t1-ex2",
              title: "Bài 2. Viết tiếp vào chỗ chấm cho thích hợp.",
              prompt: "Trên tia số từ 10 đến 22: 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22.",
              bookRef: "Trang 12, Bài 2",
              items: [
                {
                  id: "b3-t1-ex2-even",
                  type: "sequence",
                  label: "Các số chẵn trên tia số (7 số):",
                  count: 7,
                  answers: ["10", "12", "14", "16", "18", "20", "22"]
                },
                {
                  id: "b3-t1-ex2-odd",
                  type: "sequence",
                  label: "Các số lẻ trên tia số (6 số):",
                  count: 6,
                  answers: ["11", "13", "15", "17", "19", "21"]
                }
              ]
            },
            {
              id: "b3-t1-ex3",
              title: "Bài 3. Viết số thích hợp vào chỗ chấm.",
              prompt: "Từ 110 đến 131 có bao nhiêu số chẵn, bao nhiêu số lẻ?",
              bookRef: "Trang 12, Bài 3",
              items: [
                { id: "b3-t1-ex3-even", type: "text", label: "Số lượng số chẵn:", unit: "số", answer: "11" },
                { id: "b3-t1-ex3-odd", type: "text", label: "Số lượng số lẻ:", unit: "số", answer: "11" }
              ]
            },
            {
              id: "b3-t1-ex4",
              title: "Bài 4.",
              prompt: "Việt đếm các số cách đều 5 từ 0 đến 100 (0, 5, 10, ..., 100). Hỏi Việt đã đếm được bao nhiêu số chẵn, bao nhiêu số lẻ?",
              bookRef: "Trang 12, Bài 4",
              items: [
                { id: "b3-t1-ex4-even", type: "text", label: "Số lượng số chẵn:", unit: "số", answer: "11" },
                { id: "b3-t1-ex4-odd", type: "text", label: "Số lượng số lẻ:", unit: "số", answer: "10" }
              ]
            }
          ]
        },
        {
          name: "Tiết 2",
          exercises: [
            {
              id: "b3-t2-ex1",
              title: "Bài 1. Số ?",
              prompt: "Điền từng số tiếp theo vào từng ô.",
              bookRef: "Trang 12, Tiết 2, Bài 1",
              items: [
                {
                  id: "b3-t2-ex1-a",
                  type: "sequence",
                  label: "a) Dãy số chẵn: 120; 122; [Ô 1]; [Ô 2]; 130; [Ô 3]:",
                  count: 3,
                  answers: ["124", "126", "132"]
                },
                {
                  id: "b3-t2-ex1-b",
                  type: "sequence",
                  label: "b) Dãy số lẻ: 121; 123; [Ô 1]; [Ô 2]; 129; 131:",
                  count: 2,
                  answers: ["125", "127"]
                }
              ]
            },
            {
              id: "b3-t2-ex2",
              title: "Bài 2. Viết tên bông hoa A, B, C hoặc D thích hợp vào chỗ chấm.",
              prompt: "Đường trên: 2 107 (lẻ) -> nhánh 361 (lẻ) đến hoa A; nhánh 6 408 (chẵn) đến hoa B. Đường dưới: 4 210 (chẵn) -> nhánh 1 965 (lẻ) đến hoa C; nhánh 1 954 (chẵn) đến hoa D.",
              bookRef: "Trang 13, Bài 2",
              visual: {
                kind: "complex_scene",
                title: "Sơ đồ đường bay của con ong (sách trang 13):",
                facts: [
                  { label: "Nhánh 1", value: "2 107 (lẻ) → 361 (lẻ) → Bông hoa A" },
                  { label: "Nhánh 2", value: "2 107 (lẻ) → 6 408 (chẵn) → Bông hoa B" },
                  { label: "Nhánh 3", value: "4 210 (chẵn) → 1 965 (lẻ) → Bông hoa C" },
                  { label: "Nhánh 4", value: "4 210 (chẵn) → 1 954 (chẵn) → Bông hoa D" }
                ]
              },
              items: [
                { id: "b3-t2-ex2-a", type: "text", label: "a) Ghi các số chẵn thì đến bông hoa:", answer: ["D", "bông hoa D"] },
                { id: "b3-t2-ex2-b", type: "text", label: "b) Ghi các số lẻ thì đến bông hoa:", answer: ["A", "bông hoa A"] },
                { id: "b3-t2-ex2-c", type: "text", label: "c) Ghi số chẵn rồi đến số lẻ thì đến bông hoa:", answer: ["C", "bông hoa C"] },
                { id: "b3-t2-ex2-d", type: "text", label: "d) Ghi số lẻ rồi đến số chẵn thì đến bông hoa:", answer: ["B", "bông hoa B"] }
              ]
            },
            {
              id: "b3-t2-ex3",
              title: "Bài 3.",
              prompt: "Điền số thích hợp vào chỗ chấm.",
              bookRef: "Trang 13, Bài 3",
              items: [
                { id: "b3-t2-ex3-a1", type: "text", label: "a) Hai số chẵn liên tiếp hơn kém nhau:", unit: "đơn vị", answer: "2" },
                { id: "b3-t2-ex3-a2", type: "text", label: "a) Hai số lẻ liên tiếp hơn kém nhau:", unit: "đơn vị", answer: "2" },
                {
                  id: "b3-t2-ex3-b1",
                  type: "sequence",
                  label: "b) Ba số chẵn liên tiếp bắt đầu từ 112:",
                  count: 2,
                  answers: ["114", "116"]
                },
                {
                  id: "b3-t2-ex3-b2",
                  type: "sequence",
                  label: "b) Ba số lẻ liên tiếp bắt đầu từ 261:",
                  count: 2,
                  answers: ["263", "265"]
                }
              ]
            },
            {
              id: "b3-t2-ex4",
              title: "Bài 4. Viết tiếp vào chỗ chấm cho thích hợp.",
              prompt: "Từ ba thẻ số 9, 3, 0 lập các số có ba chữ số (chữ số đầu khác 0).",
              bookRef: "Trang 13, Bài 4",
              items: [
                {
                  id: "b3-t2-ex4-odd",
                  type: "sequence",
                  label: "Các số lẻ có ba chữ số (4 số):",
                  count: 4,
                  unordered: true,
                  answers: ["309", "390", "903", "930"]
                },
                {
                  id: "b3-t2-ex4-even",
                  type: "sequence",
                  label: "Các số chẵn có ba chữ số (2 số):",
                  count: 2,
                  unordered: true,
                  answers: ["390", "930"]
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BÀI 4. BIỂU THỨC CHỨA CHỮ (Trang 14–16)
    // =========================================================================
    {
      code: "Bài 4",
      title: "Biểu thức chứa chữ",
      tiets: [
        {
          name: "Tiết 1",
          exercises: [
            {
              id: "b4-t1-ex1",
              title: "Bài 1. Tính giá trị của biểu thức.",
              prompt: "Tính giá trị biểu thức với giá trị chữ đã cho.",
              bookRef: "Trang 14, Bài 1",
              items: [
                { id: "b4-t1-ex1-a", type: "text", label: "a) 20 × (a + 6) với a = 3:", answer: "180" },
                { id: "b4-t1-ex1-b", type: "text", label: "b) 120 - 72 : b với b = 6:", answer: "108" }
              ]
            },
            {
              id: "b4-t1-ex2",
              title: "Bài 2. Viết tiếp vào chỗ chấm cho thích hợp.",
              prompt: "Chu vi P của hình vuông cạnh a: P = a × 4.",
              bookRef: "Trang 14, Bài 2",
              items: [
                { id: "b4-t1-ex2-1", type: "text", label: "Chu vi hình vuông với a = 6 m:", unit: "m", answer: "24" },
                { id: "b4-t1-ex2-2", type: "text", label: "Chu vi hình vuông với a = 7 dm:", unit: "dm", answer: "28" }
              ]
            },
            {
              id: "b4-t1-ex3",
              title: "Bài 3.",
              prompt: "Tính giá trị biểu thức 35 + 5 × a với các giá trị của a và chọn giá trị lớn nhất.",
              bookRef: "Trang 14, Bài 3",
              items: [
                { id: "b4-t1-ex3-a1", type: "text", label: "Với a = 1:", answer: "40" },
                { id: "b4-t1-ex3-a3", type: "text", label: "Với a = 3:", answer: "50" },
                { id: "b4-t1-ex3-a8", type: "text", label: "Với a = 8:", answer: "75" },
                { id: "b4-t1-ex3-a4", type: "text", label: "Với a = 4:", answer: "55" },
                { id: "b4-t1-ex3-b", type: "choice", label: "b) Biểu thức có giá trị lớn nhất khi:", options: ["A", "B", "C", "D"], answer: "C" }
              ]
            }
          ]
        },
        {
          name: "Tiết 2",
          exercises: [
            {
              id: "b4-t2-ex1",
              title: "Bài 1. Số ?",
              prompt: "P = (a + b) × 2. Tính chu vi mảnh đất hình chữ nhật theo từng dòng.",
              bookRef: "Trang 15, Tiết 2, Bài 1",
              items: [
                { id: "b4-t2-ex1-1", type: "text", label: "Chiều dài 16 m, chiều rộng 9 m:", unit: "m", answer: "50" },
                { id: "b4-t2-ex1-2", type: "text", label: "Chiều dài 42 m, chiều rộng 29 m:", unit: "m", answer: "142" },
                { id: "b4-t2-ex1-3", type: "text", label: "Chiều dài 75 m, chiều rộng 50 m:", unit: "m", answer: "250" }
              ]
            },
            {
              id: "b4-t2-ex2",
              title: "Bài 2.",
              prompt: "Tính giá trị biểu thức.",
              bookRef: "Trang 15, Tiết 2, Bài 2",
              items: [
                { id: "b4-t2-ex2-a", type: "text", label: "a) a + b : 2 với a = 34, b = 16:", answer: "42" },
                { id: "b4-t2-ex2-b", type: "text", label: "b) (a + b) × 2 với a = 28, b = 42:", answer: "140" }
              ]
            },
            {
              id: "b4-t2-ex3",
              title: "Bài 3.",
              prompt: "S = m + n + p. Đoạn CD bằng 2 lần đoạn AB, m = 5 km, n = 8 km.",
              bookRef: "Trang 15, Tiết 2, Bài 3",
              items: [
                { id: "b4-t2-ex3-1", type: "text", label: "Độ dài quãng đường ABCD:", unit: "km", answer: "23" }
              ]
            },
            {
              id: "b4-t2-ex4",
              title: "Bài 4. Khoanh vào chữ đặt trước câu trả lời đúng.",
              prompt: "Với giá trị nào của m thì biểu thức 12 : (3 - m) có giá trị bé nhất?",
              bookRef: "Trang 15, Tiết 2, Bài 4",
              items: [
                { id: "b4-t2-ex4-1", type: "choice", label: "Chọn đáp án:", options: ["A", "B", "C", "D"], answer: "C" }
              ]
            }
          ]
        },
        {
          name: "Tiết 3",
          exercises: [
            {
              id: "b4-t3-ex1",
              title: "Bài 1. Viết số thích hợp vào chỗ chấm.",
              prompt: "P = a + b + c.",
              bookRef: "Trang 16, Tiết 3, Bài 1",
              items: [
                { id: "b4-t3-ex1-a", type: "text", label: "a) a = 62 cm, b = 75 cm, c = 81 cm → P =", unit: "cm", answer: "218" },
                { id: "b4-t3-ex1-b", type: "text", label: "b) a = 50 dm, b = 61 dm, c = 72 dm → P =", unit: "dm", answer: "183" }
              ]
            },
            {
              id: "b4-t3-ex2",
              title: "Bài 2. Đ, S ?",
              prompt: "Cho (A) = m - (n - p), (B) = m × (n - p), (C) = m × n - m × p, (D) = m - n + p. Điền Đ hoặc S.",
              bookRef: "Trang 16, Tiết 3, Bài 2",
              items: [
                { id: "b4-t3-ex2-a", type: "text", label: "a) (A) = (B):", answer: "S" },
                { id: "b4-t3-ex2-b", type: "text", label: "b) (A) = (C):", answer: "S" },
                { id: "b4-t3-ex2-c", type: "text", label: "c) (A) = (D):", answer: "Đ" }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BÀI 5. GIẢI BÀI TOÁN CÓ BA BƯỚC TÍNH (Trang 17–19)
    // =========================================================================
    {
      code: "Bài 5",
      title: "Giải bài toán có ba bước tính",
      tiets: [
        {
          name: "Tiết 1",
          exercises: [
            {
              id: "b5-t1-ex1",
              title: "Bài 1.",
              prompt: "Mai mua 9 bông hoa hồng (6 000 đồng/bông) và 2 bó hoa cúc (30 000 đồng/bó). Hỏi Mai phải trả tất cả bao nhiêu tiền?",
              bookRef: "Trang 17, Bài 1",
              items: [
                { id: "b5-t1-ex1-1", type: "text", label: "Tổng số tiền Mai phải trả:", unit: "đồng", answer: "114000" }
              ]
            },
            {
              id: "b5-t1-ex2",
              title: "Bài 2.",
              prompt: "Chia 48 cái bánh nướng (mỗi hộp 4 cái) và 28 cái bánh dẻo (mỗi hộp 2 cái). Hỏi loại bánh nào nhiều hộp hơn và nhiều hơn mấy hộp?",
              bookRef: "Trang 17, Bài 2",
              items: [
                { id: "b5-t1-ex2-1", type: "text", label: "Loại nhiều hộp hơn:", answer: ["bánh dẻo", "hộp bánh dẻo"] },
                { id: "b5-t1-ex2-2", type: "text", label: "Nhiều hơn:", unit: "hộp", answer: "2" }
              ]
            },
            {
              id: "b5-t1-ex3",
              title: "Bài 3.",
              prompt: "Tính chu vi hình tam giác ABC, biết AB = 15 cm, cạnh AC dài gấp 2 lần cạnh AB, cạnh AB ngắn hơn cạnh BC là 10 cm.",
              bookRef: "Trang 17, Bài 3",
              items: [
                { id: "b5-t1-ex3-1", type: "text", label: "Chu vi hình tam giác ABC:", unit: "cm", answer: "70" }
              ]
            }
          ]
        },
        {
          name: "Tiết 2",
          exercises: [
            {
              id: "b5-t2-ex1",
              title: "Bài 1.",
              prompt: "Đàn vịt thứ nhất có 1 500 con. Đàn vịt thứ hai nhiều hơn đàn vịt thứ nhất 400 con. Đàn vịt thứ ba ít hơn đàn vịt thứ hai 300 con. Hỏi cả ba đàn vịt có bao nhiêu con?",
              bookRef: "Trang 18, Tiết 2, Bài 1",
              items: [
                { id: "b5-t2-ex1-1", type: "text", label: "Cả ba đàn vịt có:", unit: "con", answer: "5000" }
              ]
            },
            {
              id: "b5-t2-ex2",
              title: "Bài 2.",
              prompt: "Cửa hàng có 350 m vải hoa. Lần thứ nhất bán 75 m, lần thứ hai bán gấp đôi lần thứ nhất, lần thứ ba bán nốt phần còn lại. Hỏi lần thứ ba bán bao nhiêu mét vải hoa?",
              bookRef: "Trang 18, Tiết 2, Bài 2",
              items: [
                { id: "b5-t2-ex2-1", type: "text", label: "Lần thứ ba bán được:", unit: "m", answer: "125" }
              ]
            },
            {
              id: "b5-t2-ex3",
              title: "Bài 3.",
              prompt: "Sơ đồ: Ngỗng có một đoạn; Vịt nhiều hơn Ngỗng 18 con; Gà nhiều hơn Vịt 15 con. Tính tổng số con.",
              bookRef: "Trang 18, Tiết 2, Bài 3",
              visual: {
                kind: "complex_scene",
                title: "Thông tin từ tóm tắt (sách trang 18):",
                facts: [
                  { label: "Ngỗng", value: "1 phần" },
                  { label: "Vịt", value: "nhiều hơn Ngỗng 18 con" },
                  { label: "Gà", value: "nhiều hơn Vịt 15 con" }
                ]
              },
              items: [
                { id: "b5-t2-ex3-1", type: "text", label: "Tổng số con (nếu Ngỗng = 18 con):", unit: "con", answer: "105" }
              ]
            },
            {
              id: "b5-t2-ex4",
              title: "Bài 4.",
              prompt: "Ngày thứ Sáu bán 12 máy tính, ngày thứ Bảy bán nhiều hơn ngày thứ Sáu 5 máy tính, ngày Chủ nhật bán nhiều hơn ngày thứ Bảy 10 máy tính. Hỏi ngày Chủ nhật bán bao nhiêu máy tính?",
              bookRef: "Trang 19, Tiết 2, Bài 4",
              items: [
                { id: "b5-t2-ex4-1", type: "text", label: "Ngày Chủ nhật bán được:", unit: "máy tính", answer: "27" }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BÀI 6. LUYỆN TẬP CHUNG (Trang 20–23)
    // =========================================================================
    {
      code: "Bài 6",
      title: "Luyện tập chung",
      tiets: [
        {
          name: "Tiết 1",
          exercises: [
            {
              id: "b6-t1-ex1",
              title: "Bài 1. Viết tiếp vào chỗ chấm cho thích hợp.",
              prompt: "Cho các số: 63 968, 57 379, 56 949, 65 607.",
              bookRef: "Trang 20, Bài 1",
              items: [
                { id: "b6-t1-ex1-a1", type: "text", label: "a) Số chẵn:", answer: "63968" },
                {
                  id: "b6-t1-ex1-a2",
                  type: "sequence",
                  label: "a) Các số lẻ (3 số):",
                  count: 3,
                  unordered: true,
                  answers: ["57379", "56949", "65607"]
                },
                {
                  id: "b6-t1-ex1-b",
                  type: "sequence",
                  label: "b) Từ lớn đến bé (4 số):",
                  count: 4,
                  answers: ["65607", "63968", "57379", "56949"]
                },
                { id: "b6-t1-ex1-c", type: "text", label: "c) Làm tròn số bé nhất đến hàng trăm:", answer: "56900" },
                { id: "b6-t1-ex1-d", type: "text", label: "d) Làm tròn số lớn nhất đến hàng nghìn:", answer: "66000" }
              ]
            },
            {
              id: "b6-t1-ex2",
              title: "Bài 2. Đặt tính rồi tính.",
              prompt: "Tính kết quả 4 phép tính.",
              bookRef: "Trang 20, Bài 2",
              items: [
                { id: "b6-t1-ex2-1", type: "text", label: "53 746 - 6 352 =", answer: "47394" },
                { id: "b6-t1-ex2-2", type: "text", label: "48 207 + 39 568 =", answer: "87775" },
                { id: "b6-t1-ex2-3", type: "text", label: "9 014 × 6 =", answer: "54084" },
                { id: "b6-t1-ex2-4", type: "text", label: "67 219 : 8 =", answer: ["8402 dư 3", "8402 (dư 3)"] }
              ]
            },
            {
              id: "b6-t1-ex3",
              title: "Bài 3. Khoanh vào chữ đặt trước câu trả lời đúng.",
              prompt: "Chọn đáp án đúng cho a và b.",
              bookRef: "Trang 21, Bài 3",
              items: [
                { id: "b6-t1-ex3-a", type: "choice", label: "a) Biểu thức có giá trị lớn nhất:", options: ["A", "B", "C"], answer: "B" },
                { id: "b6-t1-ex3-b", type: "choice", label: "b) Biểu thức có giá trị bé nhất:", options: ["A", "B", "C"], answer: "C" }
              ]
            },
            {
              id: "b6-t1-ex4",
              title: "Bài 4.",
              prompt: "Có 25 827 khán giả, trong đó có 19 473 khán giả nam. Hỏi số khán giả nữ ít hơn số khán giả nam bao nhiêu người?",
              bookRef: "Trang 21, Bài 4",
              items: [
                { id: "b6-t1-ex4-1", type: "text", label: "Khán giả nữ ít hơn khán giả nam:", unit: "người", answer: "13119" }
              ]
            },
            {
              id: "b6-t1-ex5",
              title: "Bài 5. Tính giá trị của biểu thức.",
              prompt: "Tính giá trị biểu thức a và b.",
              bookRef: "Trang 21, Bài 5",
              items: [
                { id: "b6-t1-ex5-a", type: "text", label: "a) 32 750 - 27 750 : 5 =", answer: "27200" },
                { id: "b6-t1-ex5-b", type: "text", label: "b) 3 653 + 5 103 × 9 =", answer: "49580" }
              ]
            }
          ]
        },
        {
          name: "Tiết 2",
          exercises: [
            {
              id: "b6-t2-ex1",
              title: "Bài 1. Đặt tính rồi tính và thử lại.",
              prompt: "Tính kết quả phép tính a và b.",
              bookRef: "Trang 22, Tiết 2, Bài 1",
              items: [
                { id: "b6-t2-ex1-a", type: "text", label: "a) 13 107 × 9 =", answer: "117963" },
                { id: "b6-t2-ex1-b", type: "text", label: "b) 61 237 : 7 =", answer: ["8748 dư 1", "8748 (dư 1)"] }
              ]
            },
            {
              id: "b6-t2-ex2",
              title: "Bài 2. Tính giá trị của biểu thức.",
              prompt: "Tính giá trị biểu thức a và b.",
              bookRef: "Trang 22, Tiết 2, Bài 2",
              items: [
                { id: "b6-t2-ex2-a", type: "text", label: "a) a + b - 457 với a = 643, b = 96:", answer: "282" },
                { id: "b6-t2-ex2-b", type: "text", label: "b) 1 304 × m : n với m = 7, n = 8:", answer: "1141" }
              ]
            },
            {
              id: "b6-t2-ex3",
              title: "Bài 3.",
              prompt: "Việt mua 8 quyển vở (6 500 đồng/quyển) và 1 quyển truyện (18 000 đồng), đưa tờ 100 000 đồng. Hỏi trả lại Việt bao nhiêu tiền?",
              bookRef: "Trang 23, Tiết 2, Bài 3",
              items: [
                { id: "b6-t2-ex3-1", type: "text", label: "Tiền trả lại Việt:", unit: "đồng", answer: "30000" }
              ]
            },
            {
              id: "b6-t2-ex4",
              title: "Bài 4. Tính giá trị của biểu thức.",
              prompt: "Tính giá trị biểu thức a và b.",
              bookRef: "Trang 23, Tiết 2, Bài 4",
              items: [
                { id: "b6-t2-ex4-a", type: "text", label: "a) (13 528 - 7 425) × 5 =", answer: "30515" },
                { id: "b6-t2-ex4-b", type: "text", label: "b) 18 463 + 7 520 + 4 380 =", answer: "30363" }
              ]
            },
            {
              id: "b6-t2-ex5",
              title: "Bài 5.",
              prompt: "Tuổi của chị Lan là số lẻ bé nhất có hai chữ số khác nhau.",
              bookRef: "Trang 23, Tiết 2, Bài 5",
              items: [
                { id: "b6-t2-ex5-1", type: "text", label: "Tuổi của chị Lan năm nay:", unit: "tuổi", answer: "13" }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BÀI 7. ĐO GÓC, ĐƠN VỊ ĐO GÓC (Trang 24–26)
    // =========================================================================
    {
      code: "Bài 7",
      title: "Đo góc, đơn vị đo góc",
      tiets: [
        {
          name: "Tiết 1",
          exercises: [
            {
              id: "b7-t1-ex1",
              title: "Bài 1. Quan sát thước đo góc rồi viết số đo của mỗi góc vào chỗ chấm.",
              prompt: "Đọc số đo độ trên thước đo góc (đơn vị độ để ngoài).",
              bookRef: "Trang 24–25, Bài 1",
              items: [
                { id: "b7-t1-ex1-1", type: "text", label: "Góc đỉnh O; cạnh OA, OB:", unit: "°", answer: "70" },
                { id: "b7-t1-ex1-2", type: "text", label: "Góc đỉnh O; cạnh OC, OD:", unit: "°", answer: "90" },
                { id: "b7-t1-ex1-3", type: "text", label: "Góc đỉnh O; cạnh OE, OG:", unit: "°", answer: "120" },
                { id: "b7-t1-ex1-4", type: "text", label: "Góc đỉnh O; cạnh OM, ON:", unit: "°", answer: "180" }
              ]
            },
            {
              id: "b7-t1-ex2",
              title: "Bài 2. Quan sát tranh rồi viết số đo các góc.",
              prompt: "Hình 1 có góc đỉnh N là 45°, góc đỉnh H là 90°. Hình 2 có góc đỉnh C là 36°, góc đỉnh D là 52°.",
              bookRef: "Trang 25, Bài 2",
              visual: {
                kind: "complex_scene",
                title: "Các số đo ghi trên hình (sách trang 25):",
                facts: [
                  { label: "Hình 1 (cột cờ)", value: "Đỉnh N: 45°; Đỉnh H: 90°" },
                  { label: "Hình 2 (tứ giác ABCD)", value: "Đỉnh C: 36°; Đỉnh D: 52°" }
                ]
              },
              items: [
                { id: "b7-t1-ex2-n", type: "text", label: "Góc đỉnh N; cạnh NM, NH:", unit: "°", answer: "45" },
                { id: "b7-t1-ex2-h", type: "text", label: "Góc đỉnh H; cạnh HM, HN:", unit: "°", answer: "90" },
                { id: "b7-t1-ex2-c", type: "text", label: "Góc đỉnh C; cạnh CA, CB:", unit: "°", answer: "36" },
                { id: "b7-t1-ex2-d", type: "text", label: "Góc đỉnh D; cạnh DA, DB:", unit: "°", answer: "52" },
                { id: "b7-t1-ex2-min", type: "text", label: "b) Góc có số đo bé nhất là góc đỉnh:", answer: ["C", "đỉnh C"] }
              ]
            }
          ]
        },
        {
          name: "Tiết 2",
          exercises: [
            {
              id: "b7-t2-ex1",
              title: "Bài 1. Viết số đo góc vào ô trống.",
              prompt: "Các góc của hình tứ giác ABCD trên sách trang 25.",
              bookRef: "Trang 25–26, Tiết 2, Bài 1",
              items: [
                { id: "b7-t2-ex1-a", type: "text", label: "Góc đỉnh A; cạnh AB, AD:", unit: "°", answer: "120" },
                { id: "b7-t2-ex1-b", type: "text", label: "Góc đỉnh B; cạnh BA, BC:", unit: "°", answer: "90" },
                { id: "b7-t2-ex1-c", type: "text", label: "Góc đỉnh C; cạnh CB, CD:", unit: "°", answer: "60" },
                { id: "b7-t2-ex1-d", type: "text", label: "Góc đỉnh D; cạnh DA, DC:", unit: "°", answer: "90" }
              ]
            },
            {
              id: "b7-t2-ex3",
              title: "Bài 3. Góc tạo bởi hai kim đồng hồ.",
              prompt: "Đồng hồ A: 3 giờ (90°); Đồng hồ B: 2 giờ (60°); Đồng hồ C: 4 giờ (120°); Đồng hồ D: 6 giờ (180°).",
              bookRef: "Trang 26, Tiết 2, Bài 3",
              visual: {
                kind: "clock",
                hour: 3,
                minute: 0,
                caption: "Ví dụ đồng hồ A (3 giờ → 90°); B: 2 giờ (60°); C: 4 giờ (120°); D: 6 giờ (180°)"
              },
              items: [
                { id: "b7-t2-ex3-a", type: "text", label: "Đồng hồ A (3 giờ):", unit: "°", answer: "90" },
                { id: "b7-t2-ex3-b", type: "text", label: "Đồng hồ B (2 giờ):", unit: "°", answer: "60" },
                { id: "b7-t2-ex3-c", type: "text", label: "Đồng hồ C (4 giờ):", unit: "°", answer: "120" },
                { id: "b7-t2-ex3-d", type: "text", label: "Đồng hồ D (6 giờ):", unit: "°", answer: "180" },
                { id: "b7-t2-ex3-max", type: "choice", label: "b) Đồng hồ có góc số đo lớn nhất:", options: ["A", "B", "C", "D"], answer: "D" }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BÀI 8. GÓC NHỌN, GÓC TÙ, GÓC BẸT (Trang 27–32)
    // =========================================================================
    {
      code: "Bài 8",
      title: "Góc nhọn, góc tù, góc bẹt",
      tiets: [
        {
          name: "Tiết 1",
          exercises: [
            {
              id: "b8-t1-ex2",
              title: "Bài 2. Mũi tàu.",
              prompt: "Ghi chữ A vào con tàu có mũi là một góc tù và chữ B vào con tàu có mũi là một góc nhọn.",
              bookRef: "Trang 27, Bài 2",
              items: [
                { id: "b8-t1-ex2-tu", type: "text", label: "Con tàu có mũi là góc tù:", answer: "A" },
                { id: "b8-t1-ex2-nhon", type: "text", label: "Con tàu có mũi là góc nhọn:", answer: "B" }
              ]
            },
            {
              id: "b8-t1-ex4",
              title: "Bài 4. Viết tên hình tứ giác thích hợp vào chỗ chấm.",
              prompt: "Quan sát hai hình tứ giác trên trang 28: tứ giác có 2 góc nhọn và 2 góc tù; tứ giác có 2 góc vuông.",
              bookRef: "Trang 28, Bài 4",
              visual: {
                kind: "complex_scene",
                title: "Hai hình tứ giác trên sách trang 28:",
                facts: [
                  { label: "Hình 1 (Y, H, D, P)", value: "Có 2 góc nhọn và 2 góc tù" },
                  { label: "Hình 2 (S, D, L, G)", value: "Có 2 góc vuông (ở đỉnh D và đỉnh L), 1 góc nhọn (đỉnh G), 1 góc tù (đỉnh S)" }
                ]
              },
              items: [
                { id: "b8-t1-ex4-1", type: "text", label: "Tứ giác có 2 góc nhọn và 2 góc tù:", answer: ["YHDP", "Y H D P", "hình YHDP"] },
                { id: "b8-t1-ex4-2", type: "text", label: "Tứ giác có 2 góc vuông:", answer: ["SDLG", "S D L G", "hình SDLG"] }
              ]
            }
          ]
        },
        {
          name: "Tiết 2",
          exercises: [
            {
              id: "b8-t2-ex3",
              title: "Bài 3. Mặt đồng hồ.",
              prompt: "Quan sát các mặt đồng hồ trên trang 30 (7 giờ, 1 giờ, 6 giờ, 4 giờ) và cho biết thời điểm tạo góc nhọn, góc tù, góc bẹt.",
              bookRef: "Trang 30, Tiết 2, Bài 3",
              visual: {
                kind: "clock",
                hour: 6,
                minute: 0,
                caption: "Ví dụ lúc 6 giờ: kim giờ và kim phút tạo thành góc bẹt"
              },
              items: [
                { id: "b8-t2-ex3-nhon", type: "text", label: "Lúc ... giờ tạo thành góc nhọn (vd 1 giờ):", unit: "giờ", answer: ["1", "1 giờ", "11"] },
                { id: "b8-t2-ex3-tu", type: "text", label: "Lúc ... giờ tạo thành góc tù (vd 4 giờ hoặc 7 giờ):", unit: "giờ", answer: ["4", "7", "4 hoặc 7", "7 hoặc 4"] },
                { id: "b8-t2-ex3-bet", type: "text", label: "Lúc ... giờ tạo thành góc bẹt:", unit: "giờ", answer: ["6", "6 giờ"] }
              ]
            },
            {
              id: "b8-t2-ex5",
              title: "Bài 5. Khoanh vào chữ đặt trước câu trả lời đúng.",
              prompt: "Anh cả đi đến Rồng. Em út đi theo con đường không tạo với con đường của anh cả một góc bẹt hay góc nhọn (tức tạo góc vuông → đi đến Bếp Sắt).",
              bookRef: "Trang 31, Tiết 2, Bài 5",
              visual: {
                kind: "complex_scene",
                title: "Các con đường tại ngã tư (sách trang 31):",
                facts: [
                  { label: "Rồng", value: "Hướng xuống dưới" },
                  { label: "Bếp Sắt", value: "Hướng lên trên (tạo góc vuông với đường đi đến Rồng)" },
                  { label: "Suối Ếch", value: "Hướng sang trái (tạo góc vuông với đường đi đến Rồng)" },
                  { label: "Hoa Đỏ", value: "Hướng chéo xuống phải" }
                ]
              },
              items: [
                { id: "b8-t2-ex5-1", type: "choice", label: "Em út đi đến vương quốc nào?", options: ["A", "B", "C"], answer: "B" }
              ]
            }
          ]
        },
        {
          name: "Tiết 3",
          exercises: [
            {
              id: "b8-t3-ex4",
              title: "Bài 4. Viết số thích hợp vào chỗ chấm.",
              prompt: "Quan sát các bước hướng dẫn gấp một tờ giấy hình vuông (Bước 1 đến Bước 5). Sau bước thứ năm, hình thu được có ...... góc vuông và ...... góc tù ở các đỉnh.",
              bookRef: "Trang 32, Tiết 3, Bài 4 (đúng nguyên văn sách, không bịa que tính)",
              visual: { kind: "folded_square_step5" },
              items: [
                { id: "b8-t3-ex4-vuong", type: "text", label: "Số góc vuông:", unit: "góc vuông", answer: "2" },
                { id: "b8-t3-ex4-tu", type: "text", label: "Số góc tù:", unit: "góc tù", answer: "2" }
              ]
            },
            {
              id: "b8-t3-ex5",
              title: "Bài 5. Khoanh vào chữ đặt trước câu trả lời đúng.",
              prompt: "Hai bạn đứng dựa lưng vào nhau rồi mỗi bạn đi thẳng về phía trước. Đường đi của mỗi bạn tạo ra một đoạn thẳng. Góc tạo bởi hai đoạn thẳng đó là góc gì?",
              bookRef: "Trang 32, Tiết 3, Bài 5",
              items: [
                { id: "b8-t3-ex5-1", type: "choice", label: "Chọn đáp án:", options: ["A", "B", "C", "D"], answer: "D" }
              ]
            }
          ]
        }
      ]
    }
  ]
};
