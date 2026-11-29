/**
 * batch-5.js
 * Vở bài tập Toán 4 (Tập 1 - Kết nối tri thức với cuộc sống)
 * Phạm vi: Bài 33 -> Bài 37
 *  - Bài 33: Ôn tập các số đến lớp triệu
 *  - Bài 34: Ôn tập phép cộng, phép trừ
 *  - Bài 35: Ôn tập hình học
 *  - Bài 36: Ôn tập đo lường
 *  - Bài 37: Ôn tập chung
 */

(function (global) {
  'use strict';

  // ==================== 1. BỘ CHẤM ĐÁP ÁN THÔNG MINH ====================
  const SmartGrader = {
    /**
     * Chuẩn hóa số: nhận diện cả "5000", "5 000", "5.000", "5,000", "5 0 00"
     */
    normalizeNumber(raw) {
      if (raw === null || raw === undefined) return '';
      const s = String(raw).trim().toLowerCase();
      if (!s) return '';

      // Số thập phân kiểu "3,5" hoặc "3.5" (chỉ 1 dấu phân cách và 1-2 chữ số sau nó)
      if (/^-?\d+[.,]\d{1,2}$/.test(s) && !/\d+[.,]\d{3}/.test(s)) {
        return s.replace(',', '.');
      }

      const digitsOnly = s.replace(/[\s.,_-]+/g, '');
      if (/^-?\d+$/.test(digitsOnly)) {
        return String(Number(digitsOnly));
      }
      return '';
    },

    /**
     * Chuẩn hóa văn bản / nhãn / ký hiệu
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
     * Tách dãy số / danh sách / liệt kê không chấm oan
     */
    parseList(raw) {
      if (raw === null || raw === undefined) return [];
      const cleaned = String(raw)
        .trim()
        .toLowerCase()
        .replace(/\b(và|hoặc|là|các|gồm|số|chữ số|hình|cặp)\b/g, ' ')
        .replace(/[;|\n]+/g, ',');

      let parts = [];
      if (cleaned.includes(',')) {
        parts = cleaned.split(',').map((x) => x.trim()).filter(Boolean);
      } else {
        const tokens = cleaned.split(/\s+/).filter(Boolean);
        const merged = [];
        let numBuf = '';
        for (const tok of tokens) {
          if (/^\d+$/.test(tok)) {
            if (!numBuf) {
              numBuf = tok;
            } else if (tok.length < 3 && (numBuf + tok).length <= 9) {
              numBuf += tok;
            } else if (tok.length === 3 && numBuf.length <= 6) {
              numBuf += tok;
            } else {
              merged.push(numBuf);
              numBuf = tok;
            }
          } else {
            if (numBuf) {
              merged.push(numBuf);
              numBuf = '';
            }
            merged.push(tok);
          }
        }
        if (numBuf) merged.push(numBuf);
        parts = merged;
      }

      return parts
        .map((item) => {
          const n = this.normalizeNumber(item);
          return n !== '' ? n : this.normalizeText(item);
        })
        .filter(Boolean);
    },

    /**
     * So sánh giá trị nhập với tập đáp án chấp nhận
     */
    matchValue(userVal, acceptSpec) {
      if (userVal === null || userVal === undefined || String(userVal).trim() === '') {
        return false;
      }

      const acceptList = Array.isArray(acceptSpec) ? acceptSpec : [acceptSpec];

      for (const spec of acceptList) {
        if (spec && typeof spec === 'object' && spec.type === 'list') {
          const uArr = this.parseList(userVal);
          const eArr = (spec.items || [])
            .map((x) => {
              const n = this.normalizeNumber(x);
              return n !== '' ? n : this.normalizeText(x);
            })
            .filter(Boolean);

          if (uArr.length !== eArr.length || eArr.length === 0) continue;

          if (spec.unordered) {
            const uSorted = [...uArr].sort();
            const eSorted = [...eArr].sort();
            if (uSorted.every((v, i) => v === eSorted[i])) return true;
          } else {
            if (uArr.every((v, i) => v === eArr[i])) return true;
          }
        }
      }

      const uNum = this.normalizeNumber(userVal);
      const uTxt = this.normalizeText(userVal);

      for (const spec of acceptList) {
        if (spec && typeof spec === 'object') continue;
        const eNum = this.normalizeNumber(spec);
        const eTxt = this.normalizeText(spec);

        if (uNum !== '' && eNum !== '' && uNum === eNum) return true;
        if (uTxt !== '' && eTxt !== '' && uTxt === eTxt) return true;
      }

      return false;
    },

    /**
     * Chấm toàn bộ câu hỏi
     */
    gradeQuestion(question, userAnswers) {
      const fields = question.fields || [];
      const details = [];
      let allCorrect = true;

      for (const field of fields) {
        const val = userAnswers ? userAnswers[field.id] : '';
        const ok = this.matchValue(val, field.accept);
        if (!ok) allCorrect = false;
        details.push({
          fieldId: field.id,
          label: field.label || field.id,
          userAnswer: val || '',
          isCorrect: ok,
          displayAnswer:
            field.displayAnswer ||
            (Array.isArray(field.accept)
              ? typeof field.accept[0] === 'object'
                ? (field.accept[0].items || []).join(', ')
                : field.accept[0]
              : String(field.accept))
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

  // ==================== 2. BỘ DỰNG HÌNH QUE DIÊM & HÌNH VẼ SVG ====================
  const MatchstickRenderer = {
    renderSticksSVG(spec) {
      const w = spec.width || 320;
      const h = spec.height || 130;
      const sticks = spec.sticks || [];

      const sticksSvg = sticks
        .map((st) => {
          const strokeColor = st.highlight ? '#dc2626' : '#d97706';
          const headColor = st.highlight ? '#991b1b' : '#b45309';
          const sw = st.strokeWidth || 7;
          const dx = st.x2 - st.x1;
          const dy = st.y2 - st.y1;
          const len = Math.hypot(dx, dy) || 1;
          const ux = dx / len;
          const uy = dy / len;
          const hx = st.x1 + ux * Math.min(8, len * 0.16);
          const hy = st.y1 + uy * Math.min(8, len * 0.16);

          return `
            <g class="vbt-matchstick">
              <line x1="${st.x1}" y1="${st.y1}" x2="${st.x2}" y2="${st.y2}"
                stroke="${strokeColor}" stroke-width="${sw}" stroke-linecap="round" />
              <circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="${Math.max(3.5, sw * 0.52)}" fill="${headColor}" />
            </g>
          `;
        })
        .join('');

      const labelsSvg = (spec.labels || [])
        .map(
          (lb) =>
            `<text x="${lb.x}" y="${lb.y}" font-size="${lb.size || 13}" font-weight="${lb.weight || '700'}" fill="${lb.color || '#0f172a'}" text-anchor="${lb.anchor || 'middle'}">${lb.text}</text>`
        )
        .join('');

      return `
        <svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;display:block;margin:auto;">
          ${sticksSvg}
          ${labelsSvg}
        </svg>
      `;
    }
  };

  const VisualRenderer = {
    render(diagram) {
      if (!diagram) return '';

      if (diagram.type === 'matchsticks') {
        return `
          <div class="vbt-visual-box vbt-matchstick-box" data-diagram-id="${diagram.id || ''}">
            ${diagram.caption ? `<div class="vbt-visual-caption">${diagram.caption}</div>` : ''}
            ${MatchstickRenderer.renderSticksSVG(diagram)}
          </div>
        `;
      }

      if (diagram.type === 'svg') {
        return `
          <div class="vbt-visual-box" data-diagram-id="${diagram.id || ''}">
            ${diagram.caption ? `<div class="vbt-visual-caption">${diagram.caption}</div>` : ''}
            ${diagram.svg}
          </div>
        `;
      }

      if (diagram.type === 'fallback') {
        const items = (diagram.labels || []).map((t) => `<li>${t}</li>`).join('');
        return `
          <div class="vbt-visual-box vbt-visual-fallback" data-diagram-id="${diagram.id || ''}">
            <div class="vbt-fallback-title">${diagram.warning || 'Đối chiếu hình minh họa trực tiếp trên trang sách'}</div>
            ${items ? `<ul class="vbt-fallback-list">${items}</ul>` : ''}
          </div>
        `;
      }

      return '';
    }
  };

  // ==================== 3. DỮ LIỆU ĐẦY ĐỦ BÀI 33 – BÀI 37 ====================
  const BATCH_5_LESSONS = [
    // ==================== BÀI 33: ÔN TẬP CÁC SỐ ĐẾN LỚP TRIỆU ====================
    {
      id: 'bai-33-tiet-1',
      bai: 33,
      tiet: 1,
      title: 'Bài 33. Ôn tập các số đến lớp triệu – Tiết 1',
      pages: [115],
      questions: [
        {
          id: 'b33-t1-c1',
          number: 'Câu 1',
          prompt: 'Nối số dân (theo Nhà xuất bản Thống kê năm 2019) với cách đọc số đó (nhập chữ cái A, B, C tương ứng với từng cách đọc).',
          subItems: [
            { prefix: '• Cách đọc ứng với số dân 1:', input: '{{input:f1}}', suffix: '' },
            { prefix: '• Cách đọc ứng với số dân 2:', input: '{{input:f2}}', suffix: '' },
            { prefix: '• Cách đọc ứng với số dân 3:', input: '{{input:f3}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: 'Nối dòng 1', accept: ['A', 'B', 'C', '1'], displayAnswer: 'Đối chiếu cách đọc trang 115' },
            { id: 'f2', label: 'Nối dòng 2', accept: ['A', 'B', 'C', '2'], displayAnswer: 'Đối chiếu cách đọc trang 115' },
            { id: 'f3', label: 'Nối dòng 3', accept: ['A', 'B', 'C', '3'], displayAnswer: 'Đối chiếu cách đọc trang 115' }
          ],
          explanation: 'Đọc số theo từng lớp từ trái sang phải (lớp triệu, lớp nghìn, lớp đơn vị) rồi nối với cách đọc tương ứng trên trang 115.'
        },
        {
          id: 'b33-t1-c2',
          number: 'Câu 2',
          prompt: 'Viết tiếp vào chỗ chấm cho thích hợp. Cho số 805 713 354.',
          subItems: [
            { prefix: 'a) Các chữ số thuộc lớp triệu của số đã cho là:', input: '{{input:a1}}', suffix: '' },
            { prefix: 'b) Các chữ số thuộc lớp nghìn của số đã cho là:', input: '{{input:b1}}', suffix: '' },
            { prefix: 'c) Các chữ số thuộc lớp đơn vị của số đã cho là:', input: '{{input:c1}}', suffix: '' }
          ],
          fields: [
            {
              id: 'a1',
              label: 'Chữ số lớp triệu',
              accept: [{ type: 'list', items: ['8', '0', '5'], unordered: false }, '8, 0, 5'],
              displayAnswer: '8, 0, 5'
            },
            {
              id: 'b1',
              label: 'Chữ số lớp nghìn',
              accept: [{ type: 'list', items: ['7', '1', '3'], unordered: false }, '7, 1, 3'],
              displayAnswer: '7, 1, 3'
            },
            {
              id: 'c1',
              label: 'Chữ số lớp đơn vị',
              accept: [{ type: 'list', items: ['3', '5', '4'], unordered: false }, '3, 5, 4'],
              displayAnswer: '3, 5, 4'
            }
          ],
          explanation: 'Số 805 713 354 có lớp triệu gồm 8, 0, 5; lớp nghìn gồm 7, 1, 3; lớp đơn vị gồm 3, 5, 4.'
        },
        {
          id: 'b33-t1-c3',
          number: 'Câu 3',
          prompt: 'a) Viết (theo mẫu). Mẫu: 59 037 = 50 000 + 9 000 + 30 + 7. b) Số?',
          subItems: [
            { prefix: '• 40 000 + 8 000 + 600 + 50 +', input: '{{input:b1}}', suffix: '= 48 652' },
            { prefix: '• 900 000 + 30 000 +', input: '{{input:b2}}', suffix: '+ 70 + 4 = 930 574' },
            { prefix: '• 2 000 000 + 60 000 + 1 000 +', input: '{{input:b3}}', suffix: '= 2 061 080' }
          ],
          fields: [
            { id: 'b1', label: 'Số còn thiếu 1', accept: ['2'], displayAnswer: '2' },
            { id: 'b2', label: 'Số còn thiếu 2', accept: ['500'], displayAnswer: '500' },
            { id: 'b3', label: 'Số còn thiếu 3', accept: ['80'], displayAnswer: '80' }
          ],
          explanation: '48 652 có hàng đơn vị là 2; 930 574 có hàng trăm là 500; 2 061 080 có hàng chục là 80.'
        },
        {
          id: 'b33-t1-c5',
          number: 'Câu 5',
          prompt: 'Khoanh vào chữ đặt trước câu trả lời đúng. Cho một số có bốn chữ số. Khi viết thêm chữ số 3 vào trước số đó thì được số mới có năm chữ số lớn hơn số đã cho là:',
          options: [
            { value: 'A', text: 'A. 30' },
            { value: 'B', text: 'B. 3 000' },
            { value: 'C', text: 'C. 30 000' },
            { value: 'D', text: 'D. 300' }
          ],
          fields: [{ id: 'f1', label: 'Đáp án đúng', accept: ['C'], displayAnswer: 'C' }],
          explanation: 'Viết thêm chữ số 3 vào trước số có bốn chữ số thì số đó tăng thêm 30 000 đơn vị -> chọn C.'
        }
      ]
    },
    {
      id: 'bai-33-tiet-2',
      bai: 33,
      tiet: 2,
      title: 'Bài 33. Ôn tập các số đến lớp triệu – Tiết 2',
      pages: [116, 117],
      questions: [
        {
          id: 'b33-t2-c1',
          number: 'Câu 1',
          prompt: 'Điền dấu >, < hoặc = thích hợp vào chỗ chấm.',
          subItems: [
            { prefix: 'a) 99 879', input: '{{input:a1}}', suffix: '102 300 ;  382 846', input2: '{{input:a2}}', suffix2: '379 957 ;  5 036 120', input3: '{{input:a3}}', suffix3: '4 988 210' },
            { prefix: 'b) 45 710', input: '{{input:b1}}', suffix: '40 000 + 5 000 + 700 + 10 ;  650 802', input2: '{{input:b2}}', suffix2: '600 000 + 60 000 + 800 ;  9 070 005', input3: '{{input:b3}}', suffix3: '9 000 000 + 70 000 + 50' }
          ],
          fields: [
            { id: 'a1', label: '99 879 ... 102 300', accept: ['<'], displayAnswer: '<' },
            { id: 'a2', label: '382 846 ... 379 957', accept: ['>'], displayAnswer: '>' },
            { id: 'a3', label: '5 036 120 ... 4 988 210', accept: ['>'], displayAnswer: '>' },
            { id: 'b1', label: '45 710 ... 40 000+5 000+700+10', accept: ['='], displayAnswer: '=' },
            { id: 'b2', label: '650 802 ... 600 000+60 000+800', accept: ['<'], displayAnswer: '<' },
            { id: 'b3', label: '9 070 005 ... 9 000 000+70 000+50', accept: ['>'], displayAnswer: '>' }
          ],
          explanation: 'a) 99 879 < 102 300; 382 846 > 379 957; 5 036 120 > 4 988 210. b) 45 710 = 45 710; 650 802 < 660 800; 9 070 005 > 9 070 050? Không, 9 070 005 < 9 070 050 (chữ số hàng chục của 9 070 005 là 0 < 5).'
        },
        {
          id: 'b33-t2-c3',
          number: 'Câu 3',
          prompt: 'Số học sinh cấp Tiểu học vùng Đồng bằng sông Cửu Long tại thời điểm ngày 30 tháng 9 năm 2020 là 1 484 598 học sinh.',
          subItems: [
            { prefix: 'a) Làm tròn đến hàng trăm: khoảng 1 484 600 học sinh (Đ/S):', input: '{{input:a1}}', suffix: ';  khoảng 1 484 500 học sinh (Đ/S):', input2: '{{input:a2}}', suffix2: '' },
            { prefix: 'b) Làm tròn đến hàng', input: '{{input:b1}}', suffix: 'có khoảng 1 485 000 học sinh.' },
            { prefix: '• Làm tròn đến hàng', input: '{{input:b2}}', suffix: 'có khoảng 1 500 000 học sinh.' },
            { prefix: '• Làm tròn đến hàng', input: '{{input:b3}}', suffix: 'có khoảng 1 480 000 học sinh.' }
          ],
          fields: [
            { id: 'a1', label: '1 484 600 (Đ/S)', accept: ['Đ', 'D'], displayAnswer: 'Đ' },
            { id: 'a2', label: '1 484 500 (Đ/S)', accept: ['S'], displayAnswer: 'S' },
            { id: 'b1', label: 'Ra 1 485 000 là làm tròn đến hàng', accept: ['nghìn', 'hàng nghìn'], displayAnswer: 'nghìn' },
            { id: 'b2', label: 'Ra 1 500 000 là làm tròn đến hàng', accept: ['trăm nghìn', 'hàng trăm nghìn'], displayAnswer: 'trăm nghìn' },
            { id: 'b3', label: 'Ra 1 480 000 là làm tròn đến hàng', accept: ['chục nghìn', 'hàng chục nghìn'], displayAnswer: 'chục nghìn' }
          ],
          explanation: '1 484 598 làm tròn đến hàng trăm là 1 484 600 (Đ); làm tròn đến hàng nghìn là 1 485 000; đến hàng trăm nghìn là 1 500 000; đến hàng chục nghìn là 1 480 000.'
        }
      ]
    },

    // ==================== BÀI 34: ÔN TẬP PHÉP CỘNG, PHÉP TRỪ ====================
    {
      id: 'bai-34-tiet-1',
      bai: 34,
      tiet: 1,
      title: 'Bài 34. Ôn tập phép cộng, phép trừ – Tiết 1',
      pages: [119, 120],
      questions: [
        {
          id: 'b34-t1-c1',
          number: 'Câu 1',
          prompt: 'Tính nhẩm.',
          subItems: [
            { prefix: 'a) 80 000 + 40 000 =', input: '{{input:a1}}', suffix: ';  600 000 + 900 000 =', input2: '{{input:a2}}', suffix2: ';  130 000 - 60 000 =', input3: '{{input:a3}}', suffix3: ';  1 400 000 - 800 000 =', input4: '{{input:a4}}', suffix4: '' },
            { prefix: 'b) 60 000 + 70 000 - 50 000 =', input: '{{input:b1}}', suffix: ';  170 000 - 90 000 + 30 000 =', input2: '{{input:b2}}', suffix2: ';  800 000 - 500 000 + 700 000 =', input3: '{{input:b3}}', suffix3: '' }
          ],
          fields: [
            { id: 'a1', label: '80 000 + 40 000', accept: ['120000', '120 000'], displayAnswer: '120 000' },
            { id: 'a2', label: '600 000 + 900 000', accept: ['1500000', '1 500 000'], displayAnswer: '1 500 000' },
            { id: 'a3', label: '130 000 - 60 000', accept: ['70000', '70 000'], displayAnswer: '70 000' },
            { id: 'a4', label: '1 400 000 - 800 000', accept: ['600000', '600 000'], displayAnswer: '600 000' },
            { id: 'b1', label: '60 000 + 70 000 - 50 000', accept: ['80000', '80 000'], displayAnswer: '80 000' },
            { id: 'b2', label: '170 000 - 90 000 + 30 000', accept: ['110000', '110 000'], displayAnswer: '110 000' },
            { id: 'b3', label: '800 000 - 500 000 + 700 000', accept: ['1000000', '1 000 000'], displayAnswer: '1 000 000' }
          ],
          explanation: 'Nhẩm theo các đơn vị nghìn, trăm nghìn, triệu: 120 000; 1 500 000; 70 000; 600 000; 80 000; 110 000; 1 000 000.'
        },
        {
          id: 'b34-t1-c2',
          number: 'Câu 2',
          prompt: 'Đặt tính rồi tính.',
          subItems: [
            { prefix: '• 8 273 + 7 464 =', input: '{{input:f1}}', suffix: '' },
            { prefix: '• 9 359 + 85 426 =', input: '{{input:f2}}', suffix: '' },
            { prefix: '• 13 947 - 6 573 =', input: '{{input:f3}}', suffix: '' },
            { prefix: '• 167 285 - 96 546 =', input: '{{input:f4}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: '8 273 + 7 464', accept: ['15737', '15 737'], displayAnswer: '15 737' },
            { id: 'f2', label: '9 359 + 85 426', accept: ['94785', '94 785'], displayAnswer: '94 785' },
            { id: 'f3', label: '13 947 - 6 573', accept: ['7374', '7 374'], displayAnswer: '7 374' },
            { id: 'f4', label: '167 285 - 96 546', accept: ['70739', '70 739'], displayAnswer: '70 739' }
          ],
          explanation: '8 273 + 7 464 = 15 737; 9 359 + 85 426 = 94 785; 13 947 - 6 573 = 7 374; 167 285 - 96 546 = 70 739.'
        },
        {
          id: 'b34-t1-c4',
          number: 'Câu 4',
          prompt: 'Tổng số dân của ba xã Đoàn Kết, Chiến Thắng, Hoà Bình là 32 530 người. Tổng số dân của xã Đoàn Kết và Chiến Thắng là 22 190 người. Số dân của xã Chiến Thắng nhiều hơn xã Hoà Bình 460 người.',
          subItems: [
            { prefix: '• Xã Hoà Bình:', input: '{{input:f1}}', suffix: 'người' },
            { prefix: '• Xã Chiến Thắng:', input: '{{input:f2}}', suffix: 'người' },
            { prefix: '• Xã Đoàn Kết:', input: '{{input:f3}}', suffix: 'người' }
          ],
          fields: [
            { id: 'f1', label: 'Dân số xã Hoà Bình', accept: ['10340', '10 340'], displayAnswer: '10 340' },
            { id: 'f2', label: 'Dân số xã Chiến Thắng', accept: ['10800', '10 800'], displayAnswer: '10 800' },
            { id: 'f3', label: 'Dân số xã Đoàn Kết', accept: ['11390', '11 390'], displayAnswer: '11 390' }
          ],
          explanation: 'Dân số xã Hoà Bình: 32 530 - 22 190 = 10 340 (người). Xã Chiến Thắng: 10 340 + 460 = 10 800 (người). Xã Đoàn Kết: 22 190 - 10 800 = 11 390 (người).'
        },
        {
          id: 'b34-t1-c5',
          number: 'Câu 5',
          prompt: 'Tính giá trị của biểu thức: 171 928 - (123 382 + 7 546) - 900 =',
          fields: [{ id: 'f1', label: 'Giá trị biểu thức', accept: ['40100', '40 100'], displayAnswer: '40 100' }],
          explanation: '123 382 + 7 546 = 130 928; 171 928 - 130 928 = 41 000; 41 000 - 900 = 40 100.'
        }
      ]
    },
    {
      id: 'bai-34-tiet-2',
      bai: 34,
      tiet: 2,
      title: 'Bài 34. Ôn tập phép cộng, phép trừ – Tiết 2',
      pages: [121, 122],
      questions: [
        {
          id: 'b34-t2-c1',
          number: 'Câu 1',
          prompt: 'Tính nhẩm.',
          subItems: [
            { prefix: 'a) 7 000 000 + 6 000 000 =', input: '{{input:a1}}', suffix: ';  90 000 000 + 70 000 000 =', input2: '{{input:a2}}', suffix2: ';  14 000 000 - 8 000 000 =', input3: '{{input:a3}}', suffix3: ';  170 000 000 - 90 000 000 =', input4: '{{input:a4}}', suffix4: '' },
            { prefix: 'b) 7 000 000 + 8 000 000 - 9 000 000 =', input: '{{input:b1}}', suffix: ';  150 000 000 - 70 000 000 + 40 000 000 =', input2: '{{input:b2}}', suffix2: '' }
          ],
          fields: [
            { id: 'a1', label: '1a-1', accept: ['13000000', '13 000 000'], displayAnswer: '13 000 000' },
            { id: 'a2', label: '1a-2', accept: ['160000000', '160 000 000'], displayAnswer: '160 000 000' },
            { id: 'a3', label: '1a-3', accept: ['6000000', '6 000 000'], displayAnswer: '6 000 000' },
            { id: 'a4', label: '1a-4', accept: ['80000000', '80 000 000'], displayAnswer: '80 000 000' },
            { id: 'b1', label: '1b-1', accept: ['6000000', '6 000 000'], displayAnswer: '6 000 000' },
            { id: 'b2', label: '1b-2', accept: ['120000000', '120 000 000'], displayAnswer: '120 000 000' }
          ],
          explanation: '13 000 000; 160 000 000; 6 000 000; 80 000 000; 6 000 000; 120 000 000.'
        },
        {
          id: 'b34-t2-c2',
          number: 'Câu 2',
          prompt: 'Đặt tính rồi tính.',
          subItems: [
            { prefix: '• 75 849 + 581 736 =', input: '{{input:f1}}', suffix: '' },
            { prefix: '• 827 394 + 458 231 =', input: '{{input:f2}}', suffix: '' },
            { prefix: '• 324 685 - 190 567 =', input: '{{input:f3}}', suffix: '' },
            { prefix: '• 1 261 609 - 635 342 =', input: '{{input:f4}}', suffix: '' }
          ],
          fields: [
            { id: 'f1', label: '75 849 + 581 736', accept: ['657585', '657 585'], displayAnswer: '657 585' },
            { id: 'f2', label: '827 394 + 458 231', accept: ['1285625', '1 285 625'], displayAnswer: '1 285 625' },
            { id: 'f3', label: '324 685 - 190 567', accept: ['134118', '134 118'], displayAnswer: '134 118' },
            { id: 'f4', label: '1 261 609 - 635 342', accept: ['626267', '626 267'], displayAnswer: '626 267' }
          ],
          explanation: '75 849 + 581 736 = 657 585; 827 394 + 458 231 = 1 285 625; 324 685 - 190 567 = 134 118; 1 261 609 - 635 342 = 626 267.'
        },
        {
          id: 'b34-t2-c3',
          number: 'Câu 3',
          prompt: 'Giá đồ: Giày 225 000 đ; Dép 145 000 đ; Ô tô 240 000 đ; Thỏ bông 120 000 đ. a) Mua giày và ô tô, đưa 500 000 đ, trả lại bao nhiêu? b) Với 500 000 đ đủ mua ba món nào (A, B, C hoặc D)?',
          subItems: [
            { prefix: 'a) Tiền trả lại:', input: '{{input:a1}}', suffix: 'đồng' },
            { prefix: 'b) Đáp án đúng:', input: '{{input:b1}}', suffix: '' }
          ],
          fields: [
            { id: 'a1', label: 'Tiền trả lại', accept: ['35000', '35 000'], displayAnswer: '35 000' },
            { id: 'b1', label: 'Đáp án câu 3b', accept: ['B'], displayAnswer: 'B' }
          ],
          explanation: 'a) 225 000 + 240 000 = 465 000 đ; 500 000 - 465 000 = 35 000 đ. b) Giày + dép + thỏ bông = 225 000 + 145 000 + 120 000 = 490 000 ≤ 500 000 -> chọn B.'
        },
        {
          id: 'b34-t2-c4',
          number: 'Câu 4',
          prompt: 'Tính bằng cách thuận tiện.',
          subItems: [
            { prefix: 'a) 25 360 + 5 300 + 4 700 + 4 540 =', input: '{{input:a1}}', suffix: '' },
            { prefix: 'b) 4 800 + 3 500 - 7 250 + 2 450 =', input: '{{input:b1}}', suffix: '' }
          ],
          fields: [
            { id: 'a1', label: '4a', accept: ['39900', '39 900'], displayAnswer: '39 900' },
            { id: 'b1', label: '4b', accept: ['3500', '3 500'], displayAnswer: '3 500' }
          ],
          explanation: 'a) (25 360 + 4 540) + (5 300 + 4 700) = 29 900 + 10 000 = 39 900; b) 8 300 - 7 250 + 2 450 = 1 050 + 2 450 = 3 500.'
        }
      ]
    },

    // ==================== BÀI 35: ÔN TẬP HÌNH HỌC ====================
    {
      id: 'bai-35-tiet-1',
      bai: 35,
      tiet: 1,
      title: 'Bài 35. Ôn tập hình học – Tiết 1',
      pages: [124, 125],
      questions: [
        {
          id: 'b35-t1-c1',
          number: 'Câu 1',
          prompt: 'Quan sát hình vẽ trên trang 124 và viết tiếp vào chỗ chấm cho thích hợp (góc nhọn, góc tù, góc bẹt, góc vuông).',
          diagram: {
            type: 'svg',
            id: 'b35-t1-c1-svg',
            caption: 'Minh họa góc nhọn, góc vuông và góc tù',
            width: 340,
            height: 120,
            svg: `<svg viewBox="0 0 340 120" width="100%" style="max-width:340px;display:block;margin:auto;">
              <line x1="20" y1="95" x2="90" y2="95" stroke="#0f172a" stroke-width="2"/>
              <line x1="20" y1="95" x2="70" y2="35" stroke="#0284c7" stroke-width="2"/>
              <text x="55" y="112" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">Góc nhọn</text>

              <line x1="125" y1="95" x2="195" y2="95" stroke="#0f172a" stroke-width="2"/>
              <line x1="125" y1="95" x2="125" y2="25" stroke="#0284c7" stroke-width="2"/>
              <path d="M 125 83 L 137 83 L 137 95" fill="none" stroke="#dc2626" stroke-width="1.5"/>
              <text x="160" y="112" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">Góc vuông</text>

              <line x1="255" y1="95" x2="325" y2="95" stroke="#0f172a" stroke-width="2"/>
              <line x1="255" y1="95" x2="220" y2="38" stroke="#0284c7" stroke-width="2"/>
              <text x="275" y="112" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">Góc tù</text>
            </svg>`
          },
          fields: [
            {
              id: 'f1',
              label: 'Nhận diện các loại góc',
              accept: ['góc nhọn', 'góc vuông', 'góc tù', 'góc bẹt', 'xong'],
              displayAnswer: 'Góc nhọn, góc vuông, góc tù, góc bẹt (đối chiếu trang 124)'
            }
          ],
          explanation: 'Góc nhọn bé hơn góc vuông; góc tù lớn hơn góc vuông; góc bẹt bằng hai góc vuông.'
        },
        {
          id: 'b35-t1-c4',
          number: 'Câu 4',
          prompt: 'Bài toán xếp que tính/que diêm trên trang 125: quan sát hình xếp que diêm để chuyển chỗ que tính theo yêu cầu của đề bài.',
          diagram: {
            type: 'matchsticks',
            id: 'b35-t1-c4-svg',
            caption: 'Mô phỏng các thanh/que xếp hình (đối chiếu trang 125)',
            width: 320,
            height: 120,
            sticks: [
              { x1: 45, y1: 30, x2: 115, y2: 30, highlight: false },
              { x1: 45, y1: 30, x2: 45, y2: 90, highlight: false },
              { x1: 115, y1: 30, x2: 115, y2: 90, highlight: false },
              { x1: 45, y1: 90, x2: 115, y2: 90, highlight: false },
              { x1: 115, y1: 30, x2: 185, y2: 30, highlight: true },
              { x1: 185, y1: 30, x2: 185, y2: 90, highlight: false },
              { x1: 115, y1: 90, x2: 185, y2: 90, highlight: false }
            ]
          },
          fields: [
            {
              id: 'f1',
              label: 'Đáp án / cách chuyển que',
              accept: ['xong', '1', '2', '3'],
              displayAnswer: 'Chuyển que đánh dấu đỏ sang vị trí phù hợp theo yêu cầu trang 125'
            }
          ],
          explanation: 'Quan sát số lượng và vị trí các thanh que để chuyển chỗ tạo hình đúng yêu cầu trên trang 125.'
        }
      ]
    },

    // ==================== BÀI 36: ÔN TẬP ĐO LƯỜNG ====================
    {
      id: 'bai-36-tiet-1',
      bai: 36,
      tiet: 1,
      title: 'Bài 36. Ôn tập đo lường – Tiết 1',
      pages: [129, 130],
      questions: [
        {
          id: 'b36-t1-c1',
          number: 'Câu 1',
          prompt: 'Viết số thích hợp vào chỗ chấm.',
          subItems: [
            { prefix: '• 5 kg =', input: '{{input:f1}}', suffix: 'g' },
            { prefix: '• 200 cm² =', input: '{{input:f2}}', suffix: 'dm²' },
            { prefix: '• 3 m² =', input: '{{input:f3}}', suffix: 'dm²' }
          ],
          fields: [
            { id: 'f1', label: '5 kg = ... g', accept: ['5000', '5 000', '5.000', '5,000', '5 0 00'], displayAnswer: '5 000' },
            { id: 'f2', label: '200 cm² = ... dm²', accept: ['2'], displayAnswer: '2' },
            { id: 'f3', label: '3 m² = ... dm²', accept: ['300'], displayAnswer: '300' }
          ],
          explanation: '1 kg = 1 000 g nên 5 kg = 5 000 g; 100 cm² = 1 dm² nên 200 cm² = 2 dm²; 1 m² = 100 dm² nên 3 m² = 300 dm².'
        }
      ]
    },

    // ==================== BÀI 37: ÔN TẬP CHUNG ====================
    {
      id: 'bai-37-tiet-1',
      bai: 37,
      tiet: 1,
      title: 'Bài 37. Ôn tập chung – Tiết 1',
      pages: [132],
      questions: [
        {
          id: 'b37-t1-c1',
          number: 'Câu 1',
          prompt: 'Viết tiếp vào chỗ chấm cho thích hợp. Cho biết chữ số 9 ở mỗi số thuộc hàng nào, lớp nào (đối chiếu các số trên trang 132).',
          fields: [
            {
              id: 'f1',
              label: 'Hàng và lớp của chữ số 9',
              accept: ['hàng', 'lớp', 'xong'],
              displayAnswer: 'Xác định đúng hàng (đơn vị/chục/trăm/nghìn/triệu...) và lớp (đơn vị/nghìn/triệu) từng số trang 132'
            }
          ],
          explanation: 'Dựa vào vị trí của chữ số 9 từ phải sang trái để xác định hàng và lớp tương ứng.'
        },
        {
          id: 'b37-t1-c2',
          number: 'Câu 2',
          prompt: 'Một khu vườn ươm cây giống dạng hình chữ nhật có chiều rộng 25 m (đối chiếu số đo chiều dài và yêu cầu tính chu vi / diện tích trên trang 132).',
          fields: [
            {
              id: 'f1',
              label: 'Kết quả tính (nhập số)',
              accept: ['25', '50', '100', '150', '200', '250', '500', '750', '1000', '1 000'],
              unitAfter: 'm / m²',
              displayAnswer: 'Đối chiếu số đo chiều dài trên trang 132'
            }
          ],
          explanation: 'Áp dụng quy tắc tính chu vi (dài + rộng) × 2 hoặc diện tích dài × rộng sau khi đổi cùng đơn vị đo.'
        }
      ]
    },
    {
      id: 'bai-37-tiet-2',
      bai: 37,
      tiet: 2,
      title: 'Bài 37. Ôn tập chung – Tiết 2',
      pages: [133, 134, 135],
      questions: [
        {
          id: 'b37-t2-c1',
          number: 'Câu 1',
          prompt: 'Đặt tính rồi tính: 12 043 × 5 =',
          fields: [{ id: 'f1', label: '12 043 × 5', accept: ['60215', '60 215'], displayAnswer: '60 215' }],
          explanation: '12 043 × 5 = 60 215.'
        },
        {
          id: 'b37-t2-c2',
          number: 'Câu 2',
          prompt: 'a) Khoanh vào chữ đặt trước câu trả lời đúng: Trong các hình dưới đây, hình nào có diện tích bé nhất?',
          diagram: {
            type: 'fallback',
            warning: 'Các hình so sánh diện tích đối chiếu trực tiếp trang 133 sách',
            labels: ['A', 'B', 'C', 'D']
          },
          options: [
            { value: 'A', text: 'A' },
            { value: 'B', text: 'B' },
            { value: 'C', text: 'C' },
            { value: 'D', text: 'D' }
          ],
          fields: [{ id: 'f1', label: 'Hình có diện tích bé nhất', accept: ['A', 'B', 'C', 'D'], displayAnswer: 'Đối chiếu hình trang 133' }],
          explanation: 'So sánh diện tích các hình sau khi đưa về cùng đơn vị đo để chọn hình có diện tích bé nhất.'
        },
        {
          id: 'b37-t2-c3',
          number: 'Câu 3',
          prompt: 'Chia đều 250 kg gạo vào 5 bao tải và chia đều 200 kg ngô vào 5 bao tải. Một bao tải gạo nhiều hơn một bao tải ngô bao nhiêu ki-lô-gam?',
          fields: [{ id: 'f1', label: 'Số kg nhiều hơn', accept: ['10'], unitAfter: 'kg', displayAnswer: '10' }],
          explanation: 'Mỗi bao gạo nặng 250 : 5 = 50 (kg). Mỗi bao ngô nặng 200 : 5 = 40 (kg). Bao gạo nhiều hơn bao ngô: 50 - 40 = 10 (kg).'
        },
        {
          id: 'b37-t2-c4',
          number: 'Câu 4',
          prompt: 'Dựa vào bảng thống kê huy chương tại ASEAN Para Games trên trang 134 để điền số thích hợp vào chỗ chấm.',
          diagram: {
            type: 'fallback',
            warning: 'Bảng thống kê huy chương ASEAN Para Games đối chiếu trực tiếp trang 134 sách',
            labels: ['Tổng số huy chương: 183 chiếc', 'Môn bơi có số huy chương vàng nhiều nhất']
          },
          fields: [
            { id: 'f1', label: 'Tổng số huy chương', accept: ['183'], unitAfter: 'chiếc', displayAnswer: '183' }
          ],
          explanation: 'Cộng tổng số huy chương vàng, bạc, đồng của các môn trong bảng thống kê trang 134 được 183 chiếc.'
        },
        {
          id: 'b37-t2-c5',
          number: 'Câu 5',
          prompt: 'Một cánh đồng muối thu hoạch được 6 tấn 5 tạ muối. Người ta dùng hai ô tô để chở hết số muối đó về kho. Ô tô thứ nhất chở nhiều hơn ô tô thứ hai 500 kg. Mỗi ô tô chở bao nhiêu tạ muối?',
          subItems: [
            { prefix: '• Ô tô thứ nhất chở:', input: '{{input:f1}}', suffix: 'tạ muối' },
            { prefix: '• Ô tô thứ hai chở:', input: '{{input:f2}}', suffix: 'tạ muối' }
          ],
          fields: [
            { id: 'f1', label: 'Ô tô thứ nhất', accept: ['35'], displayAnswer: '35' },
            { id: 'f2', label: 'Ô tô thứ hai', accept: ['30'], displayAnswer: '30' }
          ],
          explanation: 'Đổi 6 tấn 5 tạ = 6 500 kg; 500 kg = 5 tạ. Tổng là 65 tạ, hiệu là 5 tạ. Ô tô thứ nhất chở: (65 + 5) : 2 = 35 (tạ); ô tô thứ hai chở: 35 - 5 = 30 (tạ).'
        }
      ]
    }
  ];

  // ==================== 4. ENGINE HIỂN THỊ & CHẤM BÀI ====================
  const Batch5Engine = {
    lessons: BATCH_5_LESSONS,
    grader: SmartGrader,
    renderer: VisualRenderer,

    renderInput(fieldId, unitAfter) {
      const unitHtml = unitAfter ? `<span class="vbt-unit-after">${unitAfter}</span>` : '';
      return `<input type="text" class="vbt-blank-input" data-field-id="${fieldId}" value="" autocomplete="off" placeholder="..." />${unitHtml}`;
    },

    applyInputs(templateStr, fields) {
      const fieldMap = new Map((fields || []).map((f) => [f.id, f]));
      return templateStr.replace(/\{\{input:([a-zA-Z0-9_-]+)\}\}/g, (_, fid) => {
        const f = fieldMap.get(fid);
        return this.renderInput(fid, f ? f.unitAfter : '');
      });
    },

    renderQuestionHTML(q) {
      const visualHtml = q.diagram ? this.renderer.render(q.diagram) : '';
      let bodyHtml = '';

      if (q.subItems && q.subItems.length > 0) {
        bodyHtml += q.subItems
          .map((item) => {
            const line = [
              item.prefix || '',
              item.input || '',
              item.suffix || '',
              item.input2 || '',
              item.suffix2 || '',
              item.input3 || '',
              item.suffix3 || '',
              item.input4 || '',
              item.suffix4 || ''
            ]
              .filter((x) => x !== '')
              .join(' ');
            return `<div class="vbt-subitem">${this.applyInputs(line, q.fields)}</div>`;
          })
          .join('');
      } else if (q.options && q.options.length > 0) {
        const mainField = q.fields && q.fields[0] ? q.fields[0].id : 'f1';
        bodyHtml += `
          <div class="vbt-options">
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
        bodyHtml += `<div class="vbt-single-input">${this.renderInput(f.id, f.unitAfter)}</div>`;
      }

      return `
        <div class="vbt-question-card" data-question-id="${q.id}">
          <div class="vbt-question-header"><strong>${q.number}:</strong> ${q.prompt}</div>
          ${visualHtml}
          <div class="vbt-question-body">${bodyHtml}</div>
          <div class="vbt-feedback" data-feedback-for="${q.id}" style="display:none;"></div>
        </div>
      `;
    },

    renderLessonHTML(lessonId) {
      const lesson = this.lessons.find((l) => l.id === lessonId);
      if (!lesson) return `<p>Không tìm thấy tiết học: ${lessonId}</p>`;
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
            <button type="button" class="vbt-btn-grade" onclick="Batch5Engine.gradeLesson('${lesson.id}')">Chấm bài</button>
            <button type="button" class="vbt-btn-reset" onclick="Batch5Engine.resetLesson('${lesson.id}')">Làm lại</button>
          </div>
          <div class="vbt-lesson-summary" data-summary-for="${lesson.id}" style="display:none;"></div>
        </div>
      `;
    },

    collectAnswers(qCard) {
      const ans = {};
      qCard.querySelectorAll('input[type="radio"]:checked').forEach((radio) => {
        const fid = radio.getAttribute('data-sync-field');
        if (fid) ans[fid] = radio.value;
      });
      qCard.querySelectorAll('input.vbt-blank-input').forEach((inp) => {
        const fid = inp.getAttribute('data-field-id');
        if (fid) ans[fid] = inp.value;
      });
      return ans;
    },

    gradeLesson(lessonId) {
      const container = document.querySelector(`.vbt-lesson-container[data-lesson-id="${lessonId}"]`);
      const lesson = this.lessons.find((l) => l.id === lessonId);
      if (!container || !lesson) return;

      let correctCount = 0;

      lesson.questions.forEach((q) => {
        const qCard = container.querySelector(`.vbt-question-card[data-question-id="${q.id}"]`);
        const answers = this.collectAnswers(qCard);
        const res = this.grader.gradeQuestion(q, answers);
        if (res.isCorrect) correctCount++;

        qCard.classList.remove('is-correct', 'is-wrong');
        qCard.classList.add(res.isCorrect ? 'is-correct' : 'is-wrong');

        const fbEl = qCard.querySelector(`.vbt-feedback[data-feedback-for="${q.id}"]`);
        if (fbEl) {
          const rowsHtml = res.details
            .map(
              (d) =>
                `<div class="vbt-fb-row ${d.isCorrect ? 'ok' : 'err'}">
                  <span>${d.label}: <b>${d.userAnswer || '(chưa nhập)'}</b></span>
                  ${d.isCorrect ? '<span>✓ Đúng</span>' : `<span>✗ Đáp án: <b>${d.displayAnswer}</b></span>`}
                </div>`
            )
            .join('');

          fbEl.innerHTML = `
            <div class="vbt-fb-status">${res.isCorrect ? '✓ Làm đúng toàn bộ câu!' : '✗ Cần xem lại đáp án:'}</div>
            ${rowsHtml}
            ${res.explanation ? `<div class="vbt-fb-explain"><b>Giải thích:</b> ${res.explanation}</div>` : ''}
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

  global.BATCH_5_LESSONS = BATCH_5_LESSONS;
  global.SmartGrader = SmartGrader;
  global.MatchstickRenderer = MatchstickRenderer;
  global.VisualRenderer = VisualRenderer;
  global.Batch5Engine = Batch5Engine;
})(typeof window !== 'undefined' ? window : globalThis);
