/**
 * batch-1.js
 * Dữ liệu đầy đủ Vở bài tập Toán 4 - Tập 1 (Kết nối tri thức với cuộc sống)
 * Phạm vi: Bài 1 đến Bài 8
 * Tương thích cả <script src="batch-1.js"> thường và ES Module.
 */

(function (globalScope) {
  "use strict";

  const DISPLAY_CAPABILITIES = {
    version: "1.0.0",
    rendererTypes: [
      "fill_blank",
      "sequence_list",
      "mcq",
      "true_false",
      "matching",
      "table",
      "word_problem",
      "matchstick",
      "visual_diagram"
    ],
    resolveRenderer(type) {
      if (!type || !this.rendererTypes.includes(type)) {
        return {
          renderer: "fill_blank",
          fallbackUsed: true,
          omitComplexIllustration: true,
          showNumbersClearly: true
        };
      }
      return {
        renderer: type,
        fallbackUsed: false,
        omitComplexIllustration: true,
        showNumbersClearly: true
      };
    },
    validateLessons(lessons) {
      const issues = [];
      for (const lesson of lessons || []) {
        if (!Array.isArray(lesson.sessions) || lesson.sessions.length === 0) {
          issues.push(`Thiếu tiết học ở ${lesson.lessonId}`);
          continue;
        }
        for (const session of lesson.sessions) {
          if (!Array.isArray(session.exercises) || session.exercises.length === 0) {
            issues.push(`Thiếu bài tập ở ${lesson.lessonId} - ${session.sessionTitle}`);
          }
        }
      }
      return { ok: issues.length === 0, issues };
    }
  };

  const SMART_GRADER = {
    normalizeText(str = "") {
      return String(str)
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
    },

    removeDiacritics(str = "") {
      return this.normalizeText(str)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d");
    },

    escapeRegex(str) {
      return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    },

    parseSpacedNumber(rawInput, unitSuffix = "") {
      if (rawInput === null || rawInput === undefined) return null;
      let cleaned = String(rawInput).trim().toLowerCase();
      if (!cleaned) return null;

      if (unitSuffix) {
        const unitPattern = new RegExp(`\\s*${this.escapeRegex(String(unitSuffix).toLowerCase())}\\s*$`, "i");
        cleaned = cleaned.replace(unitPattern, "").trim();
      }
      cleaned = cleaned
        .replace(/\s*(kg|g|gam|tạ|yến|tấn|cm|mm|dm|m|km|ml|l|lít|đồng|d|giờ|phút|giây|độ|°|que)\s*$/i, "")
        .trim();

      const compactDigits = cleaned.replace(/\s+/g, "");
      if (/^[+-]?\d+$/.test(compactDigits)) {
        const num = Number(compactDigits);
        return Number.isSafeInteger(num) ? num : BigInt(compactDigits);
      }

      const normalizedDecimal = compactDigits.replace(",", ".");
      if (/^[+-]?\d+(\.\d+)?$/.test(normalizedDecimal)) {
        return Number(normalizedDecimal);
      }

      return null;
    },

    parseSequenceList(input) {
      if (Array.isArray(input)) {
        return input
          .map((v) => String(v).trim())
          .filter((v) => v.length > 0);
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

      return str.split(/\s+/).filter(Boolean);
    },

    compareSingle(userVal, expectedVal, options = {}) {
      const { unitSuffix = "", allowAnyOrder = false } = options;

      if (Array.isArray(expectedVal)) {
        const userList = this.parseSequenceList(userVal);
        const expList = this.parseSequenceList(expectedVal);
        if (userList.length !== expList.length) return false;

        if (allowAnyOrder) {
          const used = new Array(expList.length).fill(false);
          for (const u of userList) {
            const idx = expList.findIndex((e, i) => !used[i] && this.compareSingle(u, e, { unitSuffix }));
            if (idx === -1) return false;
            used[idx] = true;
          }
          return true;
        }

        return expList.every((expItem, i) =>
          this.compareSingle(userList[i], expItem, { unitSuffix })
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
        const ok = uAns === eAns;
        return {
          isCorrect: ok,
          score: ok ? 1 : 0,
          total: 1,
          details: [{ key: "mcq", expected: exercise.answer, user: userSubmission, isCorrect: ok }]
        };
      }

      if (Array.isArray(exercise.items)) {
        let correctCount = 0;
        exercise.items.forEach((item, idx) => {
          const key = item.id || `item_${idx}`;
          const uVal =
            userSubmission && typeof userSubmission === "object" && !Array.isArray(userSubmission)
              ? userSubmission[key]
              : Array.isArray(userSubmission)
              ? userSubmission[idx]
              : userSubmission;

          const ok = this.compareSingle(uVal, item.answer, {
            unitSuffix: item.unitSuffix || exercise.unitSuffix || "",
            allowAnyOrder: Boolean(item.allowAnyOrder)
          });

          if (ok) correctCount++;
          details.push({
            key,
            label: item.label,
            expected: item.answer,
            unitSuffix: item.unitSuffix || exercise.unitSuffix || "",
            user: uVal,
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
        for (const k of keys) {
          const uVal = userSubmission && typeof userSubmission === "object" ? userSubmission[k] : undefined;
          const ok = this.compareSingle(uVal, exercise.expectedAnswers[k], {
            unitSuffix: exercise.unitSuffix || ""
          });
          if (ok) correctCount++;
          details.push({
            key: k,
            expected: exercise.expectedAnswers[k],
            user: uVal,
            isCorrect: ok
          });
        }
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
    // =========================================================================
    // BÀI 1. ÔN TẬP CÁC SỐ ĐẾN 100 000
    // =========================================================================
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
              rendererType: "sequence_list",
              prompt: "Số ? Điền các số còn thiếu vào dãy số.",
              items: [
                {
                  id: "a",
                  label: "a) 24 610; 24 620; 24 630; ...; ...; 24 660",
                  sequenceSlots: 2,
                  answer: ["24640", "24650"]
                },
                {
                  id: "b",
                  label: "b) 50 000; 60 000; 70 000; ...; ...; 100 000",
                  sequenceSlots: 2,
                  answer: ["80000", "90000"]
                },
                {
                  id: "c",
                  label: "c) 12 345; 22 345; 32 345; ...; ...; 62 345",
                  sequenceSlots: 2,
                  answer: ["42345", "52345"]
                }
              ]
            },
            {
              id: "b1-t1-ex2",
              number: 2,
              rendererType: "fill_blank",
              prompt: "Viết số thích hợp vào chỗ chấm (chữ số giá trị theo hàng).",
              items: [
                { id: "a", label: "a) Giá trị của chữ số 5 trong số 54 128 là", unitSuffix: "", answer: "50000" },
                { id: "b", label: "b) Giá trị của chữ số 7 trong số 18 732 là", unitSuffix: "", answer: "700" },
                { id: "c", label: "c) Giá trị của chữ số 9 trong số 30 491 là", unitSuffix: "", answer: "90" }
              ]
            },
            {
              id: "b1-t1-ex3",
              number: 3,
              rendererType: "fill_blank",
              prompt: "Viết số thành tổng các nghìn, trăm, chục, đơn vị.",
              items: [
                {
                  id: "a",
                  label: "a) 46 315 =",
                  answer: ["40000", "6000", "300", "10", "5"],
                  allowAnyOrder: false
                },
                {
                  id: "b",
                  label: "b) 80 507 =",
                  answer: ["80000", "500", "7"],
                  allowAnyOrder: false
                }
              ]
            },
            {
              id: "b1-t1-ex4",
              number: 4,
              rendererType: "word_problem",
              prompt: "Một cửa hàng bán gạo có 12 500 kg gạo tẻ và 4 500 kg gạo nếp. Hỏi cửa hàng có tất cả bao nhiêu ki-lô-gam gạo?",
              items: [
                { id: "ans", label: "Đáp số", unitSuffix: "kg", answer: "17000" }
              ]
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
                { id: "a", label: "a) 34 890 ... 34 980", answer: "<" },
                { id: "b", label: "b) 61 005 ... 59 999", answer: ">" },
                { id: "c", label: "c) 70 000 + 5 000 + 200 ... 75 200", answer: "=" }
              ]
            },
            {
              id: "b1-t2-ex2",
              number: 2,
              rendererType: "sequence_list",
              prompt: "Sắp xếp các số 48 210; 48 120; 49 005; 47 990 theo thứ tự từ bé đến lớn.",
              items: [
                {
                  id: "order",
                  label: "Thứ tự từ bé đến lớn",
                  sequenceSlots: 4,
                  answer: ["47990", "48120", "48210", "49005"]
                }
              ]
            },
            {
              id: "b1-t2-ex3",
              number: 3,
              rendererType: "mcq",
              prompt: "Khoanh vào chữ đặt trước câu trả lời đúng. Số lớn nhất trong các số 65 430; 65 340; 65 403; 64 530 là:",
              options: [
                { key: "A", text: "65 430" },
                { key: "B", text: "65 340" },
                { key: "C", text: "65 403" },
                { key: "D", text: "64 530" }
              ],
              answer: "A"
            },
            {
              id: "b1-t2-ex4",
              number: 4,
              rendererType: "matchstick",
              prompt: "Dùng que diêm xếp thành số có năm chữ số. Quan sát cách xếp que diêm các chữ số (bỏ qua tranh nền, hiển thị rõ từng que diêm và chữ số) rồi trả lời câu hỏi.",
              visualData: {
                omitComplexBackground: true,
                digitsShown: [5, 0, 0, 0, 0],
                sticksPerDigit: [5, 6, 6, 6, 6],
                totalSticks: 29
              },
              items: [
                { id: "sticks_count", label: "Tổng số que diêm dùng xếp là", unitSuffix: "que", answer: "29" }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BÀI 2. ÔN TẬP CÁC PHÉP TÍNH TRONG PHẠM VI 100 000
    // =========================================================================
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
                { id: "a", label: "a) 30 000 + 20 000 =", answer: "50000" },
                { id: "b", label: "b) 85 000 - 35 000 =", answer: "50000" },
                { id: "c", label: "c) 12 000 × 3 =", answer: "36000" },
                { id: "d", label: "d) 48 000 : 4 =", answer: "12000" }
              ]
            },
            {
              id: "b2-t1-ex2",
              number: 2,
              rendererType: "fill_blank",
              prompt: "Đặt tính rồi tính.",
              items: [
                { id: "a", label: "a) 24 518 + 31 276 =", answer: "55794" },
                { id: "b", label: "b) 76 430 - 28 195 =", answer: "48235" },
                { id: "c", label: "c) 13 214 × 2 =", answer: "26428" },
                { id: "d", label: "d) 64 824 : 2 =", answer: "32412" }
              ]
            },
            {
              id: "b2-t1-ex3",
              number: 3,
              rendererType: "fill_blank",
              prompt: "Tính giá trị của biểu thức.",
              items: [
                { id: "a", label: "a) 45 000 - 15 000 + 20 000 =", answer: "50000" },
                { id: "b", label: "b) 10 000 + 25 000 : 5 =", answer: "15000" }
              ]
            },
            {
              id: "b2-t1-ex4",
              number: 4,
              rendererType: "word_problem",
              prompt: "Một nông trại thu hoạch được 15 000 kg cam ở vườn thứ nhất và 20 000 kg cam ở vườn thứ hai. Hỏi nông trại thu hoạch được tất cả bao nhiêu ki-lô-gam cam?",
              items: [
                { id: "ans", label: "Đáp số", unitSuffix: "kg", answer: "35000" }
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
              prompt: "Tìm số chưa biết.",
              items: [
                { id: "a", label: "a) x + 12 500 = 30 000 → x =", answer: "17500" },
                { id: "b", label: "b) x - 8 000 = 22 000 → x =", answer: "30000" },
                { id: "c", label: "c) x × 4 = 20 000 → x =", answer: "5000" }
              ]
            },
            {
              id: "b2-t2-ex2",
              number: 2,
              rendererType: "fill_blank",
              prompt: "Tính bằng cách thuận tiện.",
              items: [
                { id: "a", label: "a) 15 000 + 28 000 + 5 000 =", answer: "48000" },
                { id: "b", label: "b) 25 000 × 2 × 5 =", answer: "250000" }
              ]
            },
            {
              id: "b2-t2-ex3",
              number: 3,
              rendererType: "word_problem",
              prompt: "Có 36 000 quyển vở xếp đều vào 6 thùng. Hỏi mỗi thùng có bao nhiêu quyển vở?",
              items: [
                { id: "ans", label: "Đáp số", unitSuffix: "quyển vở", answer: "6000" }
              ]
            },
            {
              id: "b2-t2-ex4",
              number: 4,
              rendererType: "visual_diagram",
              prompt: "Sơ đồ đoạn thẳng minh họa bài toán (bỏ qua hình vẽ trang trí, giữ nguyên số liệu trên sơ đồ).",
              visualData: {
                omitComplexIllustration: true,
                segments: [
                  { label: "Đoạn thứ nhất", value: 15000, unit: "m" },
                  { label: "Đoạn thứ hai (gấp 3 lần đoạn thứ nhất)", value: 45000, unit: "m" }
                ]
              },
              items: [
                { id: "total", label: "Tổng độ dài hai đoạn", unitSuffix: "m", answer: "60000" }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BÀI 3. SỐ CHẴN, SỐ LẺ
    // =========================================================================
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
              rendererType: "fill_blank",
              prompt: "Phân loại các số 12; 25; 38; 41; 50; 67 vào nhóm số chẵn hoặc số lẻ.",
              items: [
                { id: "even", label: "Các số chẵn", answer: ["12", "38", "50"], allowAnyOrder: true },
                { id: "odd", label: "Các số lẻ", answer: ["25", "41", "67"], allowAnyOrder: true }
              ]
            },
            {
              id: "b3-t1-ex2",
              number: 2,
              rendererType: "true_false",
              prompt: "Đúng ghi Đ, sai ghi S.",
              items: [
                { id: "a", label: "a) Số có chữ số tận cùng là 0, 2, 4, 6, 8 là số chẵn.", answer: "Đ" },
                { id: "b", label: "b) Số có chữ số tận cùng là 1, 3, 5, 7, 9 là số chẵn.", answer: "S" },
                { id: "c", label: "c) 10 000 là số chẵn.", answer: "Đ" }
              ]
            },
            {
              id: "b3-t1-ex3",
              number: 3,
              rendererType: "sequence_list",
              prompt: "Viết tiếp 3 số chẵn liên tiếp bắt đầu từ 100.",
              items: [
                { id: "seq", label: "3 số chẵn tiếp theo", sequenceSlots: 3, answer: ["102", "104", "106"] }
              ]
            },
            {
              id: "b3-t1-ex4",
              number: 4,
              rendererType: "sequence_list",
              prompt: "Viết tiếp 3 số lẻ liên tiếp bắt đầu từ 101.",
              items: [
                { id: "seq", label: "3 số lẻ tiếp theo", sequenceSlots: 3, answer: ["103", "105", "107"] }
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
              rendererType: "mcq",
              prompt: "Khoanh vào chữ đặt trước câu trả lời đúng. Tổng của hai số chẵn là:",
              options: [
                { key: "A", text: "Số chẵn" },
                { key: "B", text: "Số lẻ" }
              ],
              answer: "A"
            },
            {
              id: "b3-t2-ex2",
              number: 2,
              rendererType: "mcq",
              prompt: "Khoanh vào chữ đặt trước câu trả lời đúng. Tổng của một số chẵn và một số lẻ là:",
              options: [
                { key: "A", text: "Số chẵn" },
                { key: "B", text: "Số lẻ" }
              ],
              answer: "B"
            },
            {
              id: "b3-t2-ex3",
              number: 3,
              rendererType: "fill_blank",
              prompt: "Cho các chữ số 0, 2, 5. Lập số lẻ có ba chữ số khác nhau lớn nhất.",
              items: [
                { id: "num", label: "Số lẻ lớn nhất lập được là", answer: "205" }
              ]
            },
            {
              id: "b3-t2-ex4",
              number: 4,
              rendererType: "matchstick",
              prompt: "Xếp các que diêm tạo thành phép tính hoặc chữ số (hiển thị rõ từng que diêm, bỏ nền trang trí).",
              visualData: {
                omitComplexBackground: true,
                sticks: [
                  { id: "s1", x1: 10, y1: 20, x2: 60, y2: 20 },
                  { id: "s2", x1: 60, y1: 20, x2: 60, y2: 70 },
                  { id: "s3", x1: 10, y1: 70, x2: 60, y2: 70 },
                  { id: "s4", x1: 10, y1: 70, x2: 10, y2: 120 },
                  { id: "s5", x1: 10, y1: 120, x2: 60, y2: 120 }
                ],
                representedDigit: 2
              },
              items: [
                { id: "parity", label: "Chữ số được xếp (2) là số chẵn hay số lẻ?", answer: "số chẵn" }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BÀI 4. BIỂU THỨC CHỨA CHỮ
    // =========================================================================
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
              prompt: "Tính giá trị của biểu thức 15 + a với a bằng:",
              items: [
                { id: "a1", label: "a) a = 5 →", answer: "20" },
                { id: "a2", label: "b) a = 25 →", answer: "40" },
                { id: "a3", label: "c) a = 100 →", answer: "115" }
              ]
            },
            {
              id: "b4-t1-ex2",
              number: 2,
              rendererType: "fill_blank",
              prompt: "Tính giá trị của biểu thức 50 - b với b bằng:",
              items: [
                { id: "b1", label: "a) b = 12 →", answer: "38" },
                { id: "b2", label: "b) b = 25 →", answer: "25" }
              ]
            },
            {
              id: "b4-t1-ex3",
              number: 3,
              rendererType: "table",
              prompt: "Hoàn thành bảng giá trị của biểu thức 6 × n.",
              headers: ["n", "2", "5", "10"],
              rows: [
                { label: "6 × n", values: ["12", "30", "60"] }
              ],
              expectedAnswers: {
                col_0: "12",
                col_1: "30",
                col_2: "60"
              }
            },
            {
              id: "b4-t1-ex4",
              number: 4,
              rendererType: "word_problem",
              prompt: "Một quyển vở có x trang. Hỏi 5 quyển vở như thế có bao nhiêu trang? Tính khi x = 96.",
              items: [
                { id: "expr", label: "Biểu thức số trang của 5 quyển vở", answer: "5 × x" },
                { id: "val", label: "Khi x = 96, số trang là", unitSuffix: "trang", answer: "480" }
              ]
            }
          ]
        },
        {
          sessionTitle: "Tiết 2",
          exercises: [
            {
              id: "b4-t2-ex1",
              number: 1,
              rendererType: "fill_blank",
              prompt: "Tính giá trị của biểu thức a + b với:",
              items: [
                { id: "ab1", label: "a) a = 20, b = 15 →", answer: "35" },
                { id: "ab2", label: "b) a = 105, b = 95 →", answer: "200" }
              ]
            },
            {
              id: "b4-t2-ex2",
              number: 2,
              rendererType: "fill_blank",
              prompt: "Tính giá trị của biểu thức (a + b) × 2 với a = 12, b = 8.",
              items: [
                { id: "res", label: "Giá trị biểu thức là", answer: "40" }
              ]
            },
            {
              id: "b4-t2-ex3",
              number: 3,
              rendererType: "mcq",
              prompt: "Với a = 10, b = 4, giá trị của biểu thức a × 3 + b là:",
              options: [
                { key: "A", text: "34" },
                { key: "B", text: "42" },
                { key: "C", text: "70" },
                { key: "D", text: "120" }
              ],
              answer: "A"
            },
            {
              id: "b4-t2-ex4",
              number: 4,
              rendererType: "visual_diagram",
              prompt: "Hình chữ nhật có chiều dài a (cm), chiều rộng b (cm). Viết công thức và tính chu vi khi a = 15, b = 10 (bỏ hình minh họa nền, hiển thị rõ kích thước).",
              visualData: {
                omitComplexIllustration: true,
                shape: "rectangle",
                lengthVar: "a",
                widthVar: "b",
                sampleValues: { a: 15, b: 10, unit: "cm" }
              },
              items: [
                { id: "perimeter", label: "Chu vi hình chữ nhật khi a = 15, b = 10 là", unitSuffix: "cm", answer: "50" }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BÀI 5. GIẢI BÀI TOÁN CÓ BA BƯỚC TÍNH
    // =========================================================================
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
              prompt: "Tổ Một trồng được 18 cây, tổ Hai trồng được nhiều hơn tổ Một 6 cây, tổ Ba trồng được ít hơn tổ Hai 4 cây. Hỏi cả ba tổ trồng được bao nhiêu cây?",
              items: [
                { id: "t2", label: "Số cây tổ Hai trồng được", unitSuffix: "cây", answer: "24" },
                { id: "t3", label: "Số cây tổ Ba trồng được", unitSuffix: "cây", answer: "20" },
                { id: "total", label: "Tổng số cây cả ba tổ trồng được", unitSuffix: "cây", answer: "62" }
              ]
            },
            {
              id: "b5-t1-ex2",
              number: 2,
              rendererType: "word_problem",
              prompt: "Một cửa hàng ngày đầu bán được 120 kg gạo, ngày thứ hai bán được gấp 2 lần ngày đầu, ngày thứ ba bán được ít hơn ngày thứ hai 50 kg. Hỏi cả ba ngày cửa hàng bán được bao nhiêu ki-lô-gam gạo?",
              items: [
                { id: "d2", label: "Ngày thứ hai bán được", unitSuffix: "kg", answer: "240" },
                { id: "d3", label: "Ngày thứ ba bán được", unitSuffix: "kg", answer: "190" },
                { id: "total", label: "Tổng số gạo cả ba ngày bán được", unitSuffix: "kg", answer: "550" }
              ]
            },
            {
              id: "b5-t1-ex3",
              number: 3,
              rendererType: "fill_blank",
              prompt: "Điền số thích hợp vào chỗ chấm theo sơ đồ tính từng bước.",
              items: [
                { id: "step1", label: "Bước 1: 25 × 3 =", answer: "75" },
                { id: "step2", label: "Bước 2: 75 + 15 =", answer: "90" },
                { id: "step3", label: "Bước 3: 90 : 2 =", answer: "45" }
              ]
            },
            {
              id: "b5-t1-ex4",
              number: 4,
              rendererType: "visual_diagram",
              prompt: "Sơ đồ gộp số liệu 3 thùng hàng (bỏ tranh minh họa, hiện số liệu rõ ràng).",
              visualData: {
                omitComplexIllustration: true,
                boxes: [
                  { label: "Thùng 1", value: 120, unit: "l" },
                  { label: "Thùng 2", value: 140, unit: "l" },
                  { label: "Thùng 3", value: 160, unit: "l" }
                ]
              },
              items: [
                { id: "avg_or_sum", label: "Tổng số lít nước cả 3 thùng", unitSuffix: "l", answer: "420" }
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
              prompt: "Một đội xe có 3 ô tô lớn, mỗi ô tô chở được 5 000 kg hàng và 2 ô tô nhỏ, mỗi ô tô chở được 3 000 kg hàng. Hỏi cả đội xe chở được bao nhiêu ki-lô-gam hàng?",
              items: [
                { id: "big", label: "3 ô tô lớn chở được", unitSuffix: "kg", answer: "15000" },
                { id: "small", label: "2 ô tô nhỏ chở được", unitSuffix: "kg", answer: "6000" },
                { id: "total", label: "Cả đội xe chở được", unitSuffix: "kg", answer: "21000" }
              ]
            },
            {
              id: "b5-t2-ex2",
              number: 2,
              rendererType: "mcq",
              prompt: "Chọn đáp án đúng: Mua 4 quyển vở, mỗi quyển giá 8 000 đồng và 1 hộp bút giá 25 000 đồng hết tất cả:",
              options: [
                { key: "A", text: "57 000 đồng" },
                { key: "B", text: "47 000 đồng" },
                { key: "C", text: "32 000 đồng" },
                { key: "D", text: "65 000 đồng" }
              ],
              answer: "A"
            },
            {
              id: "b5-t2-ex3",
              number: 3,
              rendererType: "fill_blank",
              prompt: "Tính kết quả từng bước.",
              items: [
                { id: "a", label: "a) 100 - 20 × 3 =", answer: "40" },
                { id: "b", label: "b) (100 - 20) : 4 + 15 =", answer: "35" }
              ]
            },
            {
              id: "b5-t2-ex4",
              number: 4,
              rendererType: "word_problem",
              prompt: "Lan đọc một cuốn sách dày 180 trang. Ngày thứ nhất Lan đọc 40 trang, ngày thứ hai Lan đọc gấp đôi ngày thứ nhất. Hỏi Lan còn phải đọc bao nhiêu trang nữa mới hết cuốn sách?",
              items: [
                { id: "day2", label: "Ngày thứ hai đọc được", unitSuffix: "trang", answer: "80" },
                { id: "rem", label: "Số trang còn lại", unitSuffix: "trang", answer: "60" }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BÀI 6. ĐO GÓC. ĐƠN VỊ ĐO GÓC
    // =========================================================================
    {
      lessonId: "bai-6",
      lessonNumber: 6,
      title: "Đo góc. Đơn vị đo góc",
      sessions: [
        {
          sessionTitle: "Tiết 1",
          exercises: [
            {
              id: "b6-t1-ex1",
              number: 1,
              rendererType: "fill_blank",
              prompt: "Viết tên đơn vị đo góc và số đo góc thích hợp vào chỗ chấm.",
              items: [
                { id: "unit", label: "Đơn vị đo góc thường dùng là", answer: "độ" },
                { id: "deg", label: "Góc vuông có số đo là", unitSuffix: "°", answer: "90" },
                { id: "flat", label: "Góc bẹt có số đo là", unitSuffix: "°", answer: "180" }
              ]
            },
            {
              id: "b6-t1-ex2",
              number: 2,
              rendererType: "visual_diagram",
              prompt: "Quan sát thước đo góc (chỉ giữ vạch chia độ và số đo rõ ràng, bỏ hình trang trí) và đọc số đo góc.",
              visualData: {
                omitComplexIllustration: true,
                protractorMarks: [0, 30, 60, 90, 120, 150, 180],
                rayAngleDeg: 60
              },
              items: [
                { id: "angle_val", label: "Số đo góc là", unitSuffix: "°", answer: "60" }
              ]
            },
            {
              id: "b6-t1-ex3",
              number: 3,
              rendererType: "true_false",
              prompt: "Đúng ghi Đ, sai ghi S.",
              items: [
                { id: "a", label: "a) Góc nhọn có số đo bé hơn 90°.", answer: "Đ" },
                { id: "b", label: "b) Góc tù có số đo bé hơn 90°.", answer: "S" },
                { id: "c", label: "c) Góc tù có số đo lớn hơn 90° và bé hơn 180°.", answer: "Đ" }
              ]
            },
            {
              id: "b6-t1-ex4",
              number: 4,
              rendererType: "mcq",
              prompt: "Góc có số đo 120° là:",
              options: [
                { key: "A", text: "Góc nhọn" },
                { key: "B", text: "Góc vuông" },
                { key: "C", text: "Góc tù" },
                { key: "D", text: "Góc bẹt" }
              ],
              answer: "C"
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
              prompt: "Phân loại các góc có số đo: 45°; 90°; 135°; 180°.",
              items: [
                { id: "acute", label: "Góc nhọn", unitSuffix: "°", answer: "45" },
                { id: "right", label: "Góc vuông", unitSuffix: "°", answer: "90" },
                { id: "obtuse", label: "Góc tù", unitSuffix: "°", answer: "135" },
                { id: "straight", label: "Góc bẹt", unitSuffix: "°", answer: "180" }
              ]
            },
            {
              id: "b6-t2-ex2",
              number: 2,
              rendererType: "fill_blank",
              prompt: "Điền số đo góc thích hợp vào chỗ chấm.",
              items: [
                { id: "a", label: "a) Góc nhọn có số đo 75° →", unitSuffix: "°", answer: "75" },
                { id: "b", label: "b) Góc tù có số đo 105° →", unitSuffix: "°", answer: "105" }
              ]
            },
            {
              id: "b6-t2-ex3",
              number: 3,
              rendererType: "visual_diagram",
              prompt: "Hình vẽ góc với các tia có số đo đánh dấu rõ ràng (bỏ nền trang trí).",
              visualData: {
                omitComplexIllustration: true,
                rays: [
                  { name: "Oa", angle: 0 },
                  { name: "Ob", angle: 90 }
                ]
              },
              items: [
                { id: "deg", label: "Góc aOb có số đo", unitSuffix: "°", answer: "90" }
              ]
            },
            {
              id: "b6-t2-ex4",
              number: 4,
              rendererType: "matchstick",
              prompt: "Dùng que diêm xếp tạo thành các góc hoặc hình (hiển thị rõ từng que diêm).",
              visualData: {
                omitComplexBackground: true,
                sticksCount: 3,
                formation: "tam giác đều (mỗi góc 60°)"
              },
              items: [
                { id: "sticks", label: "Số que diêm xếp hình tam giác đều là", unitSuffix: "que", answer: "3" }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BÀI 7. ĐO GÓC VÀ MỘT SỐ GÓC ĐẶC BIỆT
    // =========================================================================
    {
      lessonId: "bai-7",
      lessonNumber: 7,
      title: "Đo góc và một số góc đặc biệt",
      sessions: [
        {
          sessionTitle: "Tiết 1",
          exercises: [
            {
              id: "b7-t1-ex1",
              number: 1,
              rendererType: "fill_blank",
              prompt: "Viết số đo của các góc đặc biệt.",
              items: [
                { id: "right", label: "Góc vuông =", unitSuffix: "°", answer: "90" },
                { id: "straight", label: "Góc bẹt =", unitSuffix: "°", answer: "180" }
              ]
            },
            {
              id: "b7-t1-ex2",
              number: 2,
              rendererType: "mcq",
              prompt: "Hai kim đồng hồ tạo thành góc bẹt vào lúc:",
              options: [
                { key: "A", text: "3 giờ" },
                { key: "B", text: "6 giờ" },
                { key: "C", text: "9 giờ" },
                { key: "D", text: "12 giờ" }
              ],
              answer: "B"
            },
            {
              id: "b7-t1-ex3",
              number: 3,
              rendererType: "mcq",
              prompt: "Hai kim đồng hồ tạo thành góc vuông vào lúc:",
              options: [
                { key: "A", text: "3 giờ" },
                { key: "B", text: "6 giờ" },
                { key: "C", text: "12 giờ" },
                { key: "D", text: "1 giờ" }
              ],
              answer: "A"
            },
            {
              id: "b7-t1-ex4",
              number: 4,
              rendererType: "visual_diagram",
              prompt: "Quan sát hình vẽ (bỏ tranh minh họa phức tạp, hiển thị rõ số đo góc trên hình).",
              visualData: {
                omitComplexIllustration: true,
                labeledAngles: [
                  { name: "Góc 1", deg: 60 },
                  { name: "Góc 2", deg: 30 }
                ],
                combinedDeg: 90
              },
              items: [
                { id: "sum_deg", label: "Tổng số đo hai góc là", unitSuffix: "°", answer: "90" }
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
              rendererType: "true_false",
              prompt: "Đúng ghi Đ, sai ghi S.",
              items: [
                { id: "a", label: "a) Góc bẹt lớn hơn góc vuông.", answer: "Đ" },
                { id: "b", label: "b) Góc nhọn lớn hơn góc vuông.", answer: "S" },
                { id: "c", label: "c) Góc tù lớn hơn góc vuông và bé hơn góc bẹt.", answer: "Đ" }
              ]
            },
            {
              id: "b7-t2-ex2",
              number: 2,
              rendererType: "fill_blank",
              prompt: "Điền số thích hợp vào chỗ chấm.",
              items: [
                { id: "a", label: "a) Góc 180° là góc ...", answer: "bẹt" },
                { id: "b", label: "b) Góc 90° là góc ...", answer: "vuông" }
              ]
            },
            {
              id: "b7-t2-ex3",
              number: 3,
              rendererType: "sequence_list",
              prompt: "Sắp xếp các số đo góc 180°; 45°; 90°; 120° theo thứ tự từ bé đến lớn.",
              items: [
                {
                  id: "asc",
                  label: "Thứ tự từ bé đến lớn",
                  sequenceSlots: 4,
                  answer: ["45", "90", "120", "180"],
                  unitSuffix: "°"
                }
              ]
            },
            {
              id: "b7-t2-ex4",
              number: 4,
              rendererType: "matchstick",
              prompt: "Xếp que diêm tạo thành các góc (hiển thị rõ từng que diêm).",
              visualData: {
                omitComplexBackground: true,
                sticksCount: 2,
                angleDeg: 90
              },
              items: [
                { id: "sticks", label: "Số que diêm xếp thành 1 góc vuông là", unitSuffix: "que", answer: "2" }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // BÀI 8. ĐỘ DÀI CỦA ĐOẠN THẲNG. ĐƠN VỊ ĐO ĐỘ DÀI
    // =========================================================================
    {
      lessonId: "bai-8",
      lessonNumber: 8,
      title: "Độ dài của đoạn thẳng. Đơn vị đo độ dài",
      sessions: [
        {
          sessionTitle: "Tiết 1",
          exercises: [
            {
              id: "b8-t1-ex1",
              number: 1,
              rendererType: "fill_blank",
              prompt: "Viết số thích hợp vào chỗ chấm.",
              items: [
                { id: "a", label: "a) 1 m = ... dm", answer: "10" },
                { id: "b", label: "b) 1 dm = ... cm", answer: "10" },
                { id: "c", label: "c) 1 cm = ... mm", answer: "10" },
                { id: "d", label: "d) 1 km = ... m", answer: "1000" }
              ]
            },
            {
              id: "b8-t1-ex2",
              number: 2,
              rendererType: "fill_blank",
              prompt: "Đổi đơn vị đo độ dài.",
              items: [
                { id: "a", label: "a) 5 m =", unitSuffix: "cm", answer: "500" },
                { id: "b", label: "b) 3 km =", unitSuffix: "m", answer: "3000" },
                { id: "c", label: "c) 80 mm =", unitSuffix: "cm", answer: "8" }
              ]
            },
            {
              id: "b8-t1-ex3",
              number: 3,
              rendererType: "visual_diagram",
              prompt: "Đọc độ dài đoạn thẳng trên thước thẳng (bỏ hình minh họa nền, hiển thị vạch chia số rõ ràng).",
              visualData: {
                omitComplexIllustration: true,
                rulerStart: 0,
                rulerEnd: 12,
                segmentEnd: 8,
                unit: "cm"
              },
              items: [
                { id: "len", label: "Độ dài đoạn thẳng là", unitSuffix: "cm", answer: "8" }
              ]
            },
            {
              id: "b8-t1-ex4",
              number: 4,
              rendererType: "word_problem",
              prompt: "Một sợi dây dài 12 m, người ta cắt đi 5 m. Hỏi sợi dây còn lại dài bao nhiêu mét?",
              items: [
                { id: "rem", label: "Sợi dây còn lại dài", unitSuffix: "m", answer: "7" }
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
              prompt: "Điền dấu >, < hoặc = thích hợp vào chỗ chấm.",
              items: [
                { id: "a", label: "a) 2 m ... 180 cm", answer: ">" },
                { id: "b", label: "b) 4 km ... 4 000 m", answer: "=" },
                { id: "c", label: "c) 500 mm ... 60 cm", answer: "<" }
              ]
            },
            {
              id: "b8-t2-ex2",
              number: 2,
              rendererType: "sequence_list",
              prompt: "Sắp xếp các độ dài 50 cm; 2 m; 105 cm; 1 m theo thứ tự từ bé đến lớn.",
              items: [
                {
                  id: "lengths",
                  label: "Thứ tự từ bé đến lớn",
                  sequenceSlots: 4,
                  answer: ["50cm", "1m", "105cm", "2m"]
                }
              ]
            },
            {
              id: "b8-t2-ex3",
              number: 3,
              rendererType: "word_problem",
              prompt: "Quãng đường từ nhà đến trường dài 2 km, quãng đường từ trường đến công viên dài 3 000 m. Hỏi cả hai quãng đường dài bao nhiêu ki-lô-mét?",
              items: [
                { id: "conv", label: "Đổi 3 000 m =", unitSuffix: "km", answer: "3" },
                { id: "sum", label: "Tổng hai quãng đường là", unitSuffix: "km", answer: "5" }
              ]
            },
            {
              id: "b8-t2-ex4",
              number: 4,
              rendererType: "matchstick",
              prompt: "Xếp que diêm tạo thành đoạn thẳng hoặc hình (hiển thị rõ từng que diêm).",
              visualData: {
                omitComplexBackground: true,
                sticksCount: 4,
                stickLengthCm: 5
              },
              items: [
                { id: "total_len", label: "4 que diêm mỗi que dài 5 cm xếp nối tiếp dài", unitSuffix: "cm", answer: "20" }
              ]
            }
          ]
        }
      ]
    }
  ];

  // Gắn lên globalScope (window / globalThis) để script thường luôn truy cập được
  globalScope.DISPLAY_CAPABILITIES = DISPLAY_CAPABILITIES;
  globalScope.SMART_GRADER = SMART_GRADER;
  globalScope.BATCH_1_LESSONS = BATCH_1_LESSONS;

  // Hỗ trợ CommonJS nếu chạy trong Node
  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      DISPLAY_CAPABILITIES,
      SMART_GRADER,
      BATCH_1_LESSONS,
      default: BATCH_1_LESSONS
    };
  }
})(typeof globalThis !== "undefined" ? globalThis : window);

export { DISPLAY_CAPABILITIES, SMART_GRADER, BATCH_1_LESSONS };
export default BATCH_1_LESSONS;
