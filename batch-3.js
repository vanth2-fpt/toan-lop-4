/**
 * batch-3.js
 * Vở bài tập Toán 4 (Tập 1 - Kết nối tri thức với cuộc sống)
 * Phạm vi: Bài 18 (tr. 60) -> Bài 26 (tr. 93)
 * Bao gồm:
 *  - Dữ liệu đầy đủ từng bài, từng tiết, từng câu bám sát sách
 *  - SVG minh họa trực quan (giữ ô trống "" trước khi chấm, hiện đáp án/giải thích sau khi chấm)
 *  - Bộ chấm đáp án thông minh (chấp nhận 5000 / 5 000 / 5.000 / 5,000, đơn vị ngoài ô, dãy số/liệt kê)
 */

(function (global) {
  'use strict';

  // ==================== BỘ CHẤM ĐÁP ÁN THÔNG MINH ====================
  const SmartGrader = {
    /**
     * Chuẩn hóa chuỗi số: loại bỏ khoảng trắng, dấu phân cách hàng nghìn (. , _), đổi phẩy thập phân nếu có
     */
    normalizeNumberString(raw) {
      if (raw === null || raw === undefined) return '';
      let s = String(raw).trim().toLowerCase();
      // Nếu có dấu phẩy và chỉ có 1 dấu phẩy với tối đa 2 chữ số sau nó -> có thể là số thập phân
      if (/^-?\d+[.,]\d{1,2}$/.test(s) && !/\d+[.,]\d{3}/.test(s)) {
        s = s.replace(',', '.');
      } else {
        // Loại bỏ mọi khoảng trắng, dấu chấm, dấu phẩy phân cách hàng nghìn
        s = s.replace(/[\s.,_]+/g, '');
      }
      return s;
    },

    /**
     * Chuẩn hóa văn bản tiếng Việt (bỏ dấu thanh/mũ nếu cần so sánh tương đối, chuẩn hóa khoảng trắng)
     */
    normalizeText(raw) {
      if (raw === null || raw === undefined) return '';
      return String(raw)
        .trim()
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .replace(/[.;:!?]+$/g, '');
    },

    /**
     * Tách dãy số / danh sách từ chuỗi nhập của học sinh (hỗ trợ phân cách bằng dấu phẩy, chấm phẩy, gạch ngang, hoặc khoảng trắng giữa các số)
     */
    parseSequence(raw) {
      if (raw === null || raw === undefined) return [];
      const cleaned = String(raw)
        .trim()
        .toLowerCase()
        .replace(/\b(và|hoặc|là|số|gồm|các)\b/g, ' ')
        .replace(/[;|\n]+/g, ',')
        .replace(/\s*,\s*/g, ',');

      if (cleaned.includes(',')) {
        return cleaned
          .split(',')
          .map((item) => this.normalizeNumberString(item) || this.normalizeText(item))
          .filter(Boolean);
      }

      // Nếu không có dấu phẩy, tách các cụm số có khoảng trắng (vd: "25 400 25 460" hoặc "120 122 124")
      const tokens = cleaned.split(/\s+/).filter(Boolean);
      const merged = [];
      for (let i = 0; i < tokens.length; i++) {
        const cur = tokens[i];
        const nxt = tokens[i + 1];
        // Ghép số hàng nghìn dạng "25 400", "5 000", "120 000" nếu token sau có đúng 3 chữ số
        if (/^\d{1,3}$/.test(cur) && /^\d{3}$/.test(nxt)) {
          merged.push(cur + nxt);
          i++;
        } else {
          merged.push(this.normalizeNumberString(cur) || this.normalizeText(cur));
        }
      }
      return merged.filter(Boolean);
    },

    /**
     * So sánh một giá trị người dùng nhập với một đáp án kỳ vọng (hỗ trợ nhiều biến thể đúng)
     */
    checkSingle(userInput, expectedSpec) {
      if (userInput === null || userInput === undefined || String(userInput).trim() === '') {
        return false;
      }

      const expectedList = Array.isArray(expectedSpec) ? expectedSpec : [expectedSpec];

      // Trường hợp so sánh dãy số / danh sách
      for (const exp of expectedList) {
        if (exp && typeof exp === 'object' && exp.type === 'sequence') {
          const userSeq = this.parseSequence(userInput);
          const targetSeq = exp.items.map((x) => this.normalizeNumberString(x) || this.normalizeText(x));
          if (userSeq.length === targetSeq.length && userSeq.every((v, idx) => v === targetSeq[idx])) {
            return true;
          }
          if (exp.unordered) {
            const uSorted = [...userSeq].sort();
            const tSorted = [...targetSeq].sort();
            if (uSorted.length === tSorted.length && uSorted.every((v, idx) => v === tSorted[idx])) {
              return true;
            }
          }
        }
      }

      // So sánh số (chấp nhận 5000, 5 000, 5.000, 5,000)
      const uNum = this.normalizeNumberString(userInput);
      const uTxt = this.normalizeText(userInput);

      for (const exp of expectedList) {
        if (typeof exp === 'object') continue;
        const eNum = this.normalizeNumberString(exp);
        const eTxt = this.normalizeText(exp);

        if (uNum !== '' && eNum !== '' && /^\d+$/.test(uNum) && /^\d+$/.test(eNum)) {
          if (Number(uNum) === Number(eNum)) return true;
        }
        if (uTxt === eTxt) return true;
      }

      return false;
    },

    /**
     * Chấm toàn bộ câu hỏi dựa trên mảng/map input của người dùng
     */
    gradeQuestion(question, userAnswersByField) {
      const fields = question.fields || [];
      const details = [];
      let allCorrect = true;

      for (const field of fields) {
        const val = userAnswersByField ? userAnswersByField[field.id] : '';
        const ok = this.checkSingle(val, field.accept);
        if (!ok) allCorrect = false;
        details.push({
          fieldId: field.id,
          label: field.label || field.id,
          userAnswer: val || '',
          isCorrect: ok,
          displayAnswer: field.displayAnswer || (Array.isArray(field.accept) ? field.accept[0] : field.accept)
        });
      }

      return {
        questionId: question.id,
        isCorrect: allCorrect,
        details,
        explanation: question.explanation || ''
      };
    }
  };

  // ==================== BỘ DỰNG HÌNH SVG ĐÚNG SÁCH ====================
  const DiagramRenderer = {
    render(diagramSpec) {
      if (!diagramSpec) return '';
      if (diagramSpec.type === 'svg') {
        return `<div class="vbt-diagram-box" data-diagram-id="${diagramSpec.id || ''}">${diagramSpec.svg}</div>`;
      }
      if (diagramSpec.type === 'fallback') {
        return `
          <div class="vbt-diagram-box vbt-diagram-fallback">
            <div class="vbt-diagram-warn">${diagramSpec.warning || 'Hình minh họa đối chiếu trang sách'}</div>
            <div class="vbt-diagram-labels">${(diagramSpec.labels || []).join(' • ')}</div>
          </div>
        `;
      }
      return '';
    }
  };

  // ==================== DỮ LIỆU BÀI 18 – BÀI 26 ====================
  const BATCH_3_LESSONS = [
    // ==================== BÀI 18: ĐỀ-XI-MÉT VUÔNG, MÉT VUÔNG, MI-LI-MÉT VUÔNG ====================
    {
      id: 'bai-18-tiet-1',
      bai: 18,
      tiet: 1,
      title: 'Bài 18. Đề-xi-mét vuông, mét vuông, mi-li-mét vuông – Tiết 1',
      pages: [60, 61],
      questions: [
        {
          id: 'b18-t1-c1',
          number: 'Câu 1',
          prompt: 'Hoàn thành bảng sau (theo mẫu). Mẫu: Mười bốn đề-xi-mét vuông -> 14 dm².',
          tableSpec: {
            headers: ['Đọc', 'Viết'],
            rows: [
              ['Mười bốn đề-xi-mét vuông', '14 dm² (Mẫu)'],
              ['Hai trăm bốn mươi tư đề-xi-mét vuông', '{{input:f1}}'],
              ['{{input:f2}}', '2 107 dm²'],
              ['Ba nghìn năm trăm mười đề-xi-mét vuông', '{{input:f3}}']
            ]
          },
          fields: [
            { id: 'f1', label: 'Hai trăm bốn mươi tư đề-xi-mét vuông', accept: ['244 dm2', '244 dm²', '244'], displayAnswer: '244 dm²' },
            { id: 'f2', label: 'Đọc số 2 107 dm²', accept: ['hai nghìn một trăm linh bảy đề-xi-mét vuông', 'hai nghìn một trăm lẻ bảy đề-xi-mét vuông'], displayAnswer: 'Hai nghìn một trăm linh bảy đề-xi-mét vuông' },
            { id: 'f3', label: 'Ba nghìn năm trăm mười đề-xi-mét vuông', accept: ['3510 dm2', '3510 dm²', '3 510', '3510'], displayAnswer: '3 510 dm²' }
          ],
          explanation: 'Hai trăm bốn mươi tư đề-xi-mét vuông viết là 244 dm²; 2 107 dm² đọc là Hai nghìn một trăm linh bảy đề-xi-mét vuông; Ba nghìn năm trăm mười đề-xi-mét vuông viết là 3 510 dm².'
        },
        {
          id: 'b18-t1-c2',
          number: 'Câu 2',
          prompt: 'Quan sát hình vẽ rồi chọn chữ đặt trước câu đúng.',
          diagram: {
            type: 'svg',
            id: 'b18-t1-c2-svg',
            svg: `<svg viewBox="0 0 420 175" width="100%" style="max-width:420px;display:block;margin:auto;">
              <text x="130" y="18" font-size="13" font-weight="bold" text-anchor="middle" fill="#1e293b">4 dm</text>
              <rect x="30" y="24" width="200" height="45" fill="#93c5fd" stroke="#0f172a" stroke-width="2"/>
              <text x="130" y="52" font-size="15" font-weight="bold" text-anchor="middle" fill="#0f172a">P</text>
              <text x="14" y="50" font-size="13" font-weight="bold" text-anchor="middle" fill="#1e293b" transform="rotate(-90 14 50)">1 dm</text>

              <text x="205" y="92" font-size="13" font-weight="bold" text-anchor="middle" fill="#1e293b">50 cm</text>
              <rect x="30" y="98" width="350" height="55" fill="#93c5fd" stroke="#0f172a" stroke-width="2"/>
              <text x="205" y="131" font-size="15" font-weight="bold" text-anchor="middle" fill="#0f172a">Q</text>
              <text x="14" y="128" font-size="13" font-weight="bold" text-anchor="middle" fill="#1e293b" transform="rotate(-90 14 128)">9 cm</text>
            </svg>`
          },
          options: [
            { value: 'A', text: 'A. Diện tích hình P lớn hơn diện tích hình Q.' },
            { value: 'B', text: 'B. Diện tích hình P bằng diện tích hình Q.' },
            { value: 'C', text: 'C. Diện tích hình P bé hơn diện tích hình Q.' }
          ],
          fields: [{ id: 'f1', label: 'Đáp án đúng', accept: ['C'], displayAnswer: 'C' }],
          explanation: 'Diện tích hình P là 4 × 1 = 4 (dm²) = 400 cm². Diện tích hình Q là 50 × 9 = 450 (cm²). Vì 400 cm² < 450 cm² nên diện tích hình P bé hơn diện tích hình Q (đáp án C).'
        },
        {
          id: 'b18-t1-c3',
          number: 'Câu 3',
          prompt: 'Viết số thích hợp vào chỗ chấm.',
          subItems: [
            { prefix: 'a) 4 dm² =', input: '{{input:a1}}', suffix: 'cm² ;  3 dm² 27 cm² =', input2: '{{input:a2}}', suffix2: 'cm²' },
            { prefix: 'b) 5 dm² =', input: '{{input:b1}}', suffix: 'cm² ;  400 cm² =', input2: '{{input:b2}}', suffix2: 'dm² ;  500 cm² =', input3: '{{input:b3}}', suffix3: 'dm²' }
          ],
          fields: [
            { id: 'a1', label: '4 dm² = ... cm²', accept: ['400'], displayAnswer: '400' },
            { id: 'a2', label: '3 dm² 27 cm² = ... cm²', accept: ['327'], displayAnswer: '327' },
            { id: 'b1', label: '5 dm² = ... cm²', accept: ['500'], displayAnswer: '500' },
            { id: 'b2', label: '400 cm² = ... dm²', accept: ['4'], displayAnswer: '4' },
            { id: 'b3', label: '500 cm² = ... dm²', accept: ['5'], displayAnswer: '5' }
          ],
          explanation: '1 dm² = 100 cm². Do đó: 4 dm² = 400 cm²; 3 dm² 27 cm² = 327 cm²; 5 dm² = 500 cm²; 400 cm² = 4 dm²; 500 cm² = 5 dm².'
        },
        {
          id: 'b18-t1-c4',
          number: 'Câu 4',
          prompt: 'Nam có một tấm bìa hình chữ nhật dài 30 cm, rộng 10 cm. Nam cắt tấm bìa đó thành đúng 3 hình vuông bằng nhau. Tính diện tích của mỗi tấm bìa hình vuông.',
          fields: [{ id: 'f1', label: 'Diện tích mỗi hình vuông', accept: ['100', '100 cm2', '100 cm²'], unitAfter: 'cm²', displayAnswer: '100' }],
          explanation: 'Tấm bìa dài 30 cm cắt thành 3 hình vuông bằng nhau nên mỗi hình vuông có cạnh là 30 : 3 = 10 (cm). Diện tích mỗi hình vuông là 10 × 10 = 100 (cm²).'
        }
      ]
    },
    {
      id: 'bai-18-tiet-2',
      bai: 18,
      tiet: 2,
      title: 'Bài 18. Đề-xi-mét vuông, mét vuông, mi-li-mét vuông – Tiết 2',
      pages: [61, 62],
      questions: [
        {
          id: 'b18-t2-c1',
          number: 'Câu 1',
          prompt: 'Nối số đo với cách đọc phù hợp (nhập chữ cái A, B, C, D tương ứng cho từng cách đọc).',
          subItems: [
            { prefix: '• Bốn mươi sáu đề-xi-mét vuông ->', input: '{{input:f1}}', suffix: '(A: 46 dm² | B: 46 cm² | C: 346 m² | D: 46 m²)' },
            { prefix: '• Bốn mươi sáu mét vuông ->', input: '{{input:f2}}', suffix: '' },
            { prefix: '• Ba trăm bốn mươi sáu mét vuông ->', input: '{{input:f3}}', suffix: '' },
            { prefix: '• Bốn mươi sáu xăng-ti-mét vuông ->', input: '{{input:f4}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: 'Bốn mươi sáu đề-xi-mét vuông', accept: ['A', '46 dm2', '46 dm²'], displayAnswer: 'A (46 dm²)' },
            { id: 'f2', label: 'Bốn mươi sáu mét vuông', accept: ['D', '46 m2', '46 m²'], displayAnswer: 'D (46 m²)' },
            { id: 'f3', label: 'Ba trăm bốn mươi sáu mét vuông', accept: ['C', '346 m2', '346 m²'], displayAnswer: 'C (346 m²)' },
            { id: 'f4', label: 'Bốn mươi sáu xăng-ti-mét vuông', accept: ['B', '46 cm2', '46 cm²'], displayAnswer: 'B (46 cm²)' }
          ],
          explanation: '46 dm²: Bốn mươi sáu đề-xi-mét vuông; 46 m²: Bốn mươi sáu mét vuông; 346 m²: Ba trăm bốn mươi sáu mét vuông; 46 cm²: Bốn mươi sáu xăng-ti-mét vuông.'
        },
        {
          id: 'b18-t2-c2',
          number: 'Câu 2',
          prompt: 'Nối mỗi đồ vật với số đo diện tích phù hợp (nhập số đo tương ứng: 408 cm², 2 m², 6 cm²).',
          subItems: [
            { prefix: '• Bìa sách Toán 4 ->', input: '{{input:f1}}', suffix: '' },
            { prefix: '• Mặt bảng lớp học ->', input: '{{input:f2}}', suffix: '' },
            { prefix: '• Con tem ->', input: '{{input:f3}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: 'Bìa sách Toán 4', accept: ['408 cm2', '408 cm²', '408'], displayAnswer: '408 cm²' },
            { id: 'f2', label: 'Mặt bảng lớp học', accept: ['2 m2', '2 m²', '2'], displayAnswer: '2 m²' },
            { id: 'f3', label: 'Con tem', accept: ['6 cm2', '6 cm²', '6'], displayAnswer: '6 cm²' }
          ],
          explanation: 'Mặt bảng lớn nhất nên là 2 m²; bìa sách khoảng 408 cm²; con tem nhỏ nhất khoảng 6 cm².'
        },
        {
          id: 'b18-t2-c3',
          number: 'Câu 3',
          prompt: 'Viết số thích hợp vào chỗ chấm.',
          subItems: [
            { prefix: 'a) 3 m² =', input: '{{input:a1}}', suffix: 'dm² ;  2 m² =', input2: '{{input:a2}}', suffix2: 'dm² ;  400 dm² =', input3: '{{input:a3}}', suffix3: 'm²' },
            { prefix: 'b) 2 m² 5 dm² =', input: '{{input:b1}}', suffix: 'dm² ;  4 m² 33 dm² =', input2: '{{input:b2}}', suffix2: 'dm² ;  6 m² 14 dm² =', input3: '{{input:b3}}', suffix3: 'dm²' }
          ],
          fields: [
            { id: 'a1', label: '3 m² = ... dm²', accept: ['300'], displayAnswer: '300' },
            { id: 'a2', label: '2 m² = ... dm²', accept: ['200'], displayAnswer: '200' },
            { id: 'a3', label: '400 dm² = ... m²', accept: ['4'], displayAnswer: '4' },
            { id: 'b1', label: '2 m² 5 dm² = ... dm²', accept: ['205'], displayAnswer: '205' },
            { id: 'b2', label: '4 m² 33 dm² = ... dm²', accept: ['433'], displayAnswer: '433' },
            { id: 'b3', label: '6 m² 14 dm² = ... dm²', accept: ['614'], displayAnswer: '614' }
          ],
          explanation: '1 m² = 100 dm². Vậy 3 m² = 300 dm²; 2 m² = 200 dm²; 400 dm² = 4 m²; 2 m² 5 dm² = 205 dm²; 4 m² 33 dm² = 433 dm²; 6 m² 14 dm² = 614 dm².'
        },
        {
          id: 'b18-t2-c4',
          number: 'Câu 4',
          prompt: 'Bác Hai trồng dưa hấu trong một khu vườn hình chữ nhật có chiều dài 20 m, chiều rộng 50 dm. Tính diện tích khu vườn dưa hấu của bác Hai.',
          fields: [{ id: 'f1', label: 'Diện tích khu vườn', accept: ['100', '100 m2', '100 m²'], unitAfter: 'm²', displayAnswer: '100' }],
          explanation: 'Đổi 50 dm = 5 m. Diện tích khu vườn hình chữ nhật là 20 × 5 = 100 (m²).'
        }
      ]
    },
    {
      id: 'bai-18-tiet-3',
      bai: 18,
      tiet: 3,
      title: 'Bài 18. Đề-xi-mét vuông, mét vuông, mi-li-mét vuông – Tiết 3',
      pages: [62, 63],
      questions: [
        {
          id: 'b18-t3-c1',
          number: 'Câu 1',
          prompt: 'Hoàn thành bảng sau (theo mẫu). Mẫu: Hai mươi tám mi-li-mét vuông -> 28 mm².',
          tableSpec: {
            headers: ['Đọc', 'Viết'],
            rows: [
              ['Hai mươi tám mi-li-mét vuông', '28 mm² (Mẫu)'],
              ['Sáu trăm hai mươi sáu mi-li-mét vuông', '{{input:f1}}'],
              ['{{input:f2}}', '5 267 mm²'],
              ['Hai nghìn không trăm năm mươi mi-li-mét vuông', '{{input:f3}}']
            ]
          },
          fields: [
            { id: 'f1', label: 'Sáu trăm hai mươi sáu mi-li-mét vuông', accept: ['626 mm2', '626 mm²', '626'], displayAnswer: '626 mm²' },
            { id: 'f2', label: 'Đọc số 5 267 mm²', accept: ['năm nghìn hai trăm sáu mươi bảy mi-li-mét vuông'], displayAnswer: 'Năm nghìn hai trăm sáu mươi bảy mi-li-mét vuông' },
            { id: 'f3', label: 'Hai nghìn không trăm năm mươi mi-li-mét vuông', accept: ['2050 mm2', '2050 mm²', '2 050', '2050'], displayAnswer: '2 050 mm²' }
          ],
          explanation: 'Sáu trăm hai mươi sáu mi-li-mét vuông viết là 626 mm²; 5 267 mm² đọc là Năm nghìn hai trăm sáu mươi bảy mi-li-mét vuông; Hai nghìn không trăm năm mươi mi-li-mét vuông viết là 2 050 mm².'
        },
        {
          id: 'b18-t3-c2',
          number: 'Câu 2',
          prompt: 'Viết số thích hợp vào chỗ chấm.',
          subItems: [
            { prefix: 'a) 8 cm² =', input: '{{input:a1}}', suffix: 'mm² ;  800 mm² =', input2: '{{input:a2}}', suffix2: 'cm²' },
            { prefix: 'b) 2 cm² 20 mm² =', input: '{{input:b1}}', suffix: 'mm² ;  3 cm² 15 mm² =', input2: '{{input:b2}}', suffix2: 'mm²' }
          ],
          fields: [
            { id: 'a1', label: '8 cm² = ... mm²', accept: ['800'], displayAnswer: '800' },
            { id: 'a2', label: '800 mm² = ... cm²', accept: ['8'], displayAnswer: '8' },
            { id: 'b1', label: '2 cm² 20 mm² = ... mm²', accept: ['220'], displayAnswer: '220' },
            { id: 'b2', label: '3 cm² 15 mm² = ... mm²', accept: ['315'], displayAnswer: '315' }
          ],
          explanation: '1 cm² = 100 mm². Vậy 8 cm² = 800 mm²; 800 mm² = 8 cm²; 2 cm² 20 mm² = 220 mm²; 3 cm² 15 mm² = 315 mm².'
        },
        {
          id: 'b18-t3-c3',
          number: 'Câu 3',
          prompt: 'Diện tích mặt trên của một chiếc gọt bút chì khoảng:',
          options: [
            { value: 'A', text: 'A. 8 mm²' },
            { value: 'B', text: 'B. 8 cm²' },
            { value: 'C', text: 'C. 8 dm²' },
            { value: 'D', text: 'D. 8 m²' }
          ],
          fields: [{ id: 'f1', label: 'Đáp án đúng', accept: ['B'], displayAnswer: 'B' }],
          explanation: 'Diện tích mặt trên của chiếc gọt bút chì khoảng 8 cm² (chọn B).'
        },
        {
          id: 'b18-t3-c4',
          number: 'Câu 4',
          prompt: 'Tính diện tích của chi tiết máy dưới đây.',
          diagram: {
            type: 'svg',
            id: 'b18-t3-c4-svg',
            svg: `<svg viewBox="0 0 280 160" width="100%" style="max-width:280px;display:block;margin:auto;">
              <polygon points="50,30 140,30 140,80 230,80 230,130 50,130" fill="#93c5fd" stroke="#0f172a" stroke-width="2"/>
              <text x="95" y="22" font-size="12" font-weight="bold" text-anchor="middle" fill="#1e293b">4 mm</text>
              <text x="36" y="84" font-size="12" font-weight="bold" text-anchor="end" fill="#1e293b">4 mm</text>
              <text x="185" y="72" font-size="12" font-weight="bold" text-anchor="middle" fill="#1e293b">4 mm</text>
              <text x="238" y="108" font-size="12" font-weight="bold" text-anchor="start" fill="#1e293b">2 mm</text>
            </svg>`
          },
          fields: [{ id: 'f1', label: 'Diện tích chi tiết máy', accept: ['24', '24 mm2', '24 mm²'], unitAfter: 'mm²', displayAnswer: '24' }],
          explanation: 'Chia chi tiết máy thành hình vuông cạnh 4 mm (diện tích 4 × 4 = 16 mm²) và hình chữ nhật chiều dài 4 mm, chiều rộng 2 mm (diện tích 4 × 2 = 8 mm²). Tổng diện tích là 16 + 8 = 24 (mm²).'
        }
      ]
    },
    {
      id: 'bai-18-tiet-4',
      bai: 18,
      tiet: 4,
      title: 'Bài 18. Đề-xi-mét vuông, mét vuông, mi-li-mét vuông – Tiết 4',
      pages: [63, 64, 65],
      questions: [
        {
          id: 'b18-t4-c1',
          number: 'Câu 1',
          prompt: 'Việt có hai hình vuông cạnh 2 cm. Việt đã ghép hai hình vuông đó thành một hình chữ nhật có chiều dài là 4 cm. Vậy diện tích của hình chữ nhật đó là:',
          fields: [{ id: 'f1', label: 'Diện tích hình chữ nhật', accept: ['800', '800 mm2', '800 mm²'], unitAfter: 'mm²', displayAnswer: '800' }],
          explanation: 'Hình chữ nhật có chiều dài 4 cm, chiều rộng 2 cm nên diện tích là 4 × 2 = 8 (cm²) = 800 mm².'
        },
        {
          id: 'b18-t4-c2',
          number: 'Câu 2',
          prompt: 'Dưới đây có các hình vẽ mô tả mặt sàn (nhãn 6 m, 8 m, 9 m, 3 m, 4 m, 5 m, 2 m như trong sách). Biết diện tích phòng khách nhà An bằng diện tích phòng khách nhà Bình nhưng chu vi phòng khách nhà An lớn hơn chu vi phòng khách nhà Bình. Hỏi hình nào mô tả phòng khách nhà Bình?',
          diagram: {
            type: 'fallback',
            warning: 'Sơ đồ các mặt sàn A, B, C, D đối chiếu trực tiếp trên trang 64 sách',
            labels: ['Hình A (6 m, 8 m)', 'Hình B (9 m, 3 m, 4 m)', 'Hình C (8 m, 5 m, 2 m, 4 m)', 'Hình D (5 m, 8 m)']
          },
          options: [
            { value: 'A', text: 'A' },
            { value: 'B', text: 'B' },
            { value: 'C', text: 'C' },
            { value: 'D', text: 'D' }
          ],
          fields: [{ id: 'f1', label: 'Hình phòng khách nhà Bình', accept: ['A'], displayAnswer: 'A' }],
          explanation: 'Hình A có diện tích 8 × 6 = 48 (m²), chu vi (8 + 6) × 2 = 28 (m); hình D có diện tích 8 × 5 = 40 (m²). Đối chiếu diện tích bằng nhau và chu vi nhà Bình bé hơn nhà An -> chọn A.'
        },
        {
          id: 'b18-t4-c3',
          number: 'Câu 3',
          prompt: 'Tính diện tích của phần không tô màu trong hình dưới đây.',
          diagram: {
            type: 'svg',
            id: 'b18-t4-c3-svg',
            svg: `<svg viewBox="0 0 260 150" width="100%" style="max-width:260px;display:block;margin:auto;">
              <rect x="40" y="25" width="180" height="100" fill="#93c5fd" stroke="#0f172a" stroke-width="2"/>
              <rect x="55" y="40" width="60" height="70" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
              <rect x="145" y="40" width="60" height="70" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
              <text x="85" y="79" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a">8 mm × 2 mm</text>
              <text x="175" y="79" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a">8 mm × 2 mm</text>
            </svg>`
          },
          fields: [{ id: 'f1', label: 'Diện tích phần không tô màu', accept: ['32', '32 mm2', '32 mm²'], unitAfter: 'mm²', displayAnswer: '32' }],
          explanation: 'Mỗi phần không tô màu là hình chữ nhật có diện tích 8 × 2 = 16 (mm²). Có 2 phần không tô màu nên tổng diện tích là 16 × 2 = 32 (mm²).'
        },
        {
          id: 'b18-t4-c4',
          number: 'Câu 4',
          prompt: 'Chú Tư cần sơn một bức tường hình chữ nhật có chiều dài 5 m, chiều rộng 4 m. Biết 1 l sơn đủ để sơn 5 m². Hỏi chú Tư cần dùng bao nhiêu lít sơn để đủ sơn kín bức tường đó?',
          fields: [{ id: 'f1', label: 'Số lít sơn cần dùng', accept: ['4', '4 l', '4 lít'], unitAfter: 'l', displayAnswer: '4' }],
          explanation: 'Diện tích bức tường là 5 × 4 = 20 (m²). Số lít sơn cần dùng là 20 : 5 = 4 (l).'
        }
      ]
    },

    // ==================== BÀI 19: GIÂY, THẾ KỈ ====================
    {
      id: 'bai-19-tiet-1',
      bai: 19,
      tiet: 1,
      title: 'Bài 19. Giây, thế kỉ – Tiết 1',
      pages: [66],
      questions: [
        {
          id: 'b19-t1-c1',
          number: 'Câu 1',
          prompt: 'Viết số thích hợp vào chỗ chấm.',
          subItems: [
            { prefix: 'a) 1 phút =', input: '{{input:a1}}', suffix: 'giây ;  60 giây =', input2: '{{input:a2}}', suffix2: 'phút ;  2 phút =', input3: '{{input:a3}}', suffix3: 'giây ;  120 giây =', input4: '{{input:a4}}', suffix4: 'phút' },
            { prefix: 'b) 1 thế kỉ =', input: '{{input:b1}}', suffix: 'năm ;  100 năm =', input2: '{{input:b2}}', suffix2: 'thế kỉ ;  3 thế kỉ =', input3: '{{input:b3}}', suffix3: 'năm ;  300 năm =', input4: '{{input:b4}}', suffix4: 'thế kỉ' }
          ],
          fields: [
            { id: 'a1', label: '1 phút = ... giây', accept: ['60'], displayAnswer: '60' },
            { id: 'a2', label: '60 giây = ... phút', accept: ['1'], displayAnswer: '1' },
            { id: 'a3', label: '2 phút = ... giây', accept: ['120'], displayAnswer: '120' },
            { id: 'a4', label: '120 giây = ... phút', accept: ['2'], displayAnswer: '2' },
            { id: 'b1', label: '1 thế kỉ = ... năm', accept: ['100'], displayAnswer: '100' },
            { id: 'b2', label: '100 năm = ... thế kỉ', accept: ['1'], displayAnswer: '1' },
            { id: 'b3', label: '3 thế kỉ = ... năm', accept: ['300'], displayAnswer: '300' },
            { id: 'b4', label: '300 năm = ... thế kỉ', accept: ['3'], displayAnswer: '3' }
          ],
          explanation: '1 phút = 60 giây, 2 phút = 120 giây; 1 thế kỉ = 100 năm, 3 thế kỉ = 300 năm.'
        },
        {
          id: 'b19-t1-c2',
          number: 'Câu 2',
          prompt: 'Nối mỗi sự kiện với thế kỉ xảy ra sự kiện đó (nhập số La Mã: XX, X, I).',
          subItems: [
            { prefix: '• Người đầu tiên lên Mặt Trăng vào năm 1969 -> Thế kỉ', input: '{{input:f1}}', suffix: '' },
            { prefix: '• Kênh nhà Lê bắt đầu được đào vào năm 983 -> Thế kỉ', input: '{{input:f2}}', suffix: '' },
            { prefix: '• Hai Bà Trưng phất cờ khởi nghĩa vào năm 40 -> Thế kỉ', input: '{{input:f3}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: 'Năm 1969 thuộc thế kỉ', accept: ['XX', '20'], displayAnswer: 'XX' },
            { id: 'f2', label: 'Năm 983 thuộc thế kỉ', accept: ['X', '10'], displayAnswer: 'X' },
            { id: 'f3', label: 'Năm 40 thuộc thế kỉ', accept: ['I', '1'], displayAnswer: 'I' }
          ],
          explanation: 'Năm 1969 thuộc thế kỉ XX; năm 983 thuộc thế kỉ X; năm 40 thuộc thế kỉ I.'
        },
        {
          id: 'b19-t1-c3',
          number: 'Câu 3',
          prompt: 'Năm 1225 là năm Ất Dậu. Cứ 60 năm thì lại có một năm Ất Dậu. Vậy năm Ất Dậu tiếp theo thuộc thế kỉ:',
          fields: [{ id: 'f1', label: 'Thế kỉ (số La Mã)', accept: ['XIII', '13'], displayAnswer: 'XIII' }],
          explanation: 'Năm Ất Dậu tiếp theo là 1225 + 60 = 1285. Năm 1285 thuộc thế kỉ XIII.'
        },
        {
          id: 'b19-t1-c4',
          number: 'Câu 4',
          prompt: 'Cứ 2 giây rô-bốt lại vặn xong 1 con ốc vít. Để vặn xong 24 con ốc vít, rô-bốt cần:',
          options: [
            { value: 'A', text: 'A. 24 giây' },
            { value: 'B', text: 'B. 48 giây' },
            { value: 'C', text: 'C. 36 giây' }
          ],
          fields: [{ id: 'f1', label: 'Đáp án đúng', accept: ['B'], displayAnswer: 'B' }],
          explanation: 'Thời gian để vặn xong 24 con ốc vít là 2 × 24 = 48 (giây) -> chọn B.'
        },
        {
          id: 'b19-t1-c5',
          number: 'Câu 5',
          prompt: 'Một năm thường có 365 ngày. 365 ngày =',
          subItems: [{ prefix: '', input: '{{input:f1}}', suffix: 'tuần', input2: '{{input:f2}}', suffix2: 'ngày' }],
          fields: [
            { id: 'f1', label: 'Số tuần', accept: ['52'], displayAnswer: '52' },
            { id: 'f2', label: 'Số ngày dư', accept: ['1'], displayAnswer: '1' }
          ],
          explanation: '365 : 7 = 52 (dư 1). Vậy 365 ngày = 52 tuần 1 ngày.'
        }
      ]
    },
    {
      id: 'bai-19-tiet-2',
      bai: 19,
      tiet: 2,
      title: 'Bài 19. Giây, thế kỉ – Tiết 2',
      pages: [67],
      questions: [
        {
          id: 'b19-t2-c1',
          number: 'Câu 1',
          prompt: 'Viết số thích hợp vào chỗ chấm.',
          subItems: [
            { prefix: '• 1 tuần =', input: '{{input:f1}}', suffix: 'giờ ;  1 giờ 5 phút =', input2: '{{input:f2}}', suffix2: 'phút ;  1 phút 45 giây =', input3: '{{input:f3}}', suffix3: 'giây' },
            { prefix: '• 6 tuần =', input: '{{input:f4}}', suffix: 'ngày ;  364 ngày =', input2: '{{input:f5}}', suffix2: 'tuần ;  28 giờ =', input3: '{{input:f6}}', suffix3: 'ngày', input4: '{{input:f7}}', suffix4: 'giờ' }
          ],
          fields: [
            { id: 'f1', label: '1 tuần = ... giờ', accept: ['168'], displayAnswer: '168' },
            { id: 'f2', label: '1 giờ 5 phút = ... phút', accept: ['65'], displayAnswer: '65' },
            { id: 'f3', label: '1 phút 45 giây = ... giây', accept: ['105'], displayAnswer: '105' },
            { id: 'f4', label: '6 tuần = ... ngày', accept: ['42'], displayAnswer: '42' },
            { id: 'f5', label: '364 ngày = ... tuần', accept: ['52'], displayAnswer: '52' },
            { id: 'f6', label: '28 giờ = ... ngày', accept: ['1'], displayAnswer: '1' },
            { id: 'f7', label: '28 giờ = 1 ngày ... giờ', accept: ['4'], displayAnswer: '4' }
          ],
          explanation: '1 tuần = 7 ngày = 168 giờ; 1 giờ 5 phút = 65 phút; 1 phút 45 giây = 105 giây; 6 tuần = 42 ngày; 364 ngày = 52 tuần; 28 giờ = 1 ngày 4 giờ.'
        },
        {
          id: 'b19-t2-c2',
          number: 'Câu 2',
          prompt: 'Hội thảo kỉ niệm 700 năm vùng đất Thuận Hoá được đặt tên tổ chức vào năm 2006. Vậy vùng đất Thuận Hoá được đặt tên vào năm nào và thuộc thế kỉ nào?',
          subItems: [
            { prefix: '• Năm đặt tên:', input: '{{input:f1}}', suffix: '' },
            { prefix: '• Năm đó thuộc thế kỉ (số La Mã):', input: '{{input:f2}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: 'Năm đặt tên', accept: ['1306'], displayAnswer: '1306' },
            { id: 'f2', label: 'Thế kỉ', accept: ['XIV', '14'], displayAnswer: 'XIV' }
          ],
          explanation: '2006 - 700 = 1306. Năm 1306 thuộc thế kỉ XIV.'
        },
        {
          id: 'b19-t2-c3',
          number: 'Câu 3',
          prompt: 'Nối thời gian thích hợp với mỗi sự việc (các mốc: 25 giây, 4 giờ, 5 thế kỉ).',
          subItems: [
            { prefix: '• Bạn Châu gấp xong một chiếc áo sơ mi ->', input: '{{input:f1}}', suffix: '' },
            { prefix: '• Chú Thư lái xe từ Hà Nội lên Cao Bằng ->', input: '{{input:f2}}', suffix: '' },
            { prefix: '• Tuổi của con cá mập Greenland già nhất ->', input: '{{input:f3}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: 'Gấp áo sơ mi', accept: ['25 giây', '25'], displayAnswer: '25 giây' },
            { id: 'f2', label: 'Lái xe Hà Nội - Cao Bằng', accept: ['4 giờ', '4'], displayAnswer: '4 giờ' },
            { id: 'f3', label: 'Tuổi cá mập Greenland', accept: ['5 thế kỉ', '5'], displayAnswer: '5 thế kỉ' }
          ],
          explanation: 'Gấp áo sơ mi khoảng 25 giây; lái xe Hà Nội - Cao Bằng khoảng 4 giờ; tuổi cá mập Greenland khoảng 5 thế kỉ.'
        },
        {
          id: 'b19-t2-c4',
          number: 'Câu 4',
          prompt: 'Cánh đồng bông trồng được một vụ mỗi năm và thu hoạch được 3 tạ bông một vụ. Vậy từ đầu năm 2009 đến hết năm 2023, cánh đồng bông đó thu hoạch được bao nhiêu tạ bông?',
          fields: [{ id: 'f1', label: 'Tổng số tạ bông', accept: ['45'], unitAfter: 'tạ bông', displayAnswer: '45' }],
          explanation: 'Từ đầu năm 2009 đến hết năm 2023 có 2023 - 2009 + 1 = 15 (năm/vụ). Thu hoạch được 3 × 15 = 45 (tạ bông).'
        },
        {
          id: 'b19-t2-c5',
          number: 'Câu 5',
          prompt: 'Trong ba năm 2024, 2025, 2026 chỉ có năm 2024 là năm nhuận (366 ngày), các năm không nhuận có 365 ngày. Tổng số ngày của ba năm đó là:',
          fields: [{ id: 'f1', label: 'Tổng số ngày', accept: ['1096', '1 096'], unitAfter: 'ngày', displayAnswer: '1 096' }],
          explanation: 'Tổng số ngày của 3 năm là 366 + 365 + 365 = 1 096 (ngày).'
        }
      ]
    },

    // ==================== BÀI 20: THỰC HÀNH VÀ TRẢI NGHIỆM SỬ DỤNG MỘT SỐ ĐƠN VỊ ĐO ĐẠI LƯỢNG ====================
    {
      id: 'bai-20-tiet-1',
      bai: 20,
      tiet: 1,
      title: 'Bài 20. Thực hành và trải nghiệm sử dụng một số đơn vị đo đại lượng – Tiết 1',
      pages: [68, 69],
      questions: [
        {
          id: 'b20-t1-c1',
          number: 'Câu 1',
          prompt: 'Bốn bao đất mùn nặng 120 kg; hai túi sỏi nặng 30 kg; ba bao vụn gỗ nặng 45 kg.',
          subItems: [
            { prefix: 'a) Bốn bao đất mùn cân nặng là:', input: '{{input:a1}}', suffix: '(nhập A, B, C hoặc D: A. 2 tạ | B. 1 tạ 2 yến | C. 1 tấn 2 tạ | D. 1 200 g)' },
            { prefix: 'b) Tổng cân nặng của hai túi sỏi và ba bao vụn gỗ là 7 yến 5 kg (nhập Đ hoặc S):', input: '{{input:b1}}', suffix: '' }
          ],
          fields: [
            { id: 'a1', label: 'Câu 1a', accept: ['B'], displayAnswer: 'B' },
            { id: 'b1', label: 'Câu 1b (Đ/S)', accept: ['Đ', 'D'], displayAnswer: 'Đ' }
          ],
          explanation: '120 kg = 100 kg + 20 kg = 1 tạ 2 yến -> chọn B. Tổng sỏi và vụn gỗ: 30 + 45 = 75 kg = 7 yến 5 kg -> Đ.'
        },
        {
          id: 'b20-t1-c2',
          number: 'Câu 2',
          prompt: 'Khu đất hình chữ nhật trồng đậu có chiều dài 5 m, chiều rộng 3 m (như hình minh họa trên trang 68). Khu đất đó có diện tích là:',
          fields: [{ id: 'f1', label: 'Diện tích khu đất', accept: ['15', '15 m2', '15 m²'], unitAfter: 'm²', displayAnswer: '15' }],
          explanation: 'Diện tích khu đất hình chữ nhật là 5 × 3 = 15 (m²).'
        },
        {
          id: 'b20-t1-c3',
          number: 'Câu 3',
          prompt: 'Thời gian tưới 8 l nước: Giàn 1: 6 phút; Giàn 2: 500 giây; Giàn 3: 6 phút 10 giây. Giàn tưới chậm nhất là:',
          options: [
            { value: 'A', text: 'A. Giàn 1' },
            { value: 'B', text: 'B. Giàn 2' },
            { value: 'C', text: 'C. Giàn 3' }
          ],
          fields: [{ id: 'f1', label: 'Đáp án đúng', accept: ['B'], displayAnswer: 'B' }],
          explanation: 'Đổi: Giàn 1 = 360 giây; Giàn 2 = 500 giây; Giàn 3 = 370 giây. Vì 500 > 370 > 360 nên Giàn 2 tưới chậm nhất (chọn B).'
        },
        {
          id: 'b20-t1-c4',
          number: 'Câu 4',
          prompt: 'Men-đen làm thí nghiệm với cây đậu Hà Lan vào năm 1854.',
          subItems: [
            { prefix: 'a) Năm đó thuộc thế kỉ (số La Mã):', input: '{{input:a1}}', suffix: '' },
            { prefix: 'b) Năm 1854 là năm nhuận (nhập Đ hoặc S):', input: '{{input:b1}}', suffix: '' }
          ],
          fields: [
            { id: 'a1', label: 'Thế kỉ', accept: ['XIX', '19'], displayAnswer: 'XIX' },
            { id: 'b1', label: 'Đ/S', accept: ['S'], displayAnswer: 'S' }
          ],
          explanation: 'Năm 1854 thuộc thế kỉ XIX. Vì 1854 không chia hết cho 4 nên không phải năm nhuận -> S.'
        }
      ]
    },
    {
      id: 'bai-20-tiet-2',
      bai: 20,
      tiet: 2,
      title: 'Bài 20. Thực hành và trải nghiệm sử dụng một số đơn vị đo đại lượng – Tiết 2',
      pages: [69, 70],
      questions: [
        {
          id: 'b20-t2-c1',
          number: 'Câu 1',
          prompt: 'Diện tích của cái sân khoảng:',
          options: [
            { value: 'A', text: 'A. 40 mm²' },
            { value: 'B', text: 'B. 40 cm²' },
            { value: 'C', text: 'C. 40 dm²' },
            { value: 'D', text: 'D. 40 m²' }
          ],
          fields: [{ id: 'f1', label: 'Đáp án đúng', accept: ['D'], displayAnswer: 'D' }],
          explanation: 'Diện tích cái sân phù hợp nhất là 40 m² (chọn D).'
        },
        {
          id: 'b20-t2-c2',
          number: 'Câu 2',
          prompt: 'Bể nước có ghi năm xây là 2018.',
          subItems: [
            { prefix: 'a) Cái bể nước được xây vào thế kỉ (số La Mã):', input: '{{input:a1}}', suffix: '' },
            { prefix: 'b) Tính đến năm 2026, cái bể nước đã xây được', input: '{{input:b1}}', suffix: 'năm.' }
          ],
          fields: [
            { id: 'a1', label: 'Thế kỉ', accept: ['XXI', '21'], displayAnswer: 'XXI' },
            { id: 'b1', label: 'Số năm', accept: ['8'], displayAnswer: '8' }
          ],
          explanation: 'Năm 2018 thuộc thế kỉ XXI. Tính đến năm 2026 là 2026 - 2018 = 8 năm.'
        },
        {
          id: 'b20-t2-c3',
          number: 'Câu 3',
          prompt: 'Hệ thống ống tưới gồm các đoạn 2 m, 4 m, 1 m và 3 m. Mỗi mét ống giá 10 000 đồng.',
          diagram: {
            type: 'svg',
            id: 'b20-t2-c3-svg',
            svg: `<svg viewBox="0 0 360 130" width="100%" style="max-width:360px;display:block;margin:auto;">
              <polyline points="40,20 40,105 185,105 185,60 320,60" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linejoin="round"/>
              <text x="26" y="66" font-size="12" font-weight="bold" fill="#0f172a">2 m</text>
              <text x="112" y="120" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a">4 m</text>
              <text x="172" y="86" font-size="12" font-weight="bold" text-anchor="end" fill="#0f172a">1 m</text>
              <text x="252" y="50" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a">3 m</text>
            </svg>`
          },
          subItems: [
            { prefix: 'a) Tổng chiều dài ống nhựa khoảng:', input: '{{input:a1}}', suffix: 'm' },
            { prefix: 'b) Tổng số tiền cần trả:', input: '{{input:b1}}', suffix: 'đồng' }
          ],
          fields: [
            { id: 'a1', label: 'Chiều dài ống', accept: ['10'], displayAnswer: '10' },
            { id: 'b1', label: 'Tiền cần trả', accept: ['100000', '100 000', '100.000'], displayAnswer: '100 000' }
          ],
          explanation: 'Tổng độ dài ống là 2 + 4 + 1 + 3 = 10 (m). Tiền phải trả là 10 × 10 000 = 100 000 (đồng).'
        },
        {
          id: 'b20-t2-c4',
          number: 'Câu 4',
          prompt: '90 giây bằng bao nhiêu phút bao nhiêu giây? (Ví dụ: gấp quần áo, so đũa có thể làm trong 90 giây).',
          subItems: [{ prefix: '90 giây =', input: '{{input:f1}}', suffix: 'phút', input2: '{{input:f2}}', suffix2: 'giây' }],
          fields: [
            { id: 'f1', label: 'Số phút', accept: ['1'], displayAnswer: '1' },
            { id: 'f2', label: 'Số giây', accept: ['30'], displayAnswer: '30' }
          ],
          explanation: '1 phút = 60 giây nên 90 giây = 1 phút 30 giây.'
        }
      ]
    },
    {
      id: 'bai-20-tiet-3',
      bai: 20,
      tiet: 3,
      title: 'Bài 20. Thực hành và trải nghiệm sử dụng một số đơn vị đo đại lượng – Tiết 3',
      pages: [70, 71],
      questions: [
        {
          id: 'b20-t3-c1',
          number: 'Câu 1',
          prompt: 'Mua 8 lon nước ngọt (mỗi lon 375 ml, giá 16 000 đồng/lon) hết bao nhiêu tiền? (Hoặc 3 chai mỗi chai 1 250 ml, giá 29 000 đồng/chai hết bao nhiêu tiền?)',
          fields: [
            {
              id: 'f1',
              label: 'Số tiền phải trả',
              accept: ['128000', '128 000', '128.000', '87000', '87 000', '87.000'],
              unitAfter: 'đồng',
              displayAnswer: '128 000 (8 lon) hoặc 87 000 (3 chai)'
            }
          ],
          explanation: 'Mua 8 lon (8 × 375 ml = 3 000 ml = 3 l) hết 16 000 × 8 = 128 000 đồng; mua 3 chai (3 × 1 250 ml = 3 750 ml) hết 29 000 × 3 = 87 000 đồng.'
        },
        {
          id: 'b20-t3-c2',
          number: 'Câu 2',
          prompt: 'Sàn nhà chịu được cân nặng tối đa là 18 yến. Vậy sàn nhà chịu được cân nặng không quá:',
          fields: [{ id: 'f1', label: 'Cân nặng tối đa', accept: ['180'], unitAfter: 'kg', displayAnswer: '180' }],
          explanation: '1 yến = 10 kg nên 18 yến = 180 kg.'
        },
        {
          id: 'b20-t3-c3',
          number: 'Câu 3',
          prompt: 'Cánh cửa hình chữ nhật H có chiều rộng 8 dm, chiều dài 16 dm; khoét 4 ô chữ nhật mỗi ô rộng 2 dm, dài 3 dm.',
          diagram: {
            type: 'svg',
            id: 'b20-t3-c3-svg',
            svg: `<svg viewBox="0 0 220 210" width="100%" style="max-width:220px;display:block;margin:auto;">
              <rect x="45" y="22" width="110" height="175" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
              <text x="100" y="14" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">8 dm</text>
              <text x="165" y="112" font-size="11" font-weight="bold" fill="#0f172a">16 dm</text>
              <rect x="62" y="42" width="28" height="34" fill="#93c5fd" stroke="#0f172a" stroke-width="1.5"/>
              <rect x="110" y="42" width="28" height="34" fill="#93c5fd" stroke="#0f172a" stroke-width="1.5"/>
              <rect x="62" y="88" width="28" height="34" fill="#93c5fd" stroke="#0f172a" stroke-width="1.5"/>
              <rect x="110" y="88" width="28" height="34" fill="#93c5fd" stroke="#0f172a" stroke-width="1.5"/>
              <text x="76" y="38" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f172a">2 dm</text>
              <text x="56" y="62" font-size="10" font-weight="bold" text-anchor="end" fill="#0f172a">3 dm</text>
            </svg>`
          },
          subItems: [
            { prefix: '• Diện tích của cả cánh cửa là:', input: '{{input:f1}}', suffix: 'dm²' },
            { prefix: '• Phần diện tích bị khoét là:', input: '{{input:f2}}', suffix: 'dm²' }
          ],
          fields: [
            { id: 'f1', label: 'Diện tích cả cánh cửa', accept: ['128'], displayAnswer: '128' },
            { id: 'f2', label: 'Diện tích bị khoét', accept: ['24'], displayAnswer: '24' }
          ],
          explanation: 'Diện tích cánh cửa là 8 × 16 = 128 (dm²). Diện tích 1 ô là 2 × 3 = 6 (dm²), 4 ô bị khoét có diện tích 6 × 4 = 24 (dm²).'
        },
        {
          id: 'b20-t3-c4',
          number: 'Câu 4',
          prompt: 'Gấp 8 chú ngựa (mỗi con 90 giây) và 6 chú vẹt (mỗi con 80 giây). Thời gian gấp xong là:',
          fields: [{ id: 'f1', label: 'Tổng thời gian', accept: ['1200', '1 200', '1.200'], unitAfter: 'giây', displayAnswer: '1 200' }],
          explanation: 'Thời gian gấp 8 chú ngựa là 90 × 8 = 720 (giây); 6 chú vẹt là 80 × 6 = 480 (giây). Tổng cộng: 720 + 480 = 1 200 (giây).'
        }
      ]
    },

    // ==================== BÀI 21: LUYỆN TẬP CHUNG ====================
    {
      id: 'bai-21-tiet-1',
      bai: 21,
      tiet: 1,
      title: 'Bài 21. Luyện tập chung – Tiết 1',
      pages: [72, 73],
      questions: [
        {
          id: 'b21-t1-c1',
          number: 'Câu 1',
          prompt: 'Viết số thích hợp vào chỗ chấm.',
          subItems: [
            { prefix: 'a) 6 m² =', input: '{{input:a1}}', suffix: 'dm² ;  600 dm² =', input2: '{{input:a2}}', suffix2: 'm²' },
            { prefix: 'b) 4 cm² =', input: '{{input:b1}}', suffix: 'mm² ;  400 mm² =', input2: '{{input:b2}}', suffix2: 'cm²' },
            { prefix: 'c) 7 m² 15 dm² =', input: '{{input:c1}}', suffix: 'dm² ;  5 cm² 4 mm² =', input2: '{{input:c2}}', suffix2: 'mm²' }
          ],
          fields: [
            { id: 'a1', label: '6 m² = ... dm²', accept: ['600'], displayAnswer: '600' },
            { id: 'a2', label: '600 dm² = ... m²', accept: ['6'], displayAnswer: '6' },
            { id: 'b1', label: '4 cm² = ... mm²', accept: ['400'], displayAnswer: '400' },
            { id: 'b2', label: '400 mm² = ... cm²', accept: ['4'], displayAnswer: '4' },
            { id: 'c1', label: '7 m² 15 dm² = ... dm²', accept: ['715'], displayAnswer: '715' },
            { id: 'c2', label: '5 cm² 4 mm² = ... mm²', accept: ['504'], displayAnswer: '504' }
          ],
          explanation: '6 m² = 600 dm²; 600 dm² = 6 m²; 4 cm² = 400 mm²; 400 mm² = 4 cm²; 7 m² 15 dm² = 715 dm²; 5 cm² 4 mm² = 504 mm².'
        },
        {
          id: 'b21-t1-c2',
          number: 'Câu 2',
          prompt: 'Viết số thích hợp vào chỗ chấm.',
          subItems: [
            { prefix: 'a) 8 yến 7 kg =', input: '{{input:a1}}', suffix: 'kg ;  5 yến 2 kg =', input2: '{{input:a2}}', suffix2: 'kg' },
            { prefix: 'b) 1 tạ 30 kg =', input: '{{input:b1}}', suffix: 'kg ;  2 tạ 5 yến =', input2: '{{input:b2}}', suffix2: 'yến' },
            { prefix: 'c) 9 tấn =', input: '{{input:c1}}', suffix: 'tạ ;  2 tấn 13 kg =', input2: '{{input:c2}}', suffix2: 'kg' }
          ],
          fields: [
            { id: 'a1', label: '8 yến 7 kg = ... kg', accept: ['87'], displayAnswer: '87' },
            { id: 'a2', label: '5 yến 2 kg = ... kg', accept: ['52'], displayAnswer: '52' },
            { id: 'b1', label: '1 tạ 30 kg = ... kg', accept: ['130'], displayAnswer: '130' },
            { id: 'b2', label: '2 tạ 5 yến = ... yến', accept: ['25'], displayAnswer: '25' },
            { id: 'c1', label: '9 tấn = ... tạ', accept: ['90'], displayAnswer: '90' },
            { id: 'c2', label: '2 tấn 13 kg = ... kg', accept: ['2013', '2 013'], displayAnswer: '2 013' }
          ],
          explanation: '8 yến 7 kg = 87 kg; 5 yến 2 kg = 52 kg; 1 tạ 30 kg = 130 kg; 2 tạ 5 yến = 25 yến; 9 tấn = 90 tạ; 2 tấn 13 kg = 2 013 kg.'
        },
        {
          id: 'b21-t1-c3',
          number: 'Câu 3',
          prompt: 'Khu vườn diện tích 5 000 m² chia đều thành 5 phần. Cứ mỗi 1 000 m² thu được 160 kg đậu nành.',
          subItems: [
            { prefix: 'a) Diện tích mỗi phần là:', input: '{{input:a1}}', suffix: 'm²' },
            { prefix: 'b) Cô Trà thu hoạch được tất cả:', input: '{{input:b1}}', suffix: 'yến đậu nành' }
          ],
          fields: [
            { id: 'a1', label: 'Diện tích mỗi phần', accept: ['1000', '1 000'], displayAnswer: '1 000' },
            { id: 'b1', label: 'Số yến đậu nành', accept: ['80'], displayAnswer: '80' }
          ],
          explanation: 'Mỗi phần rộng 5 000 : 5 = 1 000 (m²). Tổng đậu nành thu được: 160 × 5 = 800 (kg) = 80 yến.'
        },
        {
          id: 'b21-t1-c4',
          number: 'Câu 4',
          prompt: 'Chị Dung lột vỏ một con tôm hết 6 giây. Hỏi chị ấy cần bao nhiêu giây để lột vỏ 7 con tôm?',
          fields: [{ id: 'f1', label: 'Số giây', accept: ['42'], unitAfter: 'giây', displayAnswer: '42' }],
          explanation: 'Thời gian lột vỏ 7 con tôm là 6 × 7 = 42 (giây).'
        }
      ]
    },
    {
      id: 'bai-21-tiet-2',
      bai: 21,
      tiet: 2,
      title: 'Bài 21. Luyện tập chung – Tiết 2',
      pages: [73, 74],
      questions: [
        {
          id: 'b21-t2-c1',
          number: 'Câu 1',
          prompt: 'Viết số thích hợp vào chỗ chấm.',
          subItems: [
            { prefix: 'a) 9 thế kỉ =', input: '{{input:a1}}', suffix: 'năm ;  3 phút =', input2: '{{input:a2}}', suffix2: 'giây' },
            { prefix: 'b) 900 năm =', input: '{{input:b1}}', suffix: 'thế kỉ ;  67 giây =', input2: '{{input:b2}}', suffix2: 'phút', input3: '{{input:b3}}', suffix3: 'giây' }
          ],
          fields: [
            { id: 'a1', label: '9 thế kỉ = ... năm', accept: ['900'], displayAnswer: '900' },
            { id: 'a2', label: '3 phút = ... giây', accept: ['180'], displayAnswer: '180' },
            { id: 'b1', label: '900 năm = ... thế kỉ', accept: ['9'], displayAnswer: '9' },
            { id: 'b2', label: '67 giây = ... phút', accept: ['1'], displayAnswer: '1' },
            { id: 'b3', label: '67 giây = 1 phút ... giây', accept: ['7'], displayAnswer: '7' }
          ],
          explanation: '9 thế kỉ = 900 năm; 3 phút = 180 giây; 900 năm = 9 thế kỉ; 67 giây = 1 phút 7 giây.'
        },
        {
          id: 'b21-t2-c2',
          number: 'Câu 2',
          prompt: 'Thím Tư có 2 tạ thóc, bán 8 yến mua 10 con vịt giống. Sau hai tháng mỗi con vịt ăn hết 3 kg thóc; sau đó thím bán đi 2 con vịt (mỗi con 85 000 đồng).',
          subItems: [
            { prefix: '• Lúc đó thím Tư còn lại:', input: '{{input:f1}}', suffix: 'kg thóc' },
            { prefix: '• Tiền bán vịt của thím Tư là:', input: '{{input:f2}}', suffix: 'đồng' }
          ],
          fields: [
            { id: 'f1', label: 'Số kg thóc còn lại', accept: ['90'], displayAnswer: '90' },
            { id: 'f2', label: 'Tiền bán vịt', accept: ['170000', '170 000', '170.000'], displayAnswer: '170 000' }
          ],
          explanation: '2 tạ = 200 kg; bán 8 yến = 80 kg -> còn 120 kg. 10 con vịt ăn 3 × 10 = 30 kg -> còn 120 - 30 = 90 kg thóc. Bán 2 con vịt được 85 000 × 2 = 170 000 đồng.'
        },
        {
          id: 'b21-t2-c3',
          number: 'Câu 3',
          prompt: 'Chi tiết máy gồm phần chữ nhật 15 mm × 6 mm và phần nhô lên 3 mm × 4 mm (như hình vẽ trang 74). Diện tích của chi tiết máy đó là:',
          fields: [{ id: 'f1', label: 'Diện tích chi tiết máy', accept: ['102'], unitAfter: 'mm²', displayAnswer: '102' }],
          explanation: 'Diện tích phần dưới là 15 × 6 = 90 (mm²); diện tích phần trên là 3 × 4 = 12 (mm²). Tổng diện tích: 90 + 12 = 102 (mm²).'
        },
        {
          id: 'b21-t2-c5',
          number: 'Câu 5',
          prompt: 'Bộ sách Lịch triều hiến chương loại chí biên soạn năm 1809. Dịp kỉ niệm 500 năm vào năm nào và thuộc thế kỉ nào?',
          subItems: [
            { prefix: '• Năm kỉ niệm 500 năm:', input: '{{input:f1}}', suffix: '' },
            { prefix: '• Thuộc thế kỉ (số La Mã):', input: '{{input:f2}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: 'Năm kỉ niệm', accept: ['2309', '2 309'], displayAnswer: '2 309' },
            { id: 'f2', label: 'Thế kỉ', accept: ['XXIV', '24'], displayAnswer: 'XXIV' }
          ],
          explanation: '1809 + 500 = 2309. Năm 2309 thuộc thế kỉ XXIV.'
        }
      ]
    },

    // ==================== BÀI 22: PHÉP CỘNG CÁC SỐ CÓ NHIỀU CHỮ SỐ ====================
    {
      id: 'bai-22-tiet-1',
      bai: 22,
      tiet: 1,
      title: 'Bài 22. Phép cộng các số có nhiều chữ số – Tiết 1',
      pages: [75, 76],
      questions: [
        {
          id: 'b22-t1-c1',
          number: 'Câu 1',
          prompt: 'Tính kết quả các phép tính.',
          subItems: [
            { prefix: '• 32 000 + 5 000 =', input: '{{input:f1}}', suffix: '' },
            { prefix: '• 7 420 + 6 380 =', input: '{{input:f2}}', suffix: '' },
            { prefix: '• 26 085 + 2 490 =', input: '{{input:f3}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: '32 000 + 5 000', accept: ['37000', '37 000'], displayAnswer: '37 000' },
            { id: 'f2', label: '7 420 + 6 380', accept: ['13800', '13 800'], displayAnswer: '13 800' },
            { id: 'f3', label: '26 085 + 2 490', accept: ['28575', '28 575'], displayAnswer: '28 575' }
          ],
          explanation: '32 000 + 5 000 = 37 000; 7 420 + 6 380 = 13 800; 26 085 + 2 490 = 28 575.'
        },
        {
          id: 'b22-t1-c2',
          number: 'Câu 2',
          prompt: 'Đặt tính rồi tính.',
          subItems: [
            { prefix: '• 5 218 + 4 071 =', input: '{{input:f1}}', suffix: '' },
            { prefix: '• 53 728 + 6 251 =', input: '{{input:f2}}', suffix: '' },
            { prefix: '• 152 367 + 437 432 =', input: '{{input:f3}}', suffix: '' },
            { prefix: '• 360 738 + 582 352 =', input: '{{input:f4}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: '5 218 + 4 071', accept: ['9289', '9 289'], displayAnswer: '9 289' },
            { id: 'f2', label: '53 728 + 6 251', accept: ['59979', '59 979'], displayAnswer: '59 979' },
            { id: 'f3', label: '152 367 + 437 432', accept: ['589799', '589 799'], displayAnswer: '589 799' },
            { id: 'f4', label: '360 738 + 582 352', accept: ['943090', '943 090'], displayAnswer: '943 090' }
          ],
          explanation: '5 218 + 4 071 = 9 289; 53 728 + 6 251 = 59 979; 152 367 + 437 432 = 589 799; 360 738 + 582 352 = 943 090.'
        },
        {
          id: 'b22-t1-c3',
          number: 'Câu 3',
          prompt: 'Ngày thứ nhất có 215 382 lượt truy cập, ngày thứ hai nhiều hơn ngày thứ nhất 20 213 lượt truy cập.',
          subItems: [
            { prefix: 'a) Ngày thứ hai có:', input: '{{input:a1}}', suffix: 'lượt truy cập' },
            { prefix: 'b) Cả hai ngày có:', input: '{{input:b1}}', suffix: 'lượt truy cập' }
          ],
          fields: [
            { id: 'a1', label: 'Lượt truy cập ngày thứ hai', accept: ['235595', '235 595'], displayAnswer: '235 595' },
            { id: 'b1', label: 'Lượt truy cập cả hai ngày', accept: ['450977', '450 977'], displayAnswer: '450 977' }
          ],
          explanation: 'Ngày thứ hai: 215 382 + 20 213 = 235 595 (lượt). Cả hai ngày: 215 382 + 235 595 = 450 977 (lượt).'
        },
        {
          id: 'b22-t1-c4',
          number: 'Câu 4',
          prompt: 'Rô-bốt xuất phát từ ô trung tâm (số 4) trên bảng 5×5, đi theo cạnh (không đi chéo, không lặp ô) để tạo số có 6 chữ số.',
          diagram: {
            type: 'svg',
            id: 'b22-t1-c4-svg',
            svg: `<svg viewBox="0 0 250 250" width="100%" style="max-width:250px;display:block;margin:auto;">
              ${[
                ['1','2','0','7','3'],
                ['3','5','4','2','0'],
                ['4','3','4','1','3'],
                ['7','8','2','4','2'],
                ['5','0','3','1','2']
              ].map((row, r) => row.map((val, c) => {
                const isCenter = r === 2 && c === 2;
                return `<rect x="${c*46+10}" y="${r*46+10}" width="46" height="46" fill="${isCenter ? '#fde68a' : '#f8fafc'}" stroke="#334155" stroke-width="1.5"/>
                        <text x="${c*46+33}" y="${r*46+39}" font-size="15" font-weight="bold" text-anchor="middle" fill="#0f172a">${val}</text>`;
              }).join('')).join('')}
            </svg>`
          },
          subItems: [
            { prefix: '• Số lớn nhất có sáu chữ số:', input: '{{input:f1}}', suffix: '' },
            { prefix: '• Số bé nhất có sáu chữ số:', input: '{{input:f2}}', suffix: '' },
            { prefix: '• Tổng của hai số đó:', input: '{{input:f3}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: 'Số lớn nhất', accept: ['453478', '453 478', '454378', '454 378'], displayAnswer: '454 378' },
            { id: 'f2', label: 'Số bé nhất', accept: ['412031', '412 031', '420315', '420 315'], displayAnswer: '412 031' },
            { id: 'f3', label: 'Tổng hai số', accept: ['866409', '866 409', '874693', '874 693'], displayAnswer: '866 409' }
          ],
          explanation: 'Xuất phát từ ô trung tâm (số 4), đi theo các ô kề cạnh: số lớn nhất tạo được là 454 378, số bé nhất là 412 031, tổng hai số là 866 409.'
        }
      ]
    },
    {
      id: 'bai-22-tiet-2',
      bai: 22,
      tiet: 2,
      title: 'Bài 22. Phép cộng các số có nhiều chữ số – Tiết 2',
      pages: [77, 78],
      questions: [
        {
          id: 'b22-t2-c1',
          number: 'Câu 1',
          prompt: 'Đặt tính rồi tính.',
          subItems: [
            { prefix: '• 6 705 + 826 =', input: '{{input:f1}}', suffix: '' },
            { prefix: '• 625 280 + 26 342 =', input: '{{input:f2}}', suffix: '' },
            { prefix: '• 627 924 + 128 036 =', input: '{{input:f3}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: '6 705 + 826', accept: ['7531', '7 531'], displayAnswer: '7 531' },
            { id: 'f2', label: '625 280 + 26 342', accept: ['651622', '651 622'], displayAnswer: '651 622' },
            { id: 'f3', label: '627 924 + 128 036', accept: ['755960', '755 960'], displayAnswer: '755 960' }
          ],
          explanation: '6 705 + 826 = 7 531; 625 280 + 26 342 = 651 622; 627 924 + 128 036 = 755 960.'
        },
        {
          id: 'b22-t2-c2',
          number: 'Câu 2',
          prompt: 'Bảng giá đồ chơi: Xe buýt 73 000 đ; Ô tô đua F1 35 000 đ; Máy bay 42 000 đ; Tàu thuỷ 20 000 đ.',
          subItems: [
            { prefix: 'a) Với 100 000 đồng, mua được xe buýt và đồ chơi nào? (A, B hoặc C):', input: '{{input:a1}}', suffix: '' },
            { prefix: 'b) Mua hai đồ chơi nào hết nhiều tiền nhất? (A, B hoặc C):', input: '{{input:b1}}', suffix: '' }
          ],
          fields: [
            { id: 'a1', label: 'Câu 2a', accept: ['C'], displayAnswer: 'C' },
            { id: 'b1', label: 'Câu 2b', accept: ['A'], displayAnswer: 'A' }
          ],
          explanation: '73 000 + 20 000 = 93 000 ≤ 100 000 -> chọn C (Tàu thuỷ). 35 000 + 42 000 = 77 000 đ lớn nhất trong các cặp ở câu b -> chọn A.'
        },
        {
          id: 'b22-t2-c4',
          number: 'Câu 4',
          prompt: 'Cầu thang có các bậc: 25 340, 25 360, 25 380, 25 400, 25 420, 25 440, 25 460. Chuột túi nhảy hai bước, mỗi bước nhảy qua hai bậc.',
          subItems: [
            { prefix: 'a) Chuột túi nhảy đến các bậc ghi số:', input: '{{input:a1}}', suffix: '' },
            { prefix: 'b) Tổng các số thu được ở câu a là:', input: '{{input:b1}}', suffix: '' }
          ],
          fields: [
            {
              id: 'a1',
              label: 'Các bậc nhảy đến',
              accept: [{ type: 'sequence', items: ['25400', '25460'], unordered: true }, '25400, 25460', '25 400, 25 460'],
              displayAnswer: '25 400 và 25 460'
            },
            { id: 'b1', label: 'Tổng hai bậc', accept: ['50860', '50 860'], displayAnswer: '50 860' }
          ],
          explanation: 'Bước 1 nhảy qua 25 360 và 25 380 đến bậc 25 400; bước 2 nhảy qua 25 420 và 25 440 đến bậc 25 460. Tổng: 25 400 + 25 460 = 50 860.'
        }
      ]
    },

    // ==================== BÀI 23: PHÉP TRỪ CÁC SỐ CÓ NHIỀU CHỮ SỐ ====================
    {
      id: 'bai-23-tiet-1',
      bai: 23,
      tiet: 1,
      title: 'Bài 23. Phép trừ các số có nhiều chữ số – Tiết 1',
      pages: [79, 80],
      questions: [
        {
          id: 'b23-t1-c1',
          number: 'Câu 1',
          prompt: 'Đặt tính rồi tính.',
          subItems: [
            { prefix: '• 74 825 - 3 562 =', input: '{{input:f1}}', suffix: '' },
            { prefix: '• 627 395 - 416 343 =', input: '{{input:f2}}', suffix: '' },
            { prefix: '• 687 240 - 563 513 =', input: '{{input:f3}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: '74 825 - 3 562', accept: ['71263', '71 263'], displayAnswer: '71 263' },
            { id: 'f2', label: '627 395 - 416 343', accept: ['211052', '211 052'], displayAnswer: '211 052' },
            { id: 'f3', label: '687 240 - 563 513', accept: ['123727', '123 727'], displayAnswer: '123 727' }
          ],
          explanation: '74 825 - 3 562 = 71 263; 627 395 - 416 343 = 211 052; 687 240 - 563 513 = 123 727.'
        },
        {
          id: 'b23-t1-c2',
          number: 'Câu 2',
          prompt: 'Trong 1 giờ máy bay đi được 800 000 m, ô tô đi được 80 000 m. Trong 1 giờ máy bay đi được nhiều hơn ô tô số mét là:',
          fields: [{ id: 'f1', label: 'Số mét chênh lệch', accept: ['720000', '720 000', '720.000'], unitAfter: 'm', displayAnswer: '720 000' }],
          explanation: '800 000 - 80 000 = 720 000 (m).'
        },
        {
          id: 'b23-t1-c3',
          number: 'Câu 3',
          prompt: 'Tàu màu trắng chở 247 560 l dầu, tàu màu đỏ chở 85 500 l dầu. Tàu màu trắng chở nhiều hơn tàu màu đỏ bao nhiêu lít dầu?',
          fields: [{ id: 'f1', label: 'Số lít nhiều hơn', accept: ['162060', '162 060', '162.060'], unitAfter: 'l', displayAnswer: '162 060' }],
          explanation: '247 560 - 85 500 = 162 060 (l).'
        },
        {
          id: 'b23-t1-c4',
          number: 'Câu 4',
          prompt: 'Cá voi xanh nặng 188 230 kg, voi nặng 4 500 kg. Cá voi xanh nặng hơn voi bao nhiêu ki-lô-gam?',
          options: [
            { value: 'A', text: 'A. 183 730 kg' },
            { value: 'B', text: 'B. 184 730 kg' },
            { value: 'C', text: 'C. 184 330 kg' }
          ],
          fields: [{ id: 'f1', label: 'Đáp án đúng', accept: ['A'], displayAnswer: 'A' }],
          explanation: '188 230 - 4 500 = 183 730 (kg) -> chọn A.'
        }
      ]
    },
    {
      id: 'bai-23-tiet-2',
      bai: 23,
      tiet: 2,
      title: 'Bài 23. Phép trừ các số có nhiều chữ số – Tiết 2',
      pages: [80, 81],
      questions: [
        {
          id: 'b23-t2-c1',
          number: 'Câu 1',
          prompt: 'Điền số thích hợp vào bảng (Số bị trừ - Số trừ = Hiệu).',
          subItems: [
            { prefix: '• Cột 1: 672 829 - 41 320 =', input: '{{input:f1}}', suffix: '' },
            { prefix: '• Cột 2: 782 025 - 62 023 =', input: '{{input:f2}}', suffix: '' },
            { prefix: '• Cột 3: 627 000 - ... = 316 000 -> Số trừ là:', input: '{{input:f3}}', suffix: '' },
            { prefix: '• Cột 4: ... - 128 000 = 521 000 -> Số bị trừ là:', input: '{{input:f4}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: 'Hiệu cột 1', accept: ['631509', '631 509'], displayAnswer: '631 509' },
            { id: 'f2', label: 'Hiệu cột 2', accept: ['720002', '720 002'], displayAnswer: '720 002' },
            { id: 'f3', label: 'Số trừ cột 3', accept: ['311000', '311 000'], displayAnswer: '311 000' },
            { id: 'f4', label: 'Số bị trừ cột 4', accept: ['649000', '649 000'], displayAnswer: '649 000' }
          ],
          explanation: '672 829 - 41 320 = 631 509; 782 025 - 62 023 = 720 002; 627 000 - 316 000 = 311 000; 521 000 + 128 000 = 649 000.'
        },
        {
          id: 'b23-t2-c3',
          number: 'Câu 3',
          prompt: 'Cô Lan mua bưởi hết 150 000 đồng, mua táo hết 120 000 đồng, đưa tờ 500 000 đồng. Người bán hàng phải trả lại cô Lan bao nhiêu tiền?',
          fields: [{ id: 'f1', label: 'Tiền trả lại', accept: ['230000', '230 000', '230.000'], unitAfter: 'đồng', displayAnswer: '230 000' }],
          explanation: 'Tổng tiền mua hoa quả là 150 000 + 120 000 = 270 000 (đồng). Tiền trả lại: 500 000 - 270 000 = 230 000 (đồng).'
        },
        {
          id: 'b23-t2-c4',
          number: 'Câu 4',
          prompt: 'Rô-bốt viết số 7 132 956, xoá đi 1 chữ số để được số có 6 chữ số.',
          subItems: [
            { prefix: '• Số lớn nhất có thể:', input: '{{input:f1}}', suffix: '' },
            { prefix: '• Số bé nhất có thể:', input: '{{input:f2}}', suffix: '' },
            { prefix: '• Hiệu của số lớn nhất và số bé nhất:', input: '{{input:f3}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: 'Số lớn nhất', accept: ['732956', '732 956'], displayAnswer: '732 956' },
            { id: 'f2', label: 'Số bé nhất', accept: ['132956', '132 956'], displayAnswer: '132 956' },
            { id: 'f3', label: 'Hiệu hai số', accept: ['600000', '600 000'], displayAnswer: '600 000' }
          ],
          explanation: 'Xoá chữ số 1 được số lớn nhất 732 956; xoá chữ số 7 được số bé nhất 132 956. Hiệu: 732 956 - 132 956 = 600 000.'
        }
      ]
    },

    // ==================== BÀI 24: TÍNH CHẤT GIAO HOÁN VÀ KẾT HỢP CỦA PHÉP CỘNG ====================
    {
      id: 'bai-24-tiet-1',
      bai: 24,
      tiet: 1,
      title: 'Bài 24. Tính chất giao hoán và kết hợp của phép cộng – Tiết 1',
      pages: [82, 83],
      questions: [
        {
          id: 'b24-t1-c1',
          number: 'Câu 1',
          prompt: 'Không thực hiện phép tính, viết kết quả (biết 871 + 918 = 1 789; 6 311 + 1 949 = 8 260; 84 + 8 371 = 8 455).',
          subItems: [
            { prefix: '• 918 + 871 =', input: '{{input:f1}}', suffix: '' },
            { prefix: '• 1 949 + 6 311 =', input: '{{input:f2}}', suffix: '' },
            { prefix: '• 8 371 + 84 =', input: '{{input:f3}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: '918 + 871', accept: ['1789', '1 789'], displayAnswer: '1 789' },
            { id: 'f2', label: '1 949 + 6 311', accept: ['8260', '8 260'], displayAnswer: '8 260' },
            { id: 'f3', label: '8 371 + 84', accept: ['8455', '8 455'], displayAnswer: '8 455' }
          ],
          explanation: 'Áp dụng tính chất giao hoán của phép cộng: đổi chỗ các số hạng thì tổng không thay đổi.'
        },
        {
          id: 'b24-t1-c4',
          number: 'Câu 4',
          prompt: 'Tính bằng cách thuận tiện.',
          subItems: [
            { prefix: 'a) 8 + 9 + 2 =', input: '{{input:a1}}', suffix: '' },
            { prefix: 'b) 28 + 93 + 72 =', input: '{{input:b1}}', suffix: '' },
            { prefix: 'c) 90 + 76 + 10 =', input: '{{input:c1}}', suffix: '' },
            { prefix: 'd) 50 + 98 + 50 =', input: '{{input:d1}}', suffix: '' }
          ],
          fields: [
            { id: 'a1', label: '8 + 9 + 2', accept: ['19'], displayAnswer: '19' },
            { id: 'b1', label: '28 + 93 + 72', accept: ['193'], displayAnswer: '193' },
            { id: 'c1', label: '90 + 76 + 10', accept: ['176'], displayAnswer: '176' },
            { id: 'd1', label: '50 + 98 + 50', accept: ['198'], displayAnswer: '198' }
          ],
          explanation: 'a) (8 + 2) + 9 = 10 + 9 = 19; b) (28 + 72) + 93 = 100 + 93 = 193; c) (90 + 10) + 76 = 100 + 76 = 176; d) (50 + 50) + 98 = 100 + 98 = 198.'
        }
      ]
    },
    {
      id: 'bai-24-tiet-2',
      bai: 24,
      tiet: 2,
      title: 'Bài 24. Tính chất giao hoán và kết hợp của phép cộng – Tiết 2',
      pages: [83, 84],
      questions: [
        {
          id: 'b24-t2-c1',
          number: 'Câu 1',
          prompt: 'Tính giá trị của (a + b) + c và a + (b + c).',
          subItems: [
            { prefix: '• Với a = 41, b = 17, c = 33:', input: '{{input:f1}}', suffix: '' },
            { prefix: '• Với a = 192, b = 401, c = 339:', input: '{{input:f2}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: 'Giá trị với 41, 17, 33', accept: ['91'], displayAnswer: '91' },
            { id: 'f2', label: 'Giá trị với 192, 401, 339', accept: ['932'], displayAnswer: '932' }
          ],
          explanation: '(41 + 17) + 33 = 58 + 33 = 91; (192 + 401) + 339 = 593 + 339 = 932.'
        },
        {
          id: 'b24-t2-c2',
          number: 'Câu 2',
          prompt: 'Tính bằng cách thuận tiện.',
          subItems: [
            { prefix: '• 83 + 450 + 50 =', input: '{{input:f1}}', suffix: '' },
            { prefix: '• 800 + 381 + 200 =', input: '{{input:f2}}', suffix: '' },
            { prefix: '• 25 + 982 + 75 =', input: '{{input:f3}}', suffix: '' },
            { prefix: '• 70 + 75 + 30 + 25 =', input: '{{input:f4}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: '83 + 450 + 50', accept: ['583'], displayAnswer: '583' },
            { id: 'f2', label: '800 + 381 + 200', accept: ['1381', '1 381'], displayAnswer: '1 381' },
            { id: 'f3', label: '25 + 982 + 75', accept: ['1082', '1 082'], displayAnswer: '1 082' },
            { id: 'f4', label: '70 + 75 + 30 + 25', accept: ['200'], displayAnswer: '200' }
          ],
          explanation: '83 + (450 + 50) = 583; (800 + 200) + 381 = 1 381; (25 + 75) + 982 = 1 082; (70 + 30) + (75 + 25) = 200.'
        },
        {
          id: 'b24-t2-c3',
          number: 'Câu 3',
          prompt: 'Viết số hoặc chữ thích hợp vào chỗ chấm.',
          subItems: [
            { prefix: '• 81 + 3 + a =', input: '{{input:f1}}', suffix: '+ 3 + 81' },
            { prefix: '• (92 + 73) + 8 =', input: '{{input:f2}}', suffix: '+ (8 + 92)' },
            { prefix: '• a + (b + c) = (a +', input: '{{input:f3}}', suffix: ') + c' },
            { prefix: '• a + b + c + d = a + b + (', input: '{{input:f4}}', suffix: '+ d)' }
          ],
          fields: [
            { id: 'f1', label: 'Ô 1', accept: ['a'], displayAnswer: 'a' },
            { id: 'f2', label: 'Ô 2', accept: ['73'], displayAnswer: '73' },
            { id: 'f3', label: 'Ô 3', accept: ['b'], displayAnswer: 'b' },
            { id: 'f4', label: 'Ô 4', accept: ['c'], displayAnswer: 'c' }
          ],
          explanation: 'Áp dụng tính chất giao hoán và kết hợp của phép cộng: a; 73; b; c.'
        },
        {
          id: 'b24-t2-c4',
          number: 'Câu 4',
          prompt: 'Tính tổng sau bằng cách thuận tiện: 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 =',
          fields: [{ id: 'f1', label: 'Tổng', accept: ['45'], displayAnswer: '45' }],
          explanation: '(1 + 9) + (2 + 8) + (3 + 7) + (4 + 6) + 5 = 10 + 10 + 10 + 10 + 5 = 45.'
        }
      ]
    },
    {
      id: 'bai-24-tiet-3',
      bai: 24,
      tiet: 3,
      title: 'Bài 24. Tính chất giao hoán và kết hợp của phép cộng – Tiết 3',
      pages: [84, 85],
      questions: [
        {
          id: 'b24-t3-c1',
          number: 'Câu 1',
          prompt: 'Viết số hoặc chữ thích hợp vào chỗ chấm.',
          subItems: [
            { prefix: 'a) 817 + 819 = 819 +', input: '{{input:a1}}', suffix: '' },
            { prefix: 'b)', input: '{{input:b1}}', suffix: '+ 2 022 = 2 022 + 2 021' },
            { prefix: 'c) a + b + c = b + (c +', input: '{{input:c1}}', suffix: ')' },
            { prefix: 'd) 87 + 15 + 13 + 85 = (87 +', input: '{{input:d1}}', suffix: ') + (15 + 85)' }
          ],
          fields: [
            { id: 'a1', label: '1a', accept: ['817'], displayAnswer: '817' },
            { id: 'b1', label: '1b', accept: ['2021', '2 021'], displayAnswer: '2 021' },
            { id: 'c1', label: '1c', accept: ['a'], displayAnswer: 'a' },
            { id: 'd1', label: '1d', accept: ['13'], displayAnswer: '13' }
          ],
          explanation: '817; 2 021; a; 13.'
        },
        {
          id: 'b24-t3-c2',
          number: 'Câu 2',
          prompt: 'Tính bằng cách thuận tiện.',
          subItems: [
            { prefix: 'a) 125 + 831 + 875 =', input: '{{input:a1}}', suffix: '' },
            { prefix: 'b) 31 + 34 + 36 + 39 =', input: '{{input:b1}}', suffix: '' },
            { prefix: 'c) 700 + 983 + 300 =', input: '{{input:c1}}', suffix: '' },
            { prefix: 'd) 30 + 40 + 60 + 70 =', input: '{{input:d1}}', suffix: '' }
          ],
          fields: [
            { id: 'a1', label: '2a', accept: ['1831', '1 831'], displayAnswer: '1 831' },
            { id: 'b1', label: '2b', accept: ['140'], displayAnswer: '140' },
            { id: 'c1', label: '2c', accept: ['1983', '1 983'], displayAnswer: '1 983' },
            { id: 'd1', label: '2d', accept: ['200'], displayAnswer: '200' }
          ],
          explanation: 'a) (125 + 875) + 831 = 1 831; b) (31 + 39) + (34 + 36) = 140; c) (700 + 300) + 983 = 1 983; d) (30 + 70) + (40 + 60) = 200.'
        },
        {
          id: 'b24-t3-c3',
          number: 'Câu 3',
          prompt: 'Tính giá trị của biểu thức a + b + c + d.',
          subItems: [
            { prefix: 'a) Với a = 400, b = 999, c = 600, d = 1:', input: '{{input:a1}}', suffix: '' },
            { prefix: 'b) Với a = 75, b = 80, c = 20, d = 25:', input: '{{input:b1}}', suffix: '' }
          ],
          fields: [
            { id: 'a1', label: '3a', accept: ['2000', '2 000'], displayAnswer: '2 000' },
            { id: 'b1', label: '3b', accept: ['200'], displayAnswer: '200' }
          ],
          explanation: 'a) (400 + 600) + (999 + 1) = 1 000 + 1 000 = 2 000; b) (75 + 25) + (80 + 20) = 100 + 100 = 200.'
        },
        {
          id: 'b24-t3-c4',
          number: 'Câu 4',
          prompt: 'Cửa hàng A bán ô: ngày thứ nhất 75 chiếc, ngày thứ hai 119 chiếc, ngày thứ ba 25 chiếc. Trong ba ngày cửa hàng bán được bao nhiêu chiếc ô?',
          fields: [{ id: 'f1', label: 'Tổng số chiếc ô', accept: ['219'], unitAfter: 'chiếc ô', displayAnswer: '219' }],
          explanation: '75 + 119 + 25 = (75 + 25) + 119 = 100 + 119 = 219 (chiếc ô).'
        }
      ]
    },

    // ==================== BÀI 25: TÌM HAI SỐ BIẾT TỔNG VÀ HIỆU CỦA HAI SỐ ĐÓ ====================
    {
      id: 'bai-25-tiet-1',
      bai: 25,
      tiet: 1,
      title: 'Bài 25. Tìm hai số biết tổng và hiệu của hai số đó – Tiết 1',
      pages: [86, 87],
      questions: [
        {
          id: 'b25-t1-c1',
          number: 'Câu 1',
          prompt: 'Trên sân cả gà và vịt có 120 con, gà nhiều hơn vịt 40 con. Hỏi có bao nhiêu con gà, bao nhiêu con vịt?',
          subItems: [
            { prefix: '• Số gà:', input: '{{input:f1}}', suffix: 'con' },
            { prefix: '• Số vịt:', input: '{{input:f2}}', suffix: 'con' }
          ],
          fields: [
            { id: 'f1', label: 'Số gà', accept: ['80'], displayAnswer: '80' },
            { id: 'f2', label: 'Số vịt', accept: ['40'], displayAnswer: '40' }
          ],
          explanation: 'Số gà là (120 + 40) : 2 = 80 (con). Số vịt là 80 - 40 = 40 (con).'
        },
        {
          id: 'b25-t1-c2',
          number: 'Câu 2',
          prompt: 'Tổng số tuổi của hai mẹ con là 35 tuổi, mẹ hơn con 25 tuổi. Hỏi năm nay mẹ bao nhiêu tuổi, con bao nhiêu tuổi?',
          subItems: [
            { prefix: '• Tuổi mẹ:', input: '{{input:f1}}', suffix: 'tuổi' },
            { prefix: '• Tuổi con:', input: '{{input:f2}}', suffix: 'tuổi' }
          ],
          fields: [
            { id: 'f1', label: 'Tuổi mẹ', accept: ['30'], displayAnswer: '30' },
            { id: 'f2', label: 'Tuổi con', accept: ['5'], displayAnswer: '5' }
          ],
          explanation: 'Tuổi mẹ là (35 + 25) : 2 = 30 (tuổi). Tuổi con là 30 - 25 = 5 (tuổi).'
        },
        {
          id: 'b25-t1-c3',
          number: 'Câu 3',
          prompt: 'Có 26 con chim đậu trên hai cành cây. Cành trên ít hơn cành dưới 8 con. Hỏi có bao nhiêu con chim đậu ở cành dưới?',
          fields: [{ id: 'f1', label: 'Số chim cành dưới', accept: ['17'], unitAfter: 'con', displayAnswer: '17' }],
          explanation: 'Số chim đậu ở cành dưới là (26 + 8) : 2 = 17 (con).'
        }
      ]
    },
    {
      id: 'bai-25-tiet-2',
      bai: 25,
      tiet: 2,
      title: 'Bài 25. Tìm hai số biết tổng và hiệu của hai số đó – Tiết 2',
      pages: [87, 88],
      questions: [
        {
          id: 'b25-t2-c1',
          number: 'Câu 1',
          prompt: 'Lớp học võ có 42 bạn, nữ nhiều hơn nam 2 bạn. Hỏi có bao nhiêu bạn nữ, bao nhiêu bạn nam?',
          subItems: [
            { prefix: '• Số bạn nữ:', input: '{{input:f1}}', suffix: 'bạn' },
            { prefix: '• Số bạn nam:', input: '{{input:f2}}', suffix: 'bạn' }
          ],
          fields: [
            { id: 'f1', label: 'Số bạn nữ', accept: ['22'], displayAnswer: '22' },
            { id: 'f2', label: 'Số bạn nam', accept: ['20'], displayAnswer: '20' }
          ],
          explanation: 'Số bạn nữ là (42 + 2) : 2 = 22 (bạn). Số bạn nam là 22 - 2 = 20 (bạn).'
        },
        {
          id: 'b25-t2-c2',
          number: 'Câu 2',
          prompt: 'Hình chữ nhật có nửa chu vi là 15 cm, chiều dài hơn chiều rộng 3 cm. Tính diện tích hình chữ nhật đó.',
          fields: [{ id: 'f1', label: 'Diện tích hình chữ nhật', accept: ['54', '54 cm2', '54 cm²'], unitAfter: 'cm²', displayAnswer: '54' }],
          explanation: 'Chiều dài là (15 + 3) : 2 = 9 (cm); chiều rộng là 9 - 3 = 6 (cm). Diện tích là 9 × 6 = 54 (cm²).'
        },
        {
          id: 'b25-t2-c3',
          number: 'Câu 3',
          prompt: 'Ba đợt có 170 học sinh đi tham quan: đợt 1 nhiều hơn đợt 2 là 10 bạn, đợt 3 có 50 bạn. Hỏi mỗi đợt có bao nhiêu học sinh?',
          subItems: [
            { prefix: '• Đợt thứ nhất:', input: '{{input:f1}}', suffix: 'bạn' },
            { prefix: '• Đợt thứ hai:', input: '{{input:f2}}', suffix: 'bạn' },
            { prefix: '• Đợt thứ ba:', input: '{{input:f3}}', suffix: 'bạn' }
          ],
          fields: [
            { id: 'f1', label: 'Đợt 1', accept: ['65'], displayAnswer: '65' },
            { id: 'f2', label: 'Đợt 2', accept: ['55'], displayAnswer: '55' },
            { id: 'f3', label: 'Đợt 3', accept: ['50'], displayAnswer: '50' }
          ],
          explanation: 'Tổng số học sinh đợt 1 và đợt 2 là 170 - 50 = 120 (bạn). Đợt 1 có (120 + 10) : 2 = 65 (bạn); đợt 2 có 65 - 10 = 55 (bạn); đợt 3 có 50 bạn.'
        },
        {
          id: 'b25-t2-c4',
          number: 'Câu 4',
          prompt: 'Hai số chẵn liên tiếp có tổng là 46. Tìm hai số chẵn liên tiếp đó.',
          subItems: [
            { prefix: '• Số chẵn bé:', input: '{{input:f1}}', suffix: '' },
            { prefix: '• Số chẵn lớn:', input: '{{input:f2}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: 'Số chẵn bé', accept: ['22'], displayAnswer: '22' },
            { id: 'f2', label: 'Số chẵn lớn', accept: ['24'], displayAnswer: '24' }
          ],
          explanation: 'Hai số chẵn liên tiếp hơn kém nhau 2 đơn vị. Số lớn là (46 + 2) : 2 = 24; số bé là 24 - 2 = 22.'
        }
      ]
    },

    // ==================== BÀI 26: LUYỆN TẬP CHUNG ====================
    {
      id: 'bai-26-tiet-1',
      bai: 26,
      tiet: 1,
      title: 'Bài 26. Luyện tập chung – Tiết 1',
      pages: [89, 90],
      questions: [
        {
          id: 'b26-t1-c1',
          number: 'Câu 1',
          prompt: 'Tính nhẩm.',
          subItems: [
            { prefix: 'a) 20 000 000 + 500 000 - 6 000 000 =', input: '{{input:a1}}', suffix: '' },
            { prefix: 'b) 7 000 000 + (3 000 000 - 500 000) =', input: '{{input:b1}}', suffix: '' },
            { prefix: 'c) 300 000 - 50 000 + 700 000 =', input: '{{input:c1}}', suffix: '' },
            { prefix: 'd) 5 000 000 - (40 000 - 30 000) =', input: '{{input:d1}}', suffix: '' }
          ],
          fields: [
            { id: 'a1', label: '1a', accept: ['14500000', '14 500 000'], displayAnswer: '14 500 000' },
            { id: 'b1', label: '1b', accept: ['9500000', '9 500 000'], displayAnswer: '9 500 000' },
            { id: 'c1', label: '1c', accept: ['950000', '950 000'], displayAnswer: '950 000' },
            { id: 'd1', label: '1d', accept: ['4990000', '4 990 000'], displayAnswer: '4 990 000' }
          ],
          explanation: 'a) 14 500 000; b) 9 500 000; c) 950 000; d) 4 990 000.'
        },
        {
          id: 'b26-t1-c2',
          number: 'Câu 2',
          prompt: 'Đ, S? (Nhập Đ hoặc S).',
          subItems: [
            { prefix: 'a) 9 841 000 - 5 000 000 = 4 841 000 ->', input: '{{input:a1}}', suffix: '' },
            { prefix: 'b) 2 396 517 - 449 085 = 2 153 572 ->', input: '{{input:b1}}', suffix: '' },
            { prefix: 'c) 4 281 004 + 1 205 019 = 5 486 023 ->', input: '{{input:c1}}', suffix: '' }
          ],
          fields: [
            { id: 'a1', label: '2a', accept: ['Đ', 'D'], displayAnswer: 'Đ' },
            { id: 'b1', label: '2b', accept: ['S'], displayAnswer: 'S' },
            { id: 'c1', label: '2c', accept: ['Đ', 'D'], displayAnswer: 'Đ' }
          ],
          explanation: 'a) Đ; b) 2 396 517 - 449 085 = 1 947 432 nên ghi 2 153 572 là S; c) Đ.'
        },
        {
          id: 'b26-t1-c3',
          number: 'Câu 3',
          prompt: 'Tính kết quả các phép tính.',
          subItems: [
            { prefix: '• 81 - 56 =', input: '{{input:f1}}', suffix: '' },
            { prefix: '• 1 000 000 - 999 905 =', input: '{{input:f2}}', suffix: '' },
            { prefix: '• 100 000 000 - 99 999 992 =', input: '{{input:f3}}', suffix: '' },
            { prefix: '• 8 279 476 - 7 565 942 =', input: '{{input:f4}}', suffix: '' },
            { prefix: '• 308 + 208 =', input: '{{input:f5}}', suffix: '' },
            { prefix: '• 16 183 + 39 141 =', input: '{{input:f6}}', suffix: '' },
            { prefix: '• 1 872 + 4 430 =', input: '{{input:f7}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: '81 - 56', accept: ['25'], displayAnswer: '25' },
            { id: 'f2', label: '1 000 000 - 999 905', accept: ['95'], displayAnswer: '95' },
            { id: 'f3', label: '100 000 000 - 99 999 992', accept: ['8'], displayAnswer: '8' },
            { id: 'f4', label: '8 279 476 - 7 565 942', accept: ['713534', '713 534'], displayAnswer: '713 534' },
            { id: 'f5', label: '308 + 208', accept: ['516'], displayAnswer: '516' },
            { id: 'f6', label: '16 183 + 39 141', accept: ['55324', '55 324'], displayAnswer: '55 324' },
            { id: 'f7', label: '1 872 + 4 430', accept: ['6302', '6 302'], displayAnswer: '6 302' }
          ],
          explanation: '81 - 56 = 25; 1 000 000 - 999 905 = 95; 100 000 000 - 99 999 992 = 8; 8 279 476 - 7 565 942 = 713 534; 308 + 208 = 516; 16 183 + 39 141 = 55 324; 1 872 + 4 430 = 6 302.'
        },
        {
          id: 'b26-t1-c4',
          number: 'Câu 4',
          prompt: 'Sách giá 125 000 đồng/cuốn, mua 2 cuốn cùng loại được giảm 30 000 đồng. Mai phải trả bao nhiêu tiền?',
          fields: [{ id: 'f1', label: 'Tiền phải trả', accept: ['220000', '220 000', '220.000'], unitAfter: 'đồng', displayAnswer: '220 000' }],
          explanation: 'Giá 2 cuốn sách là 125 000 × 2 = 250 000 (đồng). Sau khi giảm 30 000 đồng, Mai phải trả 250 000 - 30 000 = 220 000 (đồng).'
        }
      ]
    },
    {
      id: 'bai-26-tiet-2',
      bai: 26,
      tiet: 2,
      title: 'Bài 26. Luyện tập chung – Tiết 2',
      pages: [90, 91, 92],
      questions: [
        {
          id: 'b26-t2-c1',
          number: 'Câu 1',
          prompt: 'Đặt tính rồi tính.',
          subItems: [
            { prefix: '• 87 172 + 18 383 =', input: '{{input:f1}}', suffix: '' },
            { prefix: '• 183 991 + 283 807 =', input: '{{input:f2}}', suffix: '' },
            { prefix: '• 1 824 449 - 482 729 =', input: '{{input:f3}}', suffix: '' },
            { prefix: '• 48 182 183 - 17 529 092 =', input: '{{input:f4}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: '87 172 + 18 383', accept: ['105555', '105 555'], displayAnswer: '105 555' },
            { id: 'f2', label: '183 991 + 283 807', accept: ['467798', '467 798'], displayAnswer: '467 798' },
            { id: 'f3', label: '1 824 449 - 482 729', accept: ['1341720', '1 341 720'], displayAnswer: '1 341 720' },
            { id: 'f4', label: '48 182 183 - 17 529 092', accept: ['30653091', '30 653 091'], displayAnswer: '30 653 091' }
          ],
          explanation: '87 172 + 18 383 = 105 555; 183 991 + 283 807 = 467 798; 1 824 449 - 482 729 = 1 341 720; 48 182 183 - 17 529 092 = 30 653 091.'
        },
        {
          id: 'b26-t2-c2',
          number: 'Câu 2',
          prompt: 'Tính bằng cách thuận tiện.',
          subItems: [
            { prefix: 'a) 981 827 110 + 59 498 118 - 81 827 110 =', input: '{{input:a1}}', suffix: '' },
            { prefix: 'b) 78 000 + 18 298 + 2 000 =', input: '{{input:b1}}', suffix: '' }
          ],
          fields: [
            { id: 'a1', label: '2a', accept: ['959498118', '959 498 118'], displayAnswer: '959 498 118' },
            { id: 'b1', label: '2b', accept: ['98298', '98 298'], displayAnswer: '98 298' }
          ],
          explanation: 'a) (981 827 110 - 81 827 110) + 59 498 118 = 900 000 000 + 59 498 118 = 959 498 118; b) (78 000 + 2 000) + 18 298 = 80 000 + 18 298 = 98 298.'
        },
        {
          id: 'b26-t2-c4',
          number: 'Câu 4',
          prompt: 'Cô Huyền có 11 500 000 đồng, mua máy giá 2 750 000 đồng, sau đó bán lại giá 3 250 000 đồng. Sau khi bán cô Huyền có bao nhiêu tiền?',
          fields: [{ id: 'f1', label: 'Số tiền của cô Huyền', accept: ['12000000', '12 000 000', '12.000.000'], unitAfter: 'đồng', displayAnswer: '12 000 000' }],
          explanation: 'Số tiền còn lại sau khi mua: 11 500 000 - 2 750 000 = 8 750 000 (đồng). Sau khi bán: 8 750 000 + 3 250 000 = 12 000 000 (đồng).'
        },
        {
          id: 'b26-t2-c5',
          number: 'Câu 5',
          prompt: 'Từ dãy thẻ số 2 - 0 - 1 - 5 - 0 - 8 - 0 - 8 (số 20 150 808), mỗi lượt đổi chỗ hai tấm thẻ để được số 80 080 215. Cần ít nhất mấy lượt đổi chỗ?',
          fields: [{ id: 'f1', label: 'Số lượt ít nhất', accept: ['3'], unitAfter: 'lượt', displayAnswer: '3' }],
          explanation: 'Cần ít nhất 3 lượt đổi chỗ hai tấm thẻ để đưa các chữ số về đúng vị trí tạo thành số 80 080 215.'
        }
      ]
    },
    {
      id: 'bai-26-tiet-3',
      bai: 26,
      tiet: 3,
      title: 'Bài 26. Luyện tập chung – Tiết 3',
      pages: [92, 93],
      questions: [
        {
          id: 'b26-t3-c1',
          number: 'Câu 1',
          prompt: 'Đặt tính rồi tính.',
          subItems: [
            { prefix: '• 87 819 993 - 17 903 987 =', input: '{{input:f1}}', suffix: '' },
            { prefix: '• 9 813 441 - 807 290 =', input: '{{input:f2}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: '87 819 993 - 17 903 987', accept: ['69916006', '69 916 006'], displayAnswer: '69 916 006' },
            { id: 'f2', label: '9 813 441 - 807 290', accept: ['9006151', '9 006 151'], displayAnswer: '9 006 151' }
          ],
          explanation: '87 819 993 - 17 903 987 = 69 916 006; 9 813 441 - 807 290 = 9 006 151.'
        },
        {
          id: 'b26-t3-c2',
          number: 'Câu 2',
          prompt: 'Hoá đơn 1: 47 000 + 133 000 + 53 000 (ghi Tổng 300 000); Hoá đơn 2: 11 000 + 5 000 + 84 500 = 100 500; Hoá đơn 3: 13 000 + 7 500 + 27 500 = 48 000. Hoá đơn nào tính sai giá tiền?',
          options: [
            { value: 'A', text: 'A. Hoá đơn 1' },
            { value: 'B', text: 'B. Hoá đơn 2' },
            { value: 'C', text: 'C. Hoá đơn 3' }
          ],
          fields: [{ id: 'f1', label: 'Hoá đơn tính sai', accept: ['A'], displayAnswer: 'A' }],
          explanation: 'Hoá đơn 1 có tổng đúng là 47 000 + 133 000 + 53 000 = 233 000 đồng, ghi 300 000 đồng là sai -> chọn A.'
        },
        {
          id: 'b26-t3-c3',
          number: 'Câu 3',
          prompt: 'Sách tô màu giá 45 000 đồng, hộp bút màu nhiều hơn giá sách 5 000 đồng. Bảo Ngọc mua cả hai món phải trả bao nhiêu tiền?',
          fields: [{ id: 'f1', label: 'Số tiền phải trả', accept: ['95000', '95 000', '95.000'], unitAfter: 'đồng', displayAnswer: '95 000' }],
          explanation: 'Giá hộp bút màu là 45 000 + 5 000 = 50 000 (đồng). Tổng số tiền phải trả là 45 000 + 50 000 = 95 000 (đồng).'
        },
        {
          id: 'b26-t3-c4',
          number: 'Câu 4',
          prompt: 'Nam và Việt quyên góp được 30 kg giấy vụn, Nam ít hơn Việt 6 kg. Hỏi mỗi bạn quyên góp được bao nhiêu ki-lô-gam giấy vụn?',
          subItems: [
            { prefix: '• Việt quyên góp:', input: '{{input:f1}}', suffix: 'kg' },
            { prefix: '• Nam quyên góp:', input: '{{input:f2}}', suffix: 'kg' }
          ],
          fields: [
            { id: 'f1', label: 'Giấy vụn của Việt', accept: ['18'], displayAnswer: '18' },
            { id: 'f2', label: 'Giấy vụn của Nam', accept: ['12'], displayAnswer: '12' }
          ],
          explanation: 'Việt quyên góp được (30 + 6) : 2 = 18 (kg). Nam quyên góp được 18 - 6 = 12 (kg).'
        }
      ]
    }
  ];

  // ==================== ENGINE HIỂN THỊ & CHẤM BÀI (KHÔNG ĐIỀN SẴN ĐÁP ÁN) ====================
  const Batch3Engine = {
    lessons: BATCH_3_LESSONS,
    grader: SmartGrader,
    renderer: DiagramRenderer,

    renderFieldInput(fieldId, unitAfter) {
      const unitHtml = unitAfter ? `<span class="vbt-unit-after">${unitAfter}</span>` : '';
      return `<input type="text" class="vbt-blank-input" data-field-id="${fieldId}" value="" autocomplete="off" placeholder="..." />${unitHtml}`;
    },

    bindTemplateInputs(templateStr, fields) {
      const fieldMap = new Map(fields.map((f) => [f.id, f]));
      return templateStr.replace(/\{\{input:([a-zA-Z0-9_-]+)\}\}/g, (_, fid) => {
        const f = fieldMap.get(fid);
        return this.renderFieldInput(fid, f ? f.unitAfter : '');
      });
    },

    renderQuestionHTML(q) {
      const diagramHtml = q.diagram ? this.renderer.render(q.diagram) : '';
      let bodyHtml = '';

      if (q.tableSpec) {
        const ths = q.tableSpec.headers.map((h) => `<th>${h}</th>`).join('');
        const trs = q.tableSpec.rows
          .map((row) => {
            const tds = row.map((cell) => `<td>${this.bindTemplateInputs(cell, q.fields || [])}</td>`).join('');
            return `<tr>${tds}</tr>`;
          })
          .join('');
        bodyHtml += `<table class="vbt-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
      }

      if (q.subItems && q.subItems.length > 0) {
        bodyHtml += q.subItems
          .map((item) => {
            const rawLine = [
              item.prefix || '',
              item.input || '',
              item.suffix || '',
              item.input2 || '',
              item.suffix2 || '',
              item.input3 || '',
              item.suffix3 || '',
              item.input4 || '',
              item.suffix4 || ''
            ].join(' ');
            return `<div class="vbt-subitem">${this.bindTemplateInputs(rawLine, q.fields || [])}</div>`;
          })
          .join('');
      } else if (q.options && q.options.length > 0) {
        const mainField = (q.fields && q.fields[0]) ? q.fields[0].id : 'f1';
        bodyHtml += `
          <div class="vbt-options" data-target-field="${mainField}">
            ${q.options
              .map(
                (opt) =>
                  `<label class="vbt-option-item"><input type="radio" name="opt_${q.id}" value="${opt.value}" data-sync-field="${mainField}" /> <span>${opt.text}</span></label>`
              )
              .join('')}
          </div>
        `;
      } else if (q.fields && q.fields.length > 0) {
        const f = q.fields[0];
        bodyHtml += `<div class="vbt-single-input">${this.renderFieldInput(f.id, f.unitAfter)}</div>`;
      }

      return `
        <div class="vbt-question-card" data-question-id="${q.id}">
          <div class="vbt-question-header"><strong>${q.number}:</strong> ${q.prompt}</div>
          ${diagramHtml}
          <div class="vbt-question-body">${bodyHtml}</div>
          <div class="vbt-feedback" data-feedback-for="${q.id}" style="display:none;"></div>
        </div>
      `;
    },

    renderLessonHTML(lessonId) {
      const lesson = this.lessons.find((l) => l.id === lessonId);
      if (!lesson) return `<p>Không tìm thấy bài học: ${lessonId}</p>`;
      return `
        <div class="vbt-lesson-container" data-lesson-id="${lesson.id}">
          <div class="vbt-lesson-header">
            <h3>${lesson.title}</h3>
            <span class="vbt-page-tag">Sách trang ${lesson.pages.join(', ')}</span>
          </div>
          <div class="vbt-questions-list">
            ${lesson.questions.map((q) => this.renderQuestionHTML(q)).join('')}
          </div>
          <div class="vbt-lesson-actions">
            <button type="button" class="vbt-btn-grade" onclick="Batch3Engine.gradeLesson('${lesson.id}')">Chấm bài</button>
            <button type="button" class="vbt-btn-reset" onclick="Batch3Engine.resetLesson('${lesson.id}')">Làm lại</button>
          </div>
          <div class="vbt-lesson-summary" data-summary-for="${lesson.id}" style="display:none;"></div>
        </div>
      `;
    },

    collectAnswers(containerEl) {
      const map = {};
      containerEl.querySelectorAll('input[type="radio"]:checked').forEach((radio) => {
        const fid = radio.getAttribute('data-sync-field');
        if (fid) map[fid] = radio.value;
      });
      containerEl.querySelectorAll('input.vbt-blank-input').forEach((inp) => {
        const fid = inp.getAttribute('data-field-id');
        if (fid) map[fid] = inp.value;
      });
      return map;
    },

    gradeLesson(lessonId) {
      const container = document.querySelector(`.vbt-lesson-container[data-lesson-id="${lessonId}"]`);
      const lesson = this.lessons.find((l) => l.id === lessonId);
      if (!container || !lesson) return;

      let correctCount = 0;

      lesson.questions.forEach((q) => {
        const qCard = container.querySelector(`.vbt-question-card[data-question-id="${q.id}"]`);
        const answers = this.collectAnswers(qCard);
        const result = this.grader.gradeQuestion(q, answers);
        if (result.isCorrect) correctCount++;

        qCard.classList.remove('is-correct', 'is-wrong');
        qCard.classList.add(result.isCorrect ? 'is-correct' : 'is-wrong');

        const fbEl = qCard.querySelector(`.vbt-feedback[data-feedback-for="${q.id}"]`);
        if (fbEl) {
          const detailLines = result.details
            .map(
              (d) =>
                `<div class="vbt-fb-row ${d.isCorrect ? 'ok' : 'err'}">
                  <span>${d.label}: <b>${d.userAnswer || '(chưa nhập)'}</b></span>
                  ${d.isCorrect ? '<span>✓ Đúng</span>' : `<span>✗ Đáp án: <b>${d.displayAnswer}</b></span>`}
                </div>`
            )
            .join('');

          fbEl.innerHTML = `
            <div class="vbt-fb-status">${result.isCorrect ? '✓ Làm đúng toàn bộ câu!' : '✗ Cần xem lại đáp án:'}</div>
            ${detailLines}
            ${q.explanation ? `<div class="vbt-fb-explain"><b>Giải thích:</b> ${q.explanation}</div>` : ''}
          `;
          fbEl.style.display = 'block';
        }
      });

      const summaryEl = container.querySelector(`.vbt-lesson-summary[data-summary-for="${lessonId}"]`);
      if (summaryEl) {
        summaryEl.innerHTML = `Kết quả: <strong>${correctCount}/${lesson.questions.length}</strong> câu đúng.`;
        summaryEl.style.display = 'block';
      }
    },

    resetLesson(lessonId) {
      const container = document.querySelector(`.vbt-lesson-container[data-lesson-id="${lessonId}"]`);
      if (!container) return;
      container.querySelectorAll('input.vbt-blank-input').forEach((inp) => {
        inp.value = '';
      });
      container.querySelectorAll('input[type="radio"]').forEach((r) => {
        r.checked = false;
      });
      container.querySelectorAll('.vbt-question-card').forEach((card) => {
        card.classList.remove('is-correct', 'is-wrong');
      });
      container.querySelectorAll('.vbt-feedback').forEach((fb) => {
        fb.innerHTML = '';
        fb.style.display = 'none';
      });
      const summaryEl = container.querySelector(`.vbt-lesson-summary[data-summary-for="${lessonId}"]`);
      if (summaryEl) {
        summaryEl.innerHTML = '';
        summaryEl.style.display = 'none';
      }
    }
  };

  global.BATCH_3_LESSONS = BATCH_3_LESSONS;
  global.SmartGrader = SmartGrader;
  global.DiagramRenderer = DiagramRenderer;
  global.Batch3Engine = Batch3Engine;
})(typeof window !== 'undefined' ? window : globalThis);
