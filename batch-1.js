/**
 * batch-1.js
 * Vở bài tập Toán 4 - Tập 1 (Kết nối tri thức với cuộc sống)
 * Phạm vi: Bài 1 đến Bài 8
 * Tương thích <script src="./batch-1.js"></script> (không dùng export).
 */

(function (globalScope) {
  "use strict";

  const SMART_GRADER = {
    normalizeText(str) {
      return String(str === undefined || str === null ? "" : str)
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
    },

    removeDiacritics(str) {
      return this.normalizeText(str)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d");
    },

    escapeRegex(str) {
      return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    },

    /**
     * Chuẩn hóa số có khoảng trắng bất kỳ ("5000", "5 000", "5 0 00")
     * và tự động bóc đơn vị nằm thừa nếu người dùng gõ kèm ("10 kg", "90°", "5000 đồng").
     */
    parseSpacedNumber(rawInput, unitSuffix) {
      if (rawInput === null || rawInput === undefined) return null;
      let cleaned = String(rawInput).trim().toLowerCase();
      if (!cleaned) return null;

      if (unitSuffix) {
        const uPat = new RegExp(
          "\\s*" + this.escapeRegex(String(unitSuffix).toLowerCase()) + "\\s*$",
          "i"
        );
        cleaned = cleaned.replace(uPat, "").trim();
      }

      cleaned = cleaned
        .replace(
          /\s*(kg|g|gam|tạ|yến|tấn|cm|mm|dm|m|km|ml|l|lít|đồng|d|giờ|phút|giây|độ|°|que|quyển vở|quyển sách|cây|trang|con|bông|bó|hộp|mảnh|lượt|tiết)\s*$/i,
          ""
        )
        .trim();

      const compact = cleaned.replace(/\s+/g, "");
      if (/^[+-]?\d+$/.test(compact)) {
        const n = Number(compact);
        return Number.isSafeInteger(n) ? n : BigInt(compact);
      }

      const dec = compact.replace(",", ".");
      if (/^[+-]?\d+(\.\d+)?$/.test(dec)) {
        return Number(dec);
      }

      return null;
    },

    /**
     * Tách dãy số liệt kê từ mảng hoặc chuỗi ("24 640, 24 650", "24640; 24650", "24 640   24 650")
     */
    parseSequenceList(input) {
      if (Array.isArray(input)) {
        return input
          .map((v) => String(v === undefined || v === null ? "" : v).trim())
          .filter((v) => v !== "");
      }
      if (input === null || input === undefined) return [];
      const str = String(input).trim();
      if (!str) return [];

      if (/[,;]/.test(str)) {
        return str
          .split(/[,;]+/)
          .map((part) => part.trim())
          .filter(Boolean);
      }

      // Gom từng số có thể chứa khoảng trắng bên trong ("24 640") mà tách giữa các số cách xa nhau
      const matches = str.match(/\d+(?:\s+\d+)*/g);
      if (matches && matches.length > 1) {
        return matches.map((m) => m.trim());
      }

      return str.split(/\s+/).filter(Boolean);
    },

    compareSingle(userVal, expectedVal, options) {
      const opts = options || {};
      const unitSuffix = opts.unitSuffix || "";
      const allowAnyOrder = Boolean(opts.allowAnyOrder);

      if (Array.isArray(expectedVal)) {
        const uList = this.parseSequenceList(userVal);
        const eList = this.parseSequenceList(expectedVal);
        if (uList.length !== eList.length || eList.length === 0) return false;

        if (allowAnyOrder) {
          const used = new Array(eList.length).fill(false);
          for (let i = 0; i < uList.length; i++) {
            const idxFound = eList.findIndex(
              (expItem, j) => !used[j] && this.compareSingle(uList[i], expItem, { unitSuffix })
            );
            if (idxFound === -1) return false;
            used[idxFound] = true;
          }
          return true;
        }

        return eList.every((expItem, i) =>
          this.compareSingle(uList[i], expItem, { unitSuffix })
        );
      }

      const uNum = this.parseSpacedNumber(userVal, unitSuffix);
      const eNum = this.parseSpacedNumber(expectedVal, unitSuffix);
      if (uNum !== null && eNum !== null) {
        return uNum === eNum;
      }

      const uNorm = this.removeDiacritics(userVal);
      const eNorm = this.removeDiacritics(expectedVal);
      return uNorm !== "" && uNorm === eNorm;
    },

    gradeExercise(exercise, userSubmission) {
      const details = [];

      if (exercise.rendererType === "mcq") {
        const uAns = this.removeDiacritics(userSubmission);
        const eAns = this.removeDiacritics(exercise.answer);
        const ok = uAns !== "" && uAns === eAns;
        return {
          isCorrect: ok,
          score: ok ? 1 : 0,
          total: 1,
          details: [
            {
              key: "mcq",
              label: "Đáp án lựa chọn",
              expected: exercise.answer,
              user: userSubmission,
              isCorrect: ok
            }
          ]
        };
      }

      if (Array.isArray(exercise.items)) {
        let correctCount = 0;
        exercise.items.forEach((item, idx) => {
          const key = item.id || "item_" + idx;
          let uVal;
          if (userSubmission && typeof userSubmission === "object" && !Array.isArray(userSubmission)) {
            uVal = userSubmission[key];
          } else if (Array.isArray(userSubmission)) {
            uVal = userSubmission[idx];
          } else {
            uVal = userSubmission;
          }

          const ok = this.compareSingle(uVal, item.answer, {
            unitSuffix: item.unitSuffix || exercise.unitSuffix || "",
            allowAnyOrder: Boolean(item.allowAnyOrder)
          });

          if (ok) correctCount++;
          details.push({
            key,
            label: item.label,
            expected: Array.isArray(item.answer) ? item.answer.join(", ") : item.answer,
            unitSuffix: item.unitSuffix || exercise.unitSuffix || "",
            user: Array.isArray(uVal) ? uVal.join(", ") : uVal,
            isCorrect: ok
          });
        });

        return {
          isCorrect: exercise.items.length > 0 && correctCount === exercise.items.length,
          score: correctCount,
          total: exercise.items.length,
          details
        };
      }

      if (exercise.expectedAnswers && typeof exercise.expectedAnswers === "object") {
        const keys = Object.keys(exercise.expectedAnswers);
        let correctCount = 0;
        keys.forEach((k) => {
          const uVal = userSubmission && typeof userSubmission === "object" ? userSubmission[k] : undefined;
          const ok = this.compareSingle(uVal, exercise.expectedAnswers[k], {
            unitSuffix: exercise.unitSuffix || ""
          });
          if (ok) correctCount++;
          details.push({
            key: k,
            label: k,
            expected: exercise.expectedAnswers[k],
            user: uVal,
            isCorrect: ok
          });
        });
        return {
          isCorrect: keys.length > 0 && correctCount === keys.length,
          score: correctCount,
          total: keys.length,
          details
        };
      }

      return { isCorrect: false, score: 0, total: 1, details };
    }
  };

  const BATCH_1_LESSONS = [
    {
      lessonId: "bai-1",
      lessonNumber: 1,
      title: "Ôn tập các số đến 100 000",
      sessions: [
        {
          sessionTitle: "Tiết 1",
          exercises: [
            {
              id: "b1-t1-ex1",
              number: 1,
              rendererType: "table",
              prompt: "Hoàn thành bảng cấu tạo số (theo mẫu số 41 706 = 4 chục nghìn, 1 nghìn, 7 trăm, 0 chục, 6 đơn vị).",
              headers: ["Số", "Chục nghìn", "Nghìn", "Trăm", "Chục", "Đơn vị"],
              rows: [
                { label: "53 014", values: ["5", "3", "0", "1", "4"] },
                { label: "96 375", values: ["9", "6", "3", "7", "5"] },
                { label: "9 309", values: ["0", "9", "3", "0", "9"] }
              ],
              expectedAnswers: {
                r0_c0: "5", r0_c1: "3", r0_c2: "0", r0_c3: "1", r0_c4: "4",
                r1_c0: "9", r1_c1: "6", r1_c2: "3", r1_c3: "7", r1_c4: "5",
                r2_c0: "0", r2_c1: "9", r2_c2: "3", r2_c3: "0", r2_c4: "9"
              }
            },
            {
              id: "b1-t1-ex2",
              number: 2,
              rendererType: "fill_blank",
              prompt: "Viết số ứng với mỗi cấu tạo số (theo mẫu).",
              items: [
                { id: "a", label: "a) 2 chục nghìn, 5 nghìn, 3 trăm, 7 chục và 1 đơn vị =", answer: "25371" },
                { id: "b", label: "b) 6 chục nghìn, 3 nghìn, 1 trăm, 3 chục =", answer: "63130" },
                { id: "c", label: "c) 8 chục nghìn, 8 nghìn, 4 trăm và 8 chục =", answer: "88480" },
                { id: "d", label: "d) 9 chục nghìn, 5 nghìn và 6 đơn vị =", answer: "95006" }
              ]
            },
            {
              id: "b1-t1-ex3",
              number: 3,
              rendererType: "fill_blank",
              prompt: "Viết số thích hợp vào chỗ chấm (theo VBT trang 7).",
              items: [
                { id: "a", label: "a) 8 741 = 8 000 + 700 + 40 + ...", answer: "1" },
                { id: "b", label: "b) 54 283 = 50 000 + 4 000 + ... + 80 + 3", answer: "200" },
                { id: "c", label: "c) 69 240 = 60 000 + 9 000 + 200 + ...", answer: "40" },
                { id: "d", label: "d) 95 602 = 90 000 + 5 000 + ... + 2", answer: "600" }
              ]
            },
            {
              id: "b1-t1-ex4",
              number: 4,
              rendererType: "visual_diagram",
              prompt: "Số ? Điền số thích hợp vào các ô trống trên tia số (bỏ tranh nền trang trí, giữ đủ các mốc số).",
              visualData: {
                omitComplexIllustration: true,
                segments: [
                  { label: "Tia a (bước nhảy 1)", value: "23 156; 23 157; [?]; 23 159; [?]; 23 161; [?]; 23 163", unit: "" },
                  { label: "Tia b (bước nhảy 100)", value: "80 100; [?]; [?]; 80 300; 80 400; 80 500; [?]; [?]", unit: "" }
                ]
              },
              items: [
                { id: "a", label: "a) Các số điền vào ô trống (3 số)", sequenceSlots: 3, answer: ["23158", "23160", "23162"] },
                { id: "b", label: "b) Các số điền vào ô trống (4 số)", sequenceSlots: 4, answer: ["80200", "80200", "80600", "80700"] }
              ]
            },
            {
              id: "b1-t1-ex5",
              number: 5,
              rendererType: "table",
              prompt: "Số ? Điền số liền trước hoặc số liền sau thích hợp vào ô trống (VBT trang 7).",
              headers: ["Số đã cho", "Số liền trước", "Số liền sau"],
              rows: [
                { label: "40 318", values: ["40 317", "40 319"] },
                { label: "21 420", values: ["21 419", "21 421"] },
                { label: "59 001", values: ["59 000", "59 002"] },
                { label: "87 500", values: ["87 499", "87 501"] }
              ],
              expectedAnswers: {
                r0_c0: "40317", r0_c1: "40319",
                r1_c0: "21419", r1_c1: "21421",
                r2_c0: "59000", r2_c1: "59002",
                r3_c0: "87499", r3_c1: "87501"
              }
            }
          ]
        },
        {
          sessionTitle: "Tiết 2",
          exercises: [
            {
              id: "b1-t2-ex1",
              number: 1,
              rendererType: "fill_blank",
              prompt: "Điền dấu >, < hoặc = thích hợp vào chỗ chấm.",
              items: [
                { id: "a1", label: "a) 10 000 ... 9 999", answer: ">" },
                { id: "a2", label: "83 689 ... 83 700", answer: "<" },
                { id: "a3", label: "42 000 ... 41 999", answer: ">" },
                { id: "b1", label: "b) 7 452 ... 7 000 + 500 + 40 + 2", answer: "=" },
                { id: "b2", label: "68 704 ... 60 000 + 8 000 + 700 + 4", answer: "=" },
                { id: "b3", label: "90 990 ... 90 000 + 900 + 90", answer: "=" }
              ]
            },
            {
              id: "b1-t2-ex2",
              number: 2,
              rendererType: "mcq",
              prompt: "Khoanh vào chữ đặt trước câu trả lời đúng: Trong các số 41 678, 40 768, 39 999, 50 000. Số bé nhất là:",
              options: [
                { key: "A", text: "41 678" },
                { key: "B", text: "40 768" },
                { key: "C", text: "39 999" },
                { key: "D", text: "50 000" }
              ],
              answer: "C"
            },
            {
              id: "b1-t2-ex3",
              number: 3,
              rendererType: "fill_blank",
              prompt: "Số ? Điền số thích hợp vào chỗ chấm.",
              items: [
                { id: "a", label: "a) 8 397 = 8 000 + 300 + 90 + ...", answer: "7" },
                { id: "b", label: "b) 90 486 = 90 000 + ... + 80 + 6", answer: "400" },
                { id: "c", label: "c) 70 691 = 70 000 + 600 + ...", answer: "91" },
                { id: "d", label: "d) 45 203 = ... + 5 000 + 200 + 3", answer: "40000" }
              ]
            },
            {
              id: "b1-t2-ex4",
              number: 4,
              rendererType: "sequence_list",
              prompt: "Số liều vắc-xin Sởi tiêm được: Thứ Năm: 29 650; Thứ Sáu: 26 986; Thứ Bảy: 31 875; Chủ nhật: 32 008.",
              items: [
                { id: "most", label: "a1) Tiêm nhiều nhất vào ngày", answer: "Chủ nhật" },
                { id: "least", label: "a2) Tiêm ít nhất vào ngày", answer: "Thứ Sáu" },
                {
                  id: "order_days",
                  label: "b) Thứ tự từ nhiều nhất đến ít nhất (4 ngày)",
                  sequenceSlots: 4,
                  answer: ["Chủ nhật", "Thứ Bảy", "Thứ Năm", "Thứ Sáu"]
                }
              ]
            },
            {
              id: "b1-t2-ex5",
              number: 5,
              rendererType: "matchstick",
              prompt: "Các que tính xếp thành số 39 458 (hiển thị rõ các chữ số đang xếp, bỏ tranh nền).",
              visualData: {
                omitComplexBackground: true,
                digitsShown: [3, 9, 4, 5, 8],
                sticksPerDigit: [5, 6, 4, 5, 7],
                totalSticks: 27,
                note: "Số ban đầu: 39 458"
              },
              items: [
                { id: "max_1", label: "Chuyển chỗ 1 que tính được số lớn nhất có thể là", answer: "39958" },
                { id: "min_2", label: "Chuyển chỗ 2 que tính được số bé nhất có thể là", answer: "20458" }
              ]
            }
          ]
        }
      ]
    },
    {
      lessonId: "bai-2",
      lessonNumber: 2,
      title: "Ôn tập các phép tính trong phạm vi 100 000",
      sessions: [
        {
          sessionTitle: "Tiết 1",
          exercises: [
            {
              id: "b2-t1-ex1",
              number: 1,
              rendererType: "fill_blank",
              prompt: "Tính nhẩm.",
              items: [
                { id: "a1", label: "6 000 + 5 000 =", answer: "11000" },
                { id: "a2", label: "14 000 - 8 000 =", answer: "6000" },
                { id: "a3", label: "48 000 + 50 000 =", answer: "98000" },
                { id: "b1", label: "27 000 + 3 000 + 7 000 =", answer: "37000" },
                { id: "b2", label: "52 000 - 2 000 - 30 000 =", answer: "20000" },
                { id: "b3", label: "63 000 + 6 000 - 39 000 =", answer: "30000" }
              ]
            },
            {
              id: "b2-t1-ex2",
              number: 2,
              rendererType: "fill_blank",
              prompt: "Đặt tính rồi tính.",
              items: [
                { id: "a", label: "7 538 + 8 291 =", answer: "15829" },
                { id: "b", label: "47 356 + 34 472 =", answer: "81828" },
                { id: "c", label: "42 152 - 926 =", answer: "41226" },
                { id: "d", label: "83 690 - 35 402 =", answer: "48288" }
              ]
            },
            {
              id: "b2-t1-ex3",
              number: 3,
              rendererType: "fill_blank",
              prompt: "Tính giá trị của biểu thức.",
              items: [
                { id: "a", label: "a) 53 820 - (38 517 - 6 517) =", answer: "21820" },
                { id: "b", label: "b) 20 400 + 7 250 + 3 250 =", answer: "30900" }
              ]
            },
            {
              id: "b2-t1-ex4",
              number: 4,
              rendererType: "word_problem",
              prompt: "Giá một đôi dép là 56 000 đồng, giá một hộp bút ít hơn giá một đôi dép là 43 500 đồng. Mẹ mua cho Lan một đôi dép và một hộp bút. Hỏi mẹ phải trả cho người bán hàng bao nhiêu tiền?",
              items: [
                { id: "pen_price", label: "Giá một hộp bút", unitSuffix: "đồng", answer: "12500" },
                { id: "total_pay", label: "Số tiền mẹ phải trả", unitSuffix: "đồng", answer: "68500" }
              ]
            },
            {
              id: "b2-t1-ex5",
              number: 5,
              rendererType: "fill_blank",
              prompt: "Viết chữ số thích hợp vào ô trống (tìm kết quả phép tính còn thiếu).",
              items: [
                { id: "a", label: "a) Tổng ở cột (a) =", answer: "8667" },
                { id: "b", label: "b) Hiệu ở cột (b) =", answer: "48583" }
              ]
            }
          ]
        },
        {
          sessionTitle: "Tiết 2",
          exercises: [
            {
              id: "b2-t2-ex1",
              number: 1,
              rendererType: "fill_blank",
              prompt: "Tính kết quả các phép tính để nối các phép tính có cùng kết quả (20 000 × 2; 5 000 × 4; 6 000 × 5; 60 000 : 3; 80 000 : 2).",
              items: [
                { id: "m1", label: "20 000 × 2 và 80 000 : 2 đều bằng", answer: "40000" },
                { id: "m2", label: "5 000 × 4 và 60 000 : 3 đều bằng", answer: "20000" },
                { id: "m3", label: "6 000 × 5 bằng", answer: "30000" }
              ]
            },
            {
              id: "b2-t2-ex2",
              number: 2,
              rendererType: "fill_blank",
              prompt: "Đặt tính rồi tính.",
              items: [
                { id: "a", label: "6 152 × 4 =", answer: "24608" },
                { id: "b", label: "13 051 × 7 =", answer: "91357" },
                { id: "c", label: "42 516 : 6 =", answer: "7086" },
                { id: "d", label: "72 915 : 9 =", answer: "8101" }
              ]
            },
            {
              id: "b2-t2-ex3",
              number: 3,
              rendererType: "word_problem",
              prompt: "Có 5 xe ô tô, mỗi xe ô tô chở 3 800 kg muối lên miền núi. Dự kiến tất cả số muối đó được chia đều cho 8 xã. Hỏi mỗi xã sẽ nhận được bao nhiêu ki-lô-gam muối?",
              items: [
                { id: "total_salt", label: "Tổng số muối 5 xe chở", unitSuffix: "kg", answer: "19000" },
                { id: "per_commune", label: "Mỗi xã nhận được", unitSuffix: "kg", answer: "2375" }
              ]
            },
            {
              id: "b2-t2-ex4",
              number: 4,
              rendererType: "fill_blank",
              prompt: "Tính giá trị của biểu thức.",
              items: [
                { id: "a", label: "a) 24 000 : 6 × 5 =", answer: "20000" },
                { id: "b", label: "b) 20 219 × (32 : 8) =", answer: "80876" }
              ]
            },
            {
              id: "b2-t2-ex5",
              number: 5,
              rendererType: "fill_blank",
              prompt: "Viết chữ số thích hợp vào ô trống (8 007 × ... = 56 049).",
              items: [
                { id: "digit", label: "Chữ số thích hợp điền vào ô trống là", answer: "7" }
              ]
            }
          ]
        },
        {
          sessionTitle: "Tiết 3",
          exercises: [
            {
              id: "b2-t3-ex1a",
              number: 1,
              rendererType: "mcq",
              prompt: "a) Tổng của 46 583 và 7 360 là:",
              options: [
                { key: "A", text: "53 843" },
                { key: "B", text: "53 943" },
                { key: "C", text: "43 943" },
                { key: "D", text: "39 223" }
              ],
              answer: "B"
            },
            {
              id: "b2-t3-ex1b",
              number: 1,
              rendererType: "mcq",
              prompt: "b) Hiệu của 76 539 và 57 492 là:",
              options: [
                { key: "A", text: "19 047" },
                { key: "B", text: "29 147" },
                { key: "C", text: "19 147" },
                { key: "D", text: "19 074" }
              ],
              answer: "A"
            },
            {
              id: "b2-t3-ex1c",
              number: 1,
              rendererType: "mcq",
              prompt: "c) Tích của 18 106 và 5 là:",
              options: [
                { key: "A", text: "50 530" },
                { key: "B", text: "90 500" },
                { key: "C", text: "90 530" },
                { key: "D", text: "90 503" }
              ],
              answer: "C"
            },
            {
              id: "b2-t3-ex1d",
              number: 1,
              rendererType: "mcq",
              prompt: "d) Thực hiện phép tính 48 724 : 7 được:",
              options: [
                { key: "A", text: "Thương là 6 960 và số dư là 11." },
                { key: "B", text: "Thương là 696 và số dư là 4." },
                { key: "C", text: "Thương là 6 960 và số dư là 3." },
                { key: "D", text: "Thương là 6 960 và số dư là 4." }
              ],
              answer: "D"
            },
            {
              id: "b2-t3-ex2",
              number: 2,
              rendererType: "word_problem",
              prompt: "Ở một siêu thị sách, tháng Tám bán được 10 620 quyển sách. Số sách bán được trong tháng Chín giảm 3 lần so với tháng Tám. Hỏi tháng Chín siêu thị đó bán được bao nhiêu quyển sách?",
              items: [
                { id: "ans", label: "Số sách tháng Chín bán được", unitSuffix: "quyển sách", answer: "3540" }
              ]
            },
            {
              id: "b2-t3-ex3",
              number: 3,
              rendererType: "fill_blank",
              prompt: "Tính giá trị của biểu thức.",
              items: [
                { id: "a", label: "a) (49 600 - 25 300) : 9 =", answer: "2700" },
                { id: "b", label: "b) 59 360 + 4 050 × 8 =", answer: "91760" }
              ]
            },
            {
              id: "b2-t3-ex4",
              number: 4,
              rendererType: "word_problem",
              prompt: "Một cửa hàng xăng dầu nhập về 8 500 l dầu. Số lít xăng nhập về gấp 4 lần số lít dầu nhập về. Hỏi cửa hàng đó nhập về tất cả bao nhiêu lít dầu và xăng?",
              items: [
                { id: "gas", label: "Số lít xăng nhập về", unitSuffix: "l", answer: "34000" },
                { id: "total", label: "Tổng số lít dầu và xăng", unitSuffix: "l", answer: "42500" }
              ]
            },
            {
              id: "b2-t3-ex5",
              number: 5,
              rendererType: "fill_blank",
              prompt: "Tính nhẩm.",
              items: [
                { id: "a", label: "a) (46 000 - 40 000) × 5 =", answer: "30000" },
                { id: "b", label: "b) 9 000 + 42 000 : 6 =", answer: "16000" }
              ]
            }
          ]
        }
      ]
    },
    {
      lessonId: "bai-3",
      lessonNumber: 3,
      title: "Số chẵn, số lẻ",
      sessions: [
        {
          sessionTitle: "Tiết 1",
          exercises: [
            {
              id: "b3-t1-ex1",
              number: 1,
              rendererType: "sequence_list",
              prompt: "Phân loại các số: 129; 3 150; 5 108; 371; 943; 6 565; 6 496; 872; 1 134; 207.",
              items: [
                { id: "even", label: "Các số chẵn (4 số)", sequenceSlots: 4, answer: ["3150", "5108", "6496", "872"], allowAnyOrder: true },
                { id: "odd", label: "Các số lẻ (6 số)", sequenceSlots: 6, answer: ["129", "371", "943", "6565", "1134", "207"], allowAnyOrder: true }
              ]
            },
            {
              id: "b3-t1-ex2",
              number: 2,
              rendererType: "sequence_list",
              prompt: "Trên tia số từ 10 đến 22:",
              items: [
                { id: "even", label: "Các số chẵn (7 số)", sequenceSlots: 7, answer: ["10", "12", "14", "16", "18", "20", "22"] },
                { id: "odd", label: "Các số lẻ (6 số)", sequenceSlots: 6, answer: ["11", "13", "15", "17", "19", "21"] }
              ]
            },
            {
              id: "b3-t1-ex3",
              number: 3,
              rendererType: "fill_blank",
              prompt: "Viết số thích hợp vào chỗ chấm.",
              items: [
                { id: "even_cnt", label: "Từ 110 đến 131 có ... số chẵn", answer: "11" },
                { id: "odd_cnt", label: "Từ 110 đến 131 có ... số lẻ", answer: "11" }
              ]
            },
            {
              id: "b3-t1-ex4",
              number: 4,
              rendererType: "fill_blank",
              prompt: "Việt đếm các số cách đều 5 từ 0 đến 100 (0, 5, 10, ..., 100).",
              items: [
                { id: "even_cnt", label: "Số lượng số chẵn Việt đếm được là", answer: "11" },
                { id: "odd_cnt", label: "Số lượng số lẻ Việt đếm được là", answer: "10" }
              ]
            }
          ]
        },
        {
          sessionTitle: "Tiết 2",
          exercises: [
            {
              id: "b3-t2-ex1",
              number: 1,
              rendererType: "sequence_list",
              prompt: "Số ? Điền tiếp dãy số chẵn và dãy số lẻ.",
              items: [
                { id: "even", label: "a) Dãy số chẵn tiếp theo: 120; 122; ...; ...; 128; 130", sequenceSlots: 2, answer: ["124", "126"] },
                { id: "odd", label: "b) Dãy số lẻ tiếp theo: 121; 123; ...; ...; 129; 131", sequenceSlots: 3, answer: ["125", "127", "129"] }
              ]
            },
            {
              id: "b3-t2-ex2",
              number: 2,
              rendererType: "visual_diagram",
              prompt: "Sơ đồ đường bay của ong đến các bông hoa (bỏ tranh nền, hiện rõ các nhánh số).",
              visualData: {
                omitComplexIllustration: true,
                segments: [
                  { label: "Nhánh trên (2 107 - lẻ)", value: "361 (lẻ) -> Hoa A; 6 408 (chẵn) -> Hoa B", unit: "" },
                  { label: "Nhánh dưới (4 210 - chẵn)", value: "1 965 (lẻ) -> Hoa C; 1 954 (chẵn) -> Hoa D", unit: "" }
                ]
              },
              items: [
                { id: "a", label: "a) Ghi các số chẵn (4 210 rồi 1 954) -> Hoa", answer: "D" },
                { id: "b", label: "b) Ghi các số lẻ (2 107 rồi 361) -> Hoa", answer: "A" },
                { id: "c", label: "c) Ghi số chẵn rồi số lẻ (4 210 rồi 1 965) -> Hoa", answer: "C" },
                { id: "d", label: "d) Ghi số lẻ rồi số chẵn (2 107 rồi 6 408) -> Hoa", answer: "B" }
              ]
            },
            {
              id: "b3-t2-ex3",
              number: 3,
              rendererType: "fill_blank",
              prompt: "Số chẵn liên tiếp và số lẻ liên tiếp.",
              items: [
                { id: "even_step", label: "a1) Hai số chẵn liên tiếp hơn kém nhau ... đơn vị", answer: "2" },
                { id: "odd_step", label: "a2) Hai số lẻ liên tiếp hơn kém nhau ... đơn vị", answer: "2" },
                { id: "b_even", label: "b1) Ba số chẵn liên tiếp từ 112 là: 112, ...", sequenceSlots: 2, answer: ["114", "116"] },
                { id: "b_odd", label: "b2) Ba số lẻ liên tiếp từ 261 là: 261, ...", sequenceSlots: 2, answer: ["263", "265"] }
              ]
            },
            {
              id: "b3-t2-ex4",
              number: 4,
              rendererType: "sequence_list",
              prompt: "Từ ba thẻ số 9, 3, 0 lập các số có ba chữ số khác nhau.",
              items: [
                { id: "odd_3", label: "Các số lẻ có 3 chữ số (4 số)", sequenceSlots: 4, answer: ["309", "903", "390", "930"], allowAnyOrder: true },
                { id: "even_3", label: "Các số chẵn có 3 chữ số (2 số)", sequenceSlots: 2, answer: ["390", "930"], allowAnyOrder: true }
              ]
            }
          ]
        }
      ]
    },
    {
      lessonId: "bai-4",
      lessonNumber: 4,
      title: "Biểu thức chứa chữ",
      sessions: [
        {
          sessionTitle: "Tiết 1",
          exercises: [
            {
              id: "b4-t1-ex1",
              number: 1,
              rendererType: "fill_blank",
              prompt: "Tính giá trị của biểu thức.",
              items: [
                { id: "a", label: "a) 20 × (a + 6) với a = 3 →", answer: "180" },
                { id: "b", label: "b) 120 - 72 : b với b = 6 →", answer: "108" }
              ]
            },
            {
              id: "b4-t1-ex2",
              number: 2,
              rendererType: "fill_blank",
              prompt: "Chu vi hình vuông: P = a × 4.",
              items: [
                { id: "a", label: "a) Với a = 6 m, P =", unitSuffix: "m", answer: "24" },
                { id: "b", label: "b) Với a = 7 dm, P =", unitSuffix: "dm", answer: "28" }
              ]
            },
            {
              id: "b4-t1-ex3",
              number: 3,
              rendererType: "mcq",
              prompt: "b) Với giá trị nào của a trong các giá trị 1, 3, 8, 4 thì biểu thức 35 + 5 × a có giá trị lớn nhất?",
              options: [
                { key: "A", text: "a = 1" },
                { key: "B", text: "a = 3" },
                { key: "C", text: "a = 8" },
                { key: "D", text: "a = 4" }
              ],
              answer: "C"
            }
          ]
        },
        {
          sessionTitle: "Tiết 2",
          exercises: [
            {
              id: "b4-t2-ex1",
              number: 1,
              rendererType: "table",
              prompt: "Chu vi hình chữ nhật P = (a + b) × 2. Tính chu vi mảnh đất theo kích thước trong bảng.",
              headers: ["Chiều dài (m)", "Chiều rộng (m)", "Chu vi mảnh đất (m)"],
              rows: [
                { label: "16 m | 9 m", values: ["50"] },
                { label: "42 m | 29 m", values: ["142"] },
                { label: "75 m | 50 m", values: ["250"] }
              ],
              expectedAnswers: {
                col_0: "50",
                col_1: "142",
                col_2: "250"
              }
            },
            {
              id: "b4-t2-ex2",
              number: 2,
              rendererType: "fill_blank",
              prompt: "Tính giá trị của biểu thức.",
              items: [
                { id: "a", label: "a) a + b : 2 với a = 34, b = 16 →", answer: "42" },
                { id: "b", label: "b) (a + b) × 2 với a = 28, b = 42 →", answer: "140" }
              ]
            },
            {
              id: "b4-t2-ex3",
              number: 3,
              rendererType: "visual_diagram",
              prompt: "Độ dài quãng đường ABCD tính theo S = m + n + p; biết CD gấp 2 lần AB, m = 5 km, n = 8 km (bỏ tranh nền, hiện rõ kích thước).",
              visualData: {
                omitComplexIllustration: true,
                segments: [
                  { label: "AB (m)", value: 5, unit: "km" },
                  { label: "BC (n)", value: 8, unit: "km" },
                  { label: "CD (p = 2 × AB)", value: 10, unit: "km" }
                ]
              },
              items: [
                { id: "p_val", label: "Độ dài đoạn CD (p)", unitSuffix: "km", answer: "10" },
                { id: "s_val", label: "Độ dài quãng đường ABCD (S)", unitSuffix: "km", answer: "23" }
              ]
            },
            {
              id: "b4-t2-ex4",
              number: 4,
              rendererType: "mcq",
              prompt: "Với giá trị nào của m dưới đây thì biểu thức 12 : (3 - m) có giá trị bé nhất? (12 : 1 = 12; 12 : 2 = 6; 12 : 3 = 4)",
              options: [
                { key: "A", text: "m = 2" },
                { key: "B", text: "m = 1" },
                { key: "C", text: "m = 0" }
              ],
              answer: "C"
            }
          ]
        },
        {
          sessionTitle: "Tiết 3",
          exercises: [
            {
              id: "b4-t3-ex1",
              number: 1,
              rendererType: "fill_blank",
              prompt: "Chu vi hình tam giác P = a + b + c.",
              items: [
                { id: "a", label: "a) Với a = 62 cm, b = 75 cm, c = 81 cm → P =", unitSuffix: "cm", answer: "218" },
                { id: "b", label: "b) Với a = 50 dm, b = 61 dm, c = 72 dm → P =", unitSuffix: "dm", answer: "183" }
              ]
            },
            {
              id: "b4-t3-ex2",
              number: 2,
              rendererType: "fill_blank",
              prompt: "Đ, S? So sánh các biểu thức với (A) = m - (n - p), (B) = m × (n - p), (C) = m × n - m × p, (D) = m - n + p.",
              items: [
                { id: "a", label: "a) (A) = (B) (Đ/S)", answer: "S" },
                { id: "b", label: "b) (A) = (C) (Đ/S)", answer: "S" },
                { id: "c", label: "c) (A) = (D) (Đ/S)", answer: "Đ" }
              ]
            },
            {
              id: "b4-t3-ex3",
              number: 3,
              rendererType: "fill_blank",
              prompt: "Tính giá trị từng biểu thức ứng với các quả bưởi.",
              items: [
                { id: "e1", label: "a + b (với a = 8, b = 6) =", answer: "14" },
                { id: "e2", label: "a × 4 (với a = 7) =", answer: "28" },
                { id: "e3", label: "(m - 3) × 9 (với m = 8) =", answer: "45" },
                { id: "e4", label: "a × 2 + b × 2 (với a = 7, b = 3) =", answer: "20" },
                { id: "e5", label: "a × a (với a = 5) =", answer: "25" },
                { id: "e6", label: "a + b + c (với a = 15, b = 6, c = 7) =", answer: "28" }
              ]
            }
          ]
        }
      ]
    },
    {
      lessonId: "bai-5",
      lessonNumber: 5,
      title: "Giải bài toán có ba bước tính",
      sessions: [
        {
          sessionTitle: "Tiết 1",
          exercises: [
            {
              id: "b5-t1-ex1",
              number: 1,
              rendererType: "word_problem",
              prompt: "Mai mua 9 bông hoa hồng, mỗi bông 6 000 đồng và 2 bó hoa cúc, mỗi bó 30 000 đồng. Hỏi Mai phải trả tất cả bao nhiêu tiền?",
              items: [
                { id: "rose", label: "Tiền 9 bông hoa hồng", unitSuffix: "đồng", answer: "54000" },
                { id: "mum", label: "Tiền 2 bó hoa cúc", unitSuffix: "đồng", answer: "60000" },
                { id: "total", label: "Tổng số tiền Mai phải trả", unitSuffix: "đồng", answer: "114000" }
              ]
            },
            {
              id: "b5-t1-ex2",
              number: 2,
              rendererType: "word_problem",
              prompt: "Chia 48 cái bánh nướng vào các hộp, mỗi hộp 4 cái và 28 cái bánh dẻo vào các hộp, mỗi hộp 2 cái. Số hộp nào nhiều hơn và nhiều hơn bao nhiêu hộp?",
              items: [
                { id: "baked_box", label: "Số hộp bánh nướng", unitSuffix: "hộp", answer: "12" },
                { id: "sticky_box", label: "Số hộp bánh dẻo", unitSuffix: "hộp", answer: "14" },
                { id: "diff", label: "Bánh dẻo nhiều hơn bánh nướng", unitSuffix: "hộp", answer: "2" }
              ]
            },
            {
              id: "b5-t1-ex3",
              number: 3,
              rendererType: "word_problem",
              prompt: "Tính chu vi hình tam giác ABC, biết AB = 15 cm, cạnh AC dài gấp 2 lần cạnh AB, cạnh AB ngắn hơn cạnh BC là 10 cm.",
              items: [
                { id: "ac", label: "Độ dài cạnh AC", unitSuffix: "cm", answer: "30" },
                { id: "bc", label: "Độ dài cạnh BC", unitSuffix: "cm", answer: "25" },
                { id: "peri", label: "Chu vi hình tam giác ABC", unitSuffix: "cm", answer: "70" }
              ]
            }
          ]
        },
        {
          sessionTitle: "Tiết 2",
          exercises: [
            {
              id: "b5-t2-ex1",
              number: 1,
              rendererType: "word_problem",
              prompt: "Đàn vịt thứ nhất có 1 500 con. Đàn vịt thứ hai nhiều hơn đàn thứ nhất 400 con. Đàn vịt thứ ba ít hơn đàn thứ hai 300 con. Hỏi cả ba đàn vịt có bao nhiêu con?",
              items: [
                { id: "f2", label: "Đàn vịt thứ hai", unitSuffix: "con", answer: "1900" },
                { id: "f3", label: "Đàn vịt thứ ba", unitSuffix: "con", answer: "1600" },
                { id: "total", label: "Cả ba đàn vịt", unitSuffix: "con", answer: "5000" }
              ]
            },
            {
              id: "b5-t2-ex2",
              number: 2,
              rendererType: "word_problem",
              prompt: "Cửa hàng có 350 m vải hoa. Lần thứ nhất bán 75 m, lần thứ hai bán gấp đôi lần thứ nhất, lần thứ ba bán nốt phần còn lại. Hỏi lần thứ ba bán bao nhiêu mét vải hoa?",
              items: [
                { id: "l2", label: "Lần thứ hai bán được", unitSuffix: "m", answer: "150" },
                { id: "l3", label: "Lần thứ ba bán được", unitSuffix: "m", answer: "125" }
              ]
            },
            {
              id: "b5-t2-ex3",
              number: 3,
              rendererType: "visual_diagram",
              prompt: "Sơ đồ đoạn thẳng: Ngỗng có 18 con, Vịt gấp 3 lần Ngỗng (54 con), Gà nhiều hơn Vịt 15 con (69 con) (bỏ tranh nền, giữ số liệu).",
              visualData: {
                omitComplexIllustration: true,
                segments: [
                  { label: "Ngỗng", value: 18, unit: "con" },
                  { label: "Vịt (3 × 18)", value: 54, unit: "con" },
                  { label: "Gà (54 + 15)", value: 69, unit: "con" }
                ]
              },
              items: [
                { id: "duck", label: "Số vịt", unitSuffix: "con", answer: "54" },
                { id: "chicken", label: "Số gà", unitSuffix: "con", answer: "69" },
                { id: "total", label: "Tổng số ngỗng, vịt, gà", unitSuffix: "con", answer: "141" }
              ]
            },
            {
              id: "b5-t2-ex4",
              number: 4,
              rendererType: "word_problem",
              prompt: "Ngày thứ Sáu bán 12 máy tính, ngày thứ Bảy bán nhiều hơn ngày thứ Sáu 5 máy tính, ngày Chủ nhật bán nhiều hơn ngày thứ Bảy 10 máy tính. Hỏi ngày Chủ nhật bán được bao nhiêu máy tính?",
              items: [
                { id: "sat", label: "Ngày thứ Bảy bán được", unitSuffix: "máy tính", answer: "17" },
                { id: "sun", label: "Ngày Chủ nhật bán được", unitSuffix: "máy tính", answer: "27" }
              ]
            }
          ]
        }
      ]
    },
    {
      lessonId: "bai-6",
      lessonNumber: 6,
      title: "Luyện tập chung",
      sessions: [
        {
          sessionTitle: "Tiết 1",
          exercises: [
            {
              id: "b6-t1-ex1",
              number: 1,
              rendererType: "sequence_list",
              prompt: "Cho các số: 63 968; 57 379; 56 949; 65 607.",
              items: [
                { id: "even", label: "a1) Số chẵn", answer: "63968" },
                { id: "odd", label: "a2) Các số lẻ (3 số)", sequenceSlots: 3, answer: ["57379", "56949", "65607"], allowAnyOrder: true },
                { id: "desc", label: "b) Từ lớn đến bé (4 số)", sequenceSlots: 4, answer: ["65607", "63968", "57379", "56949"] },
                { id: "rnd_min", label: "c) Làm tròn số bé nhất (56 949) đến hàng trăm", answer: "56900" },
                { id: "rnd_max", label: "d) Làm tròn số lớn nhất (65 607) đến hàng nghìn", answer: "66000" }
              ]
            },
            {
              id: "b6-t1-ex2",
              number: 2,
              rendererType: "fill_blank",
              prompt: "Đặt tính rồi tính.",
              items: [
                { id: "a", label: "53 746 - 6 352 =", answer: "47394" },
                { id: "b", label: "48 207 + 39 568 =", answer: "87775" },
                { id: "c", label: "9 014 × 6 =", answer: "54084" },
                { id: "d", label: "67 219 : 8 =", answer: "8402" }
              ]
            },
            {
              id: "b6-t1-ex3a",
              number: 3,
              rendererType: "mcq",
              prompt: "a) Biểu thức nào có giá trị lớn nhất? (A: 70 000; B: 88 000; C: 81 000)",
              options: [
                { key: "A", text: "30 000 + 20 000 × 2" },
                { key: "B", text: "8 000 × 6 + 40 000" },
                { key: "C", text: "60 000 + 3 000 × 7" }
              ],
              answer: "B"
            },
            {
              id: "b6-t1-ex3b",
              number: 3,
              rendererType: "mcq",
              prompt: "b) Biểu thức nào có giá trị bé nhất? (A: 60 000; B: 32 000; C: 27 000)",
              options: [
                { key: "A", text: "90 000 - 6 000 × 5" },
                { key: "B", text: "2 000 + 90 000 : 3" },
                { key: "C", text: "56 000 : 8 + 20 000" }
              ],
              answer: "C"
            },
            {
              id: "b6-t1-ex4",
              number: 4,
              rendererType: "word_problem",
              prompt: "Trận đấu bóng đá có 25 827 khán giả, trong đó có 19 473 khán giả nam. Hỏi số khán giả nữ ít hơn số khán giả nam bao nhiêu người?",
              items: [
                { id: "female", label: "Số khán giả nữ", unitSuffix: "người", answer: "6354" },
                { id: "diff", label: "Khán giả nữ ít hơn khán giả nam", unitSuffix: "người", answer: "13119" }
              ]
            },
            {
              id: "b6-t1-ex5",
              number: 5,
              rendererType: "fill_blank",
              prompt: "Tính giá trị của biểu thức.",
              items: [
                { id: "a", label: "a) 32 750 - 27 750 : 5 =", answer: "27200" },
                { id: "b", label: "b) 3 653 + 5 103 × 9 =", answer: "49580" }
              ]
            }
          ]
        },
        {
          sessionTitle: "Tiết 2",
          exercises: [
            {
              id: "b6-t2-ex1",
              number: 1,
              rendererType: "fill_blank",
              prompt: "Đặt tính rồi tính.",
              items: [
                { id: "a", label: "a) 13 107 × 9 =", answer: "117963" },
                { id: "b", label: "b) Thương của 61 237 : 7 là", answer: "8748" }
              ]
            },
            {
              id: "b6-t2-ex2",
              number: 2,
              rendererType: "fill_blank",
              prompt: "Tính giá trị của biểu thức.",
              items: [
                { id: "a", label: "a) a + b - 457 với a = 643, b = 96 →", answer: "282" },
                { id: "b", label: "b) 1 304 × m : n với m = 7, n = 8 →", answer: "1141" }
              ]
            },
            {
              id: "b6-t2-ex3",
              number: 3,
              rendererType: "word_problem",
              prompt: "Việt mua 8 quyển vở (mỗi quyển 6 500 đồng) và 1 quyển truyện (18 000 đồng). Việt đưa tờ 100 000 đồng. Hỏi cô bán hàng trả lại Việt bao nhiêu tiền?",
              items: [
                { id: "spent", label: "Tổng tiền mua vở và truyện", unitSuffix: "đồng", answer: "70000" },
                { id: "change", label: "Tiền trả lại Việt", unitSuffix: "đồng", answer: "30000" }
              ]
            },
            {
              id: "b6-t2-ex4",
              number: 4,
              rendererType: "fill_blank",
              prompt: "Tính giá trị của biểu thức.",
              items: [
                { id: "a", label: "a) (13 528 - 7 425) × 5 =", answer: "30515" },
                { id: "b", label: "b) 18 463 + 7 520 + 4 380 =", answer: "30363" }
              ]
            },
            {
              id: "b6-t2-ex5",
              number: 5,
              rendererType: "fill_blank",
              prompt: "Tuổi chị Lan là số lẻ bé nhất có hai chữ số khác nhau.",
              items: [
                { id: "age", label: "Năm nay chị Lan", unitSuffix: "tuổi", answer: "13" }
              ]
            }
          ]
        }
      ]
    },
    {
      lessonId: "bai-7",
      lessonNumber: 7,
      title: "Đo góc, đơn vị đo góc",
      sessions: [
        {
          sessionTitle: "Tiết 1",
          exercises: [
            {
              id: "b7-t1-ex1",
              number: 1,
              rendererType: "visual_diagram",
              prompt: "Quan sát thước đo góc (bỏ hình nền trang trí, giữ rõ số đo các góc trên thước).",
              visualData: {
                omitComplexIllustration: true,
                segments: [
                  { label: "Góc đỉnh O; cạnh OA, OB", value: 70, unit: "°" },
                  { label: "Góc đỉnh O; cạnh OC, OD", value: 90, unit: "°" },
                  { label: "Góc đỉnh O; cạnh OE, OG", value: 120, unit: "°" },
                  { label: "Góc đỉnh O; cạnh OM, ON", value: 180, unit: "°" }
                ]
              },
              items: [
                { id: "ab", label: "Góc đỉnh O; cạnh OA, OB bằng", unitSuffix: "°", answer: "70" },
                { id: "cd", label: "Góc đỉnh O; cạnh OC, OD bằng", unitSuffix: "°", answer: "90" },
                { id: "eg", label: "Góc đỉnh O; cạnh OE, OG bằng", unitSuffix: "°", answer: "120" },
                { id: "mn", label: "Góc đỉnh O; cạnh OM, ON bằng", unitSuffix: "°", answer: "180" }
              ]
            },
            {
              id: "b7-t1-ex2",
              number: 2,
              rendererType: "visual_diagram",
              prompt: "Quan sát hình vẽ (bỏ tranh nền cột cờ/sông nước, giữ rõ đỉnh và số đo góc: N = 45°, H = 90°, C = 36°, D = 52°).",
              visualData: {
                omitComplexIllustration: true,
                segments: [
                  { label: "Góc đỉnh N; cạnh NM, NH", value: 45, unit: "°" },
                  { label: "Góc đỉnh H; cạnh HM, HN", value: 90, unit: "°" },
                  { label: "Góc đỉnh C; cạnh CA, CB", value: 36, unit: "°" },
                  { label: "Góc đỉnh D; cạnh DA, DB", value: 52, unit: "°" }
                ]
              },
              items: [
                { id: "n", label: "a1) Góc đỉnh N; cạnh NM, NH bằng", unitSuffix: "°", answer: "45" },
                { id: "h", label: "a2) Góc đỉnh H; cạnh HM, HN bằng", unitSuffix: "°", answer: "90" },
                { id: "c", label: "a3) Góc đỉnh C; cạnh CA, CB bằng", unitSuffix: "°", answer: "36" },
                { id: "d", label: "a4) Góc đỉnh D; cạnh DA, DB bằng", unitSuffix: "°", answer: "52" },
                { id: "min_v", label: "b) Góc có số đo bé nhất là góc đỉnh", answer: "C" }
              ]
            }
          ]
        },
        {
          sessionTitle: "Tiết 2",
          exercises: [
            {
              id: "b7-t2-ex1",
              number: 1,
              rendererType: "visual_diagram",
              prompt: "Viết số đo các góc của tứ giác ABCD (bỏ tranh trang trí, giữ rõ số đo: A = 120°, B = 90°, C = 60°, D = 90°).",
              visualData: {
                omitComplexIllustration: true,
                segments: [
                  { label: "Góc đỉnh A", value: 120, unit: "°" },
                  { label: "Góc đỉnh B", value: 90, unit: "°" },
                  { label: "Góc đỉnh C", value: 60, unit: "°" },
                  { label: "Góc đỉnh D", value: 90, unit: "°" }
                ]
              },
              items: [
                { id: "a", label: "Góc đỉnh A; cạnh AB, AD", unitSuffix: "°", answer: "120" },
                { id: "b", label: "Góc đỉnh B; cạnh BA, BC", unitSuffix: "°", answer: "90" },
                { id: "c", label: "Góc đỉnh C; cạnh CB, CD", unitSuffix: "°", answer: "60" },
                { id: "d", label: "Góc đỉnh D; cạnh DA, DC", unitSuffix: "°", answer: "90" }
              ]
            },
            {
              id: "b7-t2-ex2",
              number: 2,
              rendererType: "visual_diagram",
              prompt: "Đo các góc của tam giác ABC (đỉnh A = 120°, đỉnh B = 30°, đỉnh C = 30°).",
              visualData: {
                omitComplexIllustration: true,
                segments: [
                  { label: "Góc đỉnh A; cạnh AB, AC", value: 120, unit: "°" },
                  { label: "Góc đỉnh B; cạnh BA, BC", value: 30, unit: "°" },
                  { label: "Góc đỉnh C; cạnh CA, CB", value: 30, unit: "°" }
                ]
              },
              items: [
                { id: "a", label: "Góc đỉnh A; cạnh AB, AC bằng", unitSuffix: "°", answer: "120" },
                { id: "b", label: "Góc đỉnh B; cạnh BA, BC bằng", unitSuffix: "°", answer: "30" },
                { id: "c", label: "Góc đỉnh C; cạnh CA, CB bằng", unitSuffix: "°", answer: "30" }
              ]
            },
            {
              id: "b7-t2-ex3",
              number: 3,
              rendererType: "visual_diagram",
              prompt: "Góc tạo bởi hai kim đồng hồ A (3 giờ: 90°), B (2 giờ: 60°), C (4 giờ: 120°), D (6 giờ: 180°).",
              visualData: {
                omitComplexIllustration: true,
                segments: [
                  { label: "Đồng hồ A (3 giờ)", value: 90, unit: "°" },
                  { label: "Đồng hồ B (2 giờ)", value: 60, unit: "°" },
                  { label: "Đồng hồ C (4 giờ)", value: 120, unit: "°" },
                  { label: "Đồng hồ D (6 giờ)", value: 180, unit: "°" }
                ]
              },
              items: [
                { id: "a", label: "a1) Đồng hồ A tạo ra góc", unitSuffix: "°", answer: "90" },
                { id: "b", label: "a2) Đồng hồ B tạo ra góc", unitSuffix: "°", answer: "60" },
                { id: "c", label: "a3) Đồng hồ C tạo ra góc", unitSuffix: "°", answer: "120" },
                { id: "d", label: "a4) Đồng hồ D tạo ra góc", unitSuffix: "°", answer: "180" },
                { id: "max_clock", label: "b) Đồng hồ có góc số đo lớn nhất là", answer: "D" }
              ]
            }
          ]
        }
      ]
    },
    {
      lessonId: "bai-8",
      lessonNumber: 8,
      title: "Góc nhọn, góc tù, góc bẹt",
      sessions: [
        {
          sessionTitle: "Tiết 1",
          exercises: [
            {
              id: "b8-t1-ex1",
              number: 1,
              rendererType: "fill_blank",
              prompt: "Viết tên loại góc (góc nhọn, góc vuông, góc tù, góc bẹt) thích hợp vào chỗ chấm.",
              items: [
                { id: "g1", label: "Góc đỉnh G; cạnh GT, GQ (mũi tên/đầu nhọn) là", answer: "góc nhọn" },
                { id: "g2", label: "Góc đỉnh C; cạnh CA, CB là", answer: "góc vuông" },
                { id: "g3", label: "Góc đỉnh H; cạnh HI, HK là", answer: "góc bẹt" }
              ]
            },
            {
              id: "b8-t1-ex2",
              number: 2,
              rendererType: "fill_blank",
              prompt: "Hai mũi tàu: tàu A có mũi là góc tù, tàu B có mũi là góc nhọn.",
              items: [
                { id: "obtuse_ship", label: "Con tàu có mũi là góc tù ghi chữ", answer: "A" },
                { id: "acute_ship", label: "Con tàu có mũi là góc nhọn ghi chữ", answer: "B" }
              ]
            },
            {
              id: "b8-t1-ex3",
              number: 3,
              rendererType: "visual_diagram",
              prompt: "Chiếc bánh tròn cắt 3 miếng quanh tâm H (bỏ tranh nền, hiện góc ở đỉnh H: YHP là góc bẹt 180°, YHD là góc tù, DHP là góc nhọn).",
              visualData: {
                omitComplexIllustration: true,
                segments: [
                  { label: "Góc đỉnh H tạo bởi hai tia HY và HP", value: "góc bẹt", unit: "" },
                  { label: "Góc đỉnh H phía trên (DHY)", value: "góc tù", unit: "" },
                  { label: "Góc đỉnh H phía dưới (DHP)", value: "góc nhọn", unit: "" }
                ]
              },
              items: [
                { id: "linh_angle", label: "Miếng bánh Linh lấy có góc ở đỉnh H không phải góc nhọn và không lớn nhất là", answer: "góc tù" }
              ]
            },
            {
              id: "b8-t1-ex4",
              number: 4,
              rendererType: "visual_diagram",
              prompt: "Tứ giác SDGL có 2 góc vuông ở đỉnh D và đỉnh L; tứ giác THPN có 2 góc nhọn và 2 góc tù.",
              visualData: {
                omitComplexIllustration: true,
                segments: [
                  { label: "Tứ giác SDGL", value: "2 góc vuông (đỉnh D, đỉnh L), 1 góc nhọn, 1 góc tù", unit: "" },
                  { label: "Tứ giác THPN", value: "2 góc nhọn, 2 góc tù", unit: "" }
                ]
              },
              items: [
                { id: "q1", label: "Hình tứ giác có 2 góc nhọn và 2 góc tù là", answer: "THPN" },
                { id: "q2", label: "Hình tứ giác có 2 góc vuông là", answer: "SDGL" }
              ]
            }
          ]
        },
        {
          sessionTitle: "Tiết 2",
          exercises: [
            {
              id: "b8-t2-ex1",
              number: 1,
              rendererType: "fill_blank",
              prompt: "Phân loại các góc trên hình vẽ.",
              items: [
                { id: "acute", label: "Góc nhọn", answer: "góc nhọn" },
                { id: "obtuse", label: "Góc tù", answer: "góc tù" },
                { id: "straight", label: "Góc bẹt", answer: "góc bẹt" },
                { id: "right", label: "Góc vuông", answer: "góc vuông" }
              ]
            },
            {
              id: "b8-t2-ex2",
              number: 2,
              rendererType: "visual_diagram",
              prompt: "Đếm số góc trên hình (bỏ tranh nền trang trí, giữ rõ số lượng góc từng loại: 3 góc vuông, 3 góc nhọn, 2 góc tù).",
              visualData: {
                omitComplexIllustration: true,
                segments: [
                  { label: "Góc vuông", value: 3, unit: "góc" },
                  { label: "Góc nhọn", value: 3, unit: "góc" },
                  { label: "Góc tù", value: 2, unit: "góc" }
                ]
              },
              items: [
                { id: "right_cnt", label: "Số góc vuông", answer: "3" },
                { id: "acute_cnt", label: "Số góc nhọn", answer: "3" },
                { id: "obtuse_cnt", label: "Số góc tù", answer: "2" }
              ]
            },
            {
              id: "b8-t2-ex3",
              number: 3,
              rendererType: "fill_blank",
              prompt: "Quan sát các mặt đồng hồ: lúc 1 giờ (góc nhọn), lúc 3 giờ (góc vuông), lúc 4 giờ (góc tù), lúc 6 giờ (góc bẹt).",
              items: [
                { id: "t1", label: "Lúc ... giờ kim giờ và kim phút tạo góc nhọn", answer: "1" },
                { id: "t2", label: "Lúc ... giờ kim giờ và kim phút tạo góc tù", answer: "4" },
                { id: "t3", label: "Lúc ... giờ kim giờ và kim phút tạo góc bẹt", answer: "6" }
              ]
            },
            {
              id: "b8-t2-ex4",
              number: 4,
              rendererType: "fill_blank",
              prompt: "Miệng hộp có dạng các hình tứ giác: hình có nhiều góc nhọn nhất và hình có đủ góc vuông, góc tù, góc nhọn.",
              items: [
                { id: "most_acute", label: "a) Hình tứ giác có nhiều góc nhọn nhất là hình", answer: "A" },
                { id: "all_types", label: "b) Hình có cả góc vuông, góc tù và góc nhọn là hình", answer: "D" }
              ]
            },
            {
              id: "b8-t2-ex5",
              number: 5,
              rendererType: "mcq",
              prompt: "Ở ngã tư: đường đi đến vương quốc Rồng thẳng đứng từ dưới lên; đường đi đến vương quốc Bếp Sắt thẳng đứng từ trên xuống (tạo góc bẹt); đường đi sang trái là Suối Ếch (tạo góc vuông); đường chéo xuống phải là Hoa Đỏ (tạo góc tù với đường Rồng). Em út đi theo đường không tạo góc bẹt hay góc nhọn với Rồng, vậy em út đi đến vương quốc nào?",
              options: [
                { key: "A", text: "Suối Éch" },
                { key: "B", text: "Bếp Sắt" },
                { key: "C", text: "Hoa Đỏ" }
              ],
              answer: "C"
            }
          ]
        },
        {
          sessionTitle: "Tiết 3",
          exercises: [
            {
              id: "b8-t3-ex1",
              number: 1,
              rendererType: "fill_blank",
              prompt: "Tìm đỉnh của góc tù, góc nhọn, góc bẹt trên hình.",
              items: [
                { id: "obtuse_v", label: "Đỉnh của góc tù là", answer: "E" },
                { id: "acute_v", label: "Đỉnh của góc nhọn là", answer: "C" },
                { id: "straight_v", label: "Đỉnh của góc bẹt là", answer: "A" }
              ]
            },
            {
              id: "b8-t3-ex2",
              number: 2,
              rendererType: "visual_diagram",
              prompt: "Đếm số góc trên hình (bỏ tranh nền, giữ rõ số lượng: 1 góc nhọn, 2 góc vuông, 3 góc tù).",
              visualData: {
                omitComplexIllustration: true,
                segments: [
                  { label: "Góc nhọn", value: 1, unit: "góc" },
                  { label: "Góc vuông", value: 2, unit: "góc" },
                  { label: "Góc tù", value: 3, unit: "góc" }
                ]
              },
              items: [
                { id: "acute_cnt", label: "Số góc nhọn", answer: "1" },
                { id: "right_cnt", label: "Số góc vuông", answer: "2" },
                { id: "obtuse_cnt", label: "Số góc tù", answer: "3" }
              ]
            },
            {
              id: "b8-t3-ex4",
              number: 4,
              rendererType: "matchstick",
              prompt: "Gấp tờ giấy hình vuông theo 5 bước (hiển thị rõ các cạnh và góc ở các đỉnh sau bước 5).",
              visualData: {
                omitComplexBackground: true,
                digitsShown: [4],
                sticksPerDigit: [4],
                totalSticks: 4,
                note: "Hình thu được sau bước 5 có 2 góc vuông và 2 góc tù"
              },
              items: [
                { id: "right_angles", label: "Số góc vuông", answer: "2" },
                { id: "obtuse_angles", label: "Số góc tù", answer: "2" }
              ]
            },
            {
              id: "b8-t3-ex5",
              number: 5,
              rendererType: "mcq",
              prompt: "Hai bạn đứng dựa lưng vào nhau rồi mỗi bạn đi thẳng về phía trước. Góc tạo bởi hai đoạn thẳng đó là góc gì?",
              options: [
                { key: "A", text: "Góc nhọn" },
                { key: "B", text: "Góc vuông" },
                { key: "C", text: "Góc tù" },
                { key: "D", text: "Góc bẹt" }
              ],
              answer: "D"
            }
          ]
        }
      ]
    }
  ];

  globalScope.SMART_GRADER = SMART_GRADER;
  globalScope.BATCH_1_LESSONS = BATCH_1_LESSONS;
  globalScope.LESSONS_K1 = BATCH_1_LESSONS;
  globalScope.LESSONS = BATCH_1_LESSONS;
})(typeof globalThis !== "undefined" ? globalThis : window);
