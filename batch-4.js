/**
 * batch-4.js
 * Vở bài tập Toán 4 (Tập 1 - Kết nối tri thức với cuộc sống)
 * Phạm vi: Bài 27 -> Bài 32 (Hai đường thẳng vuông góc; Thực hành vẽ hai đường thẳng vuông góc;
 * Hai đường thẳng song song; Thực hành vẽ hai đường thẳng song song; Hình bình hành, hình thoi; Luyện tập chung)
 */

(function (global) {
  'use strict';

  // ==================== 1. BỘ CHẤM ĐÁP ÁN THÔNG MINH ====================
  const SmartGrader = {
    /**
     * Chuẩn hóa chuỗi số: nhận diện cả "5000", "5 000", "5.000", "5,000", "5 0 00"
     */
    normalizeNumber(raw) {
      if (raw === null || raw === undefined) return '';
      const s = String(raw).trim().toLowerCase();
      if (!s) return '';

      // Nếu có dấu phẩy thập phân kiểu "3,5" (chỉ 1 dấu phẩy và 1-2 chữ số sau nó)
      if (/^-?\d+,\d{1,2}$/.test(s)) {
        return s.replace(',', '.');
      }

      // Loại bỏ dấu chấm, dấu phẩy phân cách hàng nghìn và khoảng trắng xen giữa các chữ số
      const digitsOnly = s.replace(/[\s.,_-]+/g, '');
      if (/^-?\d+$/.test(digitsOnly)) {
        return String(Number(digitsOnly));
      }
      return '';
    },

    /**
     * Chuẩn hóa chữ / nhãn hình học / tên đỉnh / tên cạnh
     */
    normalizeLabel(raw) {
      if (raw === null || raw === undefined) return '';
      return String(raw)
        .trim()
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .replace(/[.;:!?]+$/g, '');
    },

    /**
     * Tách dãy phần tử (dãy số, danh sách chữ cái, cặp đoạn thẳng) không chấm oan
     */
    parseList(raw) {
      if (raw === null || raw === undefined) return [];
      const s = String(raw)
        .trim()
        .toLowerCase()
        .replace(/\b(và|hoặc|là|các|cặp|đoạn thẳng|cạnh|hình|chữ|số|thanh)\b/g, ' ')
        .replace(/[;|\n]+/g, ',');

      let parts = [];
      if (s.includes(',')) {
        parts = s.split(',').map((x) => x.trim()).filter(Boolean);
      } else {
        // Thử tách nếu người dùng nhập các số/chữ cách nhau bởi dấu cách hoặc gạch nối
        const tokens = s.split(/\s+/).filter(Boolean);
        // Ghép các mảnh số bị ngắt như "5 0 00" hoặc "25 400"
        const mergedNums = [];
        let buf = '';
        for (const tok of tokens) {
          if (/^\d+$/.test(tok)) {
            if (!buf) {
              buf = tok;
            } else if (tok.length < 3 && (buf + tok).length <= 6) {
              buf += tok;
            } else if (tok.length === 3 && buf.length <= 3) {
              buf += tok;
            } else {
              mergedNums.push(buf);
              buf = tok;
            }
          } else {
            if (buf) {
              mergedNums.push(buf);
              buf = '';
            }
            mergedNums.push(tok);
          }
        }
        if (buf) mergedNums.push(buf);
        parts = mergedNums;
      }

      return parts
        .map((item) => {
          const num = this.normalizeNumber(item);
          return num !== '' ? num : this.normalizeLabel(item);
        })
        .filter(Boolean);
    },

    /**
     * So sánh một câu trả lời với một hoặc nhiều đáp án chấp nhận
     */
    matchValue(userVal, acceptSpec) {
      if (userVal === null || userVal === undefined || String(userVal).trim() === '') {
        return false;
      }

      const acceptList = Array.isArray(acceptSpec) ? acceptSpec : [acceptSpec];

      for (const spec of acceptList) {
        if (spec && typeof spec === 'object' && spec.type === 'list') {
          const uList = this.parseList(userVal);
          const eList = (spec.items || [])
            .map((x) => {
              const n = this.normalizeNumber(x);
              return n !== '' ? n : this.normalizeLabel(x);
            })
            .filter(Boolean);

          if (uList.length !== eList.length || eList.length === 0) continue;

          if (spec.unordered) {
            const uSorted = [...uList].sort();
            const eSorted = [...eList].sort();
            if (uSorted.every((v, idx) => v === eSorted[idx])) return true;
          } else {
            if (uList.every((v, idx) => v === eList[idx])) return true;
          }
        }
      }

      const uNum = this.normalizeNumber(userVal);
      const uLbl = this.normalizeLabel(userVal);

      for (const spec of acceptList) {
        if (spec && typeof spec === 'object') continue;
        const eNum = this.normalizeNumber(spec);
        const eLbl = this.normalizeLabel(spec);

        if (uNum !== '' && eNum !== '' && uNum === eNum) {
          return true;
        }
        if (uLbl !== '' && eLbl !== '' && uLbl === eLbl) {
          return true;
        }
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

  // ==================== 2. BỘ DỰNG HÌNH QUE DIÊM & HÌNH HỌC SVG ====================
  const MatchstickRenderer = {
    /**
     * Vẽ từng que diêm bằng đoạn thẳng có đầu que đỏ/cam đặc trưng để dễ quan sát
     * sticks: [{ x1, y1, x2, y2, highlight }]
     */
    renderSticksSVG(spec) {
      const w = spec.width || 320;
      const h = spec.height || 150;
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
        const listHtml = (diagram.labels || [])
          .map((item) => `<li>${item}</li>`)
          .join('');
        return `
          <div class="vbt-visual-box vbt-visual-fallback" data-diagram-id="${diagram.id || ''}">
            <div class="vbt-fallback-title">${diagram.warning || 'Đối chiếu hình vẽ trực tiếp trên trang sách'}</div>
            ${listHtml ? `<ul class="vbt-fallback-list">${listHtml}</ul>` : ''}
          </div>
        `;
      }

      return '';
    }
  };

  // ==================== 3. DỮ LIỆU ĐẦY ĐỦ BÀI 27 – BÀI 32 ====================
  const BATCH_4_LESSONS = [
    // ==================== BÀI 27: HAI ĐƯỜNG THẲNG VUÔNG GÓC ====================
    {
      id: 'bai-27-tiet-1',
      bai: 27,
      tiet: 1,
      title: 'Bài 27. Hai đường thẳng vuông góc – Tiết 1',
      pages: [94, 95],
      questions: [
        {
          id: 'b27-t1-c1',
          number: 'Câu 1',
          prompt: 'Viết "vuông góc" hoặc "không vuông góc" vào chỗ chấm cho thích hợp. Dùng ê ke để kiểm tra hai đường thẳng có vuông góc với nhau hay không.',
          diagram: {
            type: 'svg',
            id: 'b27-t1-c1-svg',
            svg: `<svg viewBox="0 0 380 150" width="100%" style="max-width:380px;display:block;margin:auto;">
              <line x1="95" y1="15" x2="95" y2="135" stroke="#0f172a" stroke-width="2"/>
              <line x1="25" y1="85" x2="165" y2="85" stroke="#0f172a" stroke-width="2"/>
              <path d="M 95 73 L 107 73 L 107 85" fill="none" stroke="#dc2626" stroke-width="1.5"/>
              <text x="103" y="22" font-size="13" font-weight="bold" fill="#0f172a">A</text>
              <text x="103" y="135" font-size="13" font-weight="bold" fill="#0f172a">H</text>
              <text x="20" y="79" font-size="13" font-weight="bold" fill="#0f172a">B</text>
              <text x="164" y="79" font-size="13" font-weight="bold" fill="#0f172a">C</text>

              <line x1="230" y1="115" x2="230" y2="25" stroke="#0f172a" stroke-width="2"/>
              <line x1="230" y1="115" x2="345" y2="115" stroke="#0f172a" stroke-width="2"/>
              <path d="M 230 103 L 242 103 L 242 115" fill="none" stroke="#dc2626" stroke-width="1.5"/>
              <text x="220" y="128" font-size="13" font-weight="bold" fill="#0f172a">O</text>
              <text x="220" y="30" font-size="13" font-weight="bold" fill="#0f172a">M</text>
              <text x="346" y="128" font-size="13" font-weight="bold" fill="#0f172a">N</text>
            </svg>`
          },
          subItems: [
            { prefix: 'a) Đường thẳng AH', input: '{{input:a1}}', suffix: 'với đường thẳng BC.' },
            { prefix: 'b) Đường thẳng OM', input: '{{input:b1}}', suffix: 'với đường thẳng ON.' }
          ],
          fields: [
            { id: 'a1', label: 'Đường thẳng AH và BC', accept: ['vuông góc'], displayAnswer: 'vuông góc' },
            { id: 'b1', label: 'Đường thẳng OM và ON', accept: ['vuông góc'], displayAnswer: 'vuông góc' }
          ],
          explanation: 'Dùng ê ke kiểm tra thấy hai góc tạo thành đều là góc vuông nên cả hai cặp đường thẳng đều vuông góc với nhau.'
        },
        {
          id: 'b27-t1-c2',
          number: 'Câu 2',
          prompt: 'Viết tiếp vào chỗ chấm cho thích hợp. Dùng ê ke để kiểm tra góc vuông rồi nêu tên từng cặp đoạn thẳng vuông góc với nhau trong hình bên.',
          diagram: {
            type: 'svg',
            id: 'b27-t1-c2-svg',
            svg: `<svg viewBox="0 0 240 160" width="100%" style="max-width:240px;display:block;margin:auto;">
              <polygon points="50,35 180,35 180,125 50,125" fill="#e0f2fe" stroke="#0f172a" stroke-width="2"/>
              <path d="M 50 47 L 62 47 L 62 35" fill="none" stroke="#dc2626" stroke-width="1.5"/>
              <path d="M 168 35 L 168 47 L 180 47" fill="none" stroke="#dc2626" stroke-width="1.5"/>
              <text x="42" y="30" font-size="13" font-weight="bold" fill="#0f172a">A</text>
              <text x="184" y="30" font-size="13" font-weight="bold" fill="#0f172a">B</text>
              <text x="184" y="138" font-size="13" font-weight="bold" fill="#0f172a">C</text>
              <text x="42" y="138" font-size="13" font-weight="bold" fill="#0f172a">D</text>
            </svg>`
          },
          subItems: [
            { prefix: 'Các cặp đoạn thẳng vuông góc với nhau trong hình bên là:', input: '{{input:f1}}', suffix: '' }
          ],
          fields: [
            {
              id: 'f1',
              label: 'Các cặp đoạn thẳng vuông góc',
              accept: [
                { type: 'list', items: ['ad và ab', 'ba và bc'], unordered: true },
                'AD và AB, BA và BC',
                'AB và AD, BC và BA'
              ],
              displayAnswer: 'AD và AB, BA và BC'
            }
          ],
          explanation: 'Các góc đỉnh A và đỉnh B là góc vuông nên có các cặp đoạn thẳng vuông góc là AD và AB; BA và BC.'
        },
        {
          id: 'b27-t1-c4',
          number: 'Câu 4',
          prompt: 'Quan sát hình vẽ và trả lời câu hỏi: Hai đường kẻ màu xanh trong hình bên có vuông góc với nhau hay không?',
          diagram: {
            type: 'fallback',
            warning: 'Hình minh họa hai đường kẻ màu xanh đối chiếu trực tiếp trang 95 sách',
            labels: ['Hai đường kẻ màu xanh', 'Kiểm tra góc tạo bởi hai đường kẻ']
          },
          fields: [
            {
              id: 'f1',
              label: 'Trả lời',
              accept: ['không', 'không vuông góc'],
              displayAnswer: 'Không (không vuông góc với nhau)'
            }
          ],
          explanation: 'Quan sát và kiểm tra bằng ê ke thấy hai đường kẻ màu xanh không tạo thành góc vuông nên không vuông góc với nhau.'
        }
      ]
    },
    {
      id: 'bai-27-tiet-2',
      bai: 27,
      tiet: 2,
      title: 'Bài 27. Hai đường thẳng vuông góc – Tiết 2',
      pages: [95, 96],
      questions: [
        {
          id: 'b27-t2-c1',
          number: 'Câu 1',
          prompt: 'Viết tiếp vào chỗ chấm cho thích hợp. Cho hình tứ giác MNPQ có góc đỉnh N và góc đỉnh P là các góc vuông.',
          diagram: {
            type: 'svg',
            id: 'b27-t2-c1-svg',
            svg: `<svg viewBox="0 0 240 160" width="100%" style="max-width:240px;display:block;margin:auto;">
              <polygon points="55,115 45,35 185,45 165,125" fill="#fef9c3" stroke="#0f172a" stroke-width="2"/>
              <path d="M 46 47 L 58 46 L 57 36" fill="none" stroke="#dc2626" stroke-width="1.5"/>
              <path d="M 167 113 L 177 115 L 175 123" fill="none" stroke="#dc2626" stroke-width="1.5"/>
              <text x="48" y="130" font-size="13" font-weight="bold" fill="#0f172a">M</text>
              <text x="34" y="32" font-size="13" font-weight="bold" fill="#0f172a">N</text>
              <text x="190" y="44" font-size="13" font-weight="bold" fill="#0f172a">Q</text>
              <text x="168" y="140" font-size="13" font-weight="bold" fill="#0f172a">P</text>
            </svg>`
          },
          subItems: [
            { prefix: 'Các cặp cạnh vuông góc với nhau có trong hình là:', input: '{{input:f1}}', suffix: '' }
          ],
          fields: [
            {
              id: 'f1',
              label: 'Các cặp cạnh vuông góc',
              accept: [
                { type: 'list', items: ['np và nm', 'pn và pq'], unordered: true },
                'NP và NM, PN và PQ'
              ],
              displayAnswer: 'NP và NM, PN và PQ'
            }
          ],
          explanation: 'Góc đỉnh N vuông nên NP vuông góc với NM; góc đỉnh P vuông nên PN vuông góc với PQ.'
        },
        {
          id: 'b27-t2-c2',
          number: 'Câu 2',
          prompt: 'Khoanh vào chữ đặt trước câu trả lời đúng. Rô-bốt vẽ đoạn thẳng màu xanh vuông góc với đoạn thẳng màu đen rồi vẽ đoạn thẳng màu đen khác vuông góc với đoạn thẳng màu xanh. Hỏi hình nào dưới đây là hình vẽ của Rô-bốt?',
          diagram: {
            type: 'fallback',
            warning: 'Các hình lựa chọn A, B, C, D đối chiếu trực tiếp trang 95 sách',
            labels: ['Hình A', 'Hình B', 'Hình C', 'Hình D']
          },
          options: [
            { value: 'A', text: 'A' },
            { value: 'B', text: 'B' },
            { value: 'C', text: 'C' },
            { value: 'D', text: 'D' }
          ],
          fields: [{ id: 'f1', label: 'Đáp án đúng', accept: ['D'], displayAnswer: 'D' }],
          explanation: 'Đoạn thẳng màu xanh vuông góc với đoạn thẳng màu đen và đoạn thẳng màu đen khác cũng vuông góc với đoạn thẳng màu xanh -> chọn D.'
        },
        {
          id: 'b27-t2-c3',
          number: 'Câu 3',
          prompt: 'Viết số thích hợp vào chỗ chấm. Trên ô cửa sổ có 5 thanh sắt được đánh số từ 1 đến 5. Bố của Mai sẽ sơn màu đỏ cho hai thanh sắt vuông góc với nhau. Vậy hai thanh sắt được sơn màu đỏ là thanh sắt số ... và thanh sắt số ...',
          diagram: {
            type: 'matchsticks',
            id: 'b27-t2-c3-svg',
            caption: 'Mô phỏng 5 thanh sắt trên ô cửa sổ (trang 96)',
            width: 300,
            height: 150,
            sticks: [
              { x1: 55, y1: 25, x2: 145, y2: 120, highlight: false },
              { x1: 110, y1: 115, x2: 245, y2: 115, highlight: true },
              { x1: 195, y1: 25, x2: 195, y2: 130, highlight: true },
              { x1: 70, y1: 65, x2: 150, y2: 35, highlight: false },
              { x1: 215, y1: 45, x2: 265, y2: 95, highlight: false }
            ],
            labels: [
              { x: 92, y: 55, text: '1', size: 13 },
              { x: 145, y: 133, text: '2', size: 13 },
              { x: 208, y: 38, text: '3', size: 13 },
              { x: 115, y: 36, text: '4', size: 13 },
              { x: 252, y: 65, text: '5', size: 13 }
            ]
          },
          subItems: [
            { prefix: 'Thanh sắt số', input: '{{input:f1}}', suffix: 'và thanh sắt số', input2: '{{input:f2}}', suffix2: '' }
          ],
          fields: [
            { id: 'f1', label: 'Thanh sắt thứ nhất', accept: ['2', '3'], displayAnswer: '2' },
            { id: 'f2', label: 'Thanh sắt thứ hai', accept: ['2', '3'], displayAnswer: '3' }
          ],
          explanation: 'Thanh sắt số 2 và thanh sắt số 3 vuông góc với nhau nên được sơn màu đỏ.'
        },
        {
          id: 'b27-t2-c4',
          number: 'Câu 4',
          prompt: 'Khoanh vào chữ đặt trước câu trả lời đúng. Cho hình vẽ dấu chân của một số con vật. Biết mỗi con vật đi một đường khác nhau và chúng để lại dấu chân trên đường đi như sau:',
          diagram: {
            type: 'fallback',
            warning: 'Hình vẽ dấu chân các con vật đối chiếu trực tiếp trang 96 sách',
            labels: ['Dấu chân mèo và gà', 'Đường đi vuông góc / không vuông góc']
          },
          options: [
            { value: 'A', text: 'A' },
            { value: 'B', text: 'B' },
            { value: 'C', text: 'C' }
          ],
          fields: [{ id: 'f1', label: 'Đáp án đúng', accept: ['A', 'B', 'C'], displayAnswer: 'Đối chiếu hình trang 96' }],
          explanation: 'Quan sát đường đi và dấu chân tương ứng với từng con vật trên hình vẽ trang 96 để chọn đáp án đúng.'
        }
      ]
    },

    // ==================== BÀI 28: THỰC HÀNH VÀ TRẢI NGHIỆM VẼ HAI ĐƯỜNG THẲNG VUÔNG GÓC ====================
    {
      id: 'bai-28-tiet-1',
      bai: 28,
      tiet: 1,
      title: 'Bài 28. Thực hành và trải nghiệm vẽ hai đường thẳng vuông góc – Tiết 1',
      pages: [97, 98],
      questions: [
        {
          id: 'b28-t1-c1',
          number: 'Câu 1',
          prompt: 'Vẽ đường thẳng MN đi qua điểm O và vuông góc với đường thẳng PQ cho trước trong từng trường hợp sau: a) Điểm O ở trên đường thẳng PQ. b) Điểm O ở ngoài đường thẳng PQ. (Thực hành trên sách trang 97; nhập "xong" hoặc ghi chú vị trí điểm O).',
          diagram: {
            type: 'svg',
            id: 'b28-t1-c1-svg',
            svg: `<svg viewBox="0 0 380 140" width="100%" style="max-width:380px;display:block;margin:auto;">
              <line x1="25" y1="80" x2="165" y2="80" stroke="#0f172a" stroke-width="2"/>
              <circle cx="95" cy="80" r="3.5" fill="#dc2626"/>
              <text x="95" y="98" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a">O</text>
              <text x="30" y="72" font-size="12" font-weight="bold" fill="#0f172a">P</text>
              <text x="155" y="72" font-size="12" font-weight="bold" fill="#0f172a">Q</text>

              <line x1="210" y1="95" x2="355" y2="95" stroke="#0f172a" stroke-width="2"/>
              <circle cx="282" cy="42" r="3.5" fill="#dc2626"/>
              <text x="294" y="45" font-size="12" font-weight="bold" fill="#0f172a">O</text>
              <text x="215" y="87" font-size="12" font-weight="bold" fill="#0f172a">P</text>
              <text x="345" y="87" font-size="12" font-weight="bold" fill="#0f172a">Q</text>
            </svg>`
          },
          fields: [
            {
              id: 'f1',
              label: 'Xác nhận thực hành vẽ',
              accept: ['xong', 'đã vẽ', 'da ve', 'vuông góc'],
              displayAnswer: 'Đã thực hành vẽ MN vuông góc với PQ qua O bằng ê ke'
            }
          ],
          explanation: 'Đặt một cạnh góc vuông của ê ke trùng với PQ, cạnh góc vuông kia đi qua O rồi vạch đường thẳng MN.'
        },
        {
          id: 'b28-t1-c2',
          number: 'Câu 2',
          prompt: 'Cho đường tròn tâm O, bán kính OM. Hãy vẽ đường kính AB vuông góc với bán kính OM.',
          diagram: {
            type: 'svg',
            id: 'b28-t1-c2-svg',
            svg: `<svg viewBox="0 0 200 180" width="100%" style="max-width:200px;display:block;margin:auto;">
              <circle cx="100" cy="90" r="55" fill="none" stroke="#0f172a" stroke-width="2"/>
              <line x1="100" y1="90" x2="155" y2="90" stroke="#0284c7" stroke-width="2"/>
              <circle cx="100" cy="90" r="3" fill="#0f172a"/>
              <text x="90" y="85" font-size="12" font-weight="bold" fill="#0f172a">O</text>
              <text x="162" y="94" font-size="12" font-weight="bold" fill="#0f172a">M</text>
            </svg>`
          },
          fields: [
            {
              id: 'f1',
              label: 'Xác nhận vẽ đường kính AB',
              accept: ['xong', 'đã vẽ', 'da ve', 'ab'],
              displayAnswer: 'Vẽ đường thẳng đi qua O vuông góc với OM, cắt đường tròn tại A và B'
            }
          ],
          explanation: 'Đặt ê ke có đỉnh góc vuông tại O, một cạnh trùng OM, vẽ đường thẳng theo cạnh kia cắt đường tròn tại hai điểm A và B tạo thành đường kính AB.'
        },
        {
          id: 'b28-t1-c3',
          number: 'Câu 3',
          prompt: 'a) Cho hình vuông MNPQ và điểm E trên cạnh NP. Vẽ đường thẳng đi qua điểm E và vuông góc với NP, cắt cạnh QM tại điểm G. b) Viết tiếp vào chỗ chấm: Các hình chữ nhật có trong hình vuông MNPQ sau khi vẽ là ...',
          diagram: {
            type: 'svg',
            id: 'b28-t1-c3-svg',
            svg: `<svg viewBox="0 0 220 180" width="100%" style="max-width:220px;display:block;margin:auto;">
              <rect x="50" y="30" width="120" height="120" fill="none" stroke="#0f172a" stroke-width="2"/>
              <line x1="110" y1="30" x2="110" y2="150" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="4,3"/>
              <text x="42" y="25" font-size="12" font-weight="bold" fill="#0f172a">M</text>
              <text x="174" y="25" font-size="12" font-weight="bold" fill="#0f172a">N</text>
              <text x="174" y="162" font-size="12" font-weight="bold" fill="#0f172a">P</text>
              <text x="42" y="162" font-size="12" font-weight="bold" fill="#0f172a">Q</text>
              <text x="176" y="92" font-size="12" font-weight="bold" fill="#0284c7">E</text>
              <text x="106" y="24" font-size="12" font-weight="bold" fill="#0284c7">G</text>
            </svg>`
          },
          subItems: [
            { prefix: 'b) Các hình chữ nhật đó là:', input: '{{input:b1}}', suffix: '' }
          ],
          fields: [
            {
              id: 'b1',
              label: 'Tên các hình chữ nhật',
              accept: [
                { type: 'list', items: ['mneg', 'gepq'], unordered: true },
                'MNEG, GEPQ'
              ],
              displayAnswer: 'MNEG, GEPQ'
            }
          ],
          explanation: 'Đường thẳng qua E vuông góc với NP cắt QM tại G tạo thành hai hình chữ nhật MNEG và GEPQ.'
        },
        {
          id: 'b28-t1-c4',
          number: 'Câu 4',
          prompt: 'Vẽ một đường thẳng vào hình trên trang 98 để khi cắt theo đường thẳng đó ta sẽ nhận được 1 hình chữ nhật.',
          diagram: {
            type: 'fallback',
            warning: 'Hình mẫu cần vẽ đường cắt đối chiếu trực tiếp trang 98 sách',
            labels: ['Thực hành vẽ nét cắt trên trang 98']
          },
          fields: [
            {
              id: 'f1',
              label: 'Xác nhận vẽ đường cắt',
              accept: ['xong', 'đã vẽ', 'da ve'],
              displayAnswer: 'Đã vẽ đường thẳng tạo ra 1 hình chữ nhật'
            }
          ],
          explanation: 'Kẻ đường thẳng vuông góc để tách phần thừa, phần còn lại có 4 góc vuông và các cạnh đối bằng nhau tạo thành hình chữ nhật.'
        }
      ]
    },
    {
      id: 'bai-28-tiet-2',
      bai: 28,
      tiet: 2,
      title: 'Bài 28. Thực hành và trải nghiệm vẽ hai đường thẳng vuông góc – Tiết 2',
      pages: [98, 99],
      questions: [
        {
          id: 'b28-t2-c2',
          number: 'Câu 2',
          prompt: 'a) Vẽ đoạn thẳng MN vuông góc với đoạn thẳng MC (điểm N trên đoạn thẳng CD). Vẽ đoạn thẳng NP vuông góc với cạnh AB (điểm P trên cạnh AB). b) Khoanh vào chữ đặt trước câu trả lời đúng: Cắt hình chữ nhật ABCD thành bốn phần theo các đoạn thẳng CM, MN và NP. Với các phần đó, ta không thể ghép được hình nào trong số các hình dưới đây?',
          diagram: {
            type: 'fallback',
            warning: 'Hình chữ nhật ABCD và các hình ghép A, B, C, D đối chiếu trực tiếp trang 98 sách',
            labels: ['Hình chữ nhật ABCD', 'Các mảnh cắt theo CM, MN, NP', 'Lựa chọn A, B, C, D']
          },
          options: [
            { value: 'A', text: 'A' },
            { value: 'B', text: 'B' },
            { value: 'C', text: 'C' },
            { value: 'D', text: 'D' }
          ],
          fields: [{ id: 'f1', label: 'Hình không thể ghép được', accept: ['C'], displayAnswer: 'C' }],
          explanation: 'Dựa vào kích thước các mảnh ghép sau khi cắt theo CM, MN và NP ở hình chữ nhật ABCD -> không ghép được hình C.'
        }
      ]
    },

    // ==================== BÀI 29: HAI ĐƯỜNG THẲNG SONG SONG ====================
    {
      id: 'bai-29-tiet-1',
      bai: 29,
      tiet: 1,
      title: 'Bài 29. Hai đường thẳng song song – Tiết 1',
      pages: [100, 101],
      questions: [
        {
          id: 'b29-t1-c1',
          number: 'Câu 1',
          prompt: 'Viết "song song" hoặc "không song song" vào chỗ chấm cho thích hợp. Trong hình chữ nhật MNPQ:',
          diagram: {
            type: 'svg',
            id: 'b29-t1-c1-svg',
            svg: `<svg viewBox="0 0 240 150" width="100%" style="max-width:240px;display:block;margin:auto;">
              <rect x="45" y="25" width="150" height="95" fill="#e0f2fe" stroke="#0f172a" stroke-width="2"/>
              <text x="36" y="20" font-size="12" font-weight="bold" fill="#0f172a">M</text>
              <text x="200" y="20" font-size="12" font-weight="bold" fill="#0f172a">N</text>
              <text x="200" y="133" font-size="12" font-weight="bold" fill="#0f172a">P</text>
              <text x="36" y="133" font-size="12" font-weight="bold" fill="#0f172a">Q</text>
            </svg>`
          },
          subItems: [
            { prefix: '• Cạnh MQ', input: '{{input:f1}}', suffix: 'với cạnh MN.' },
            { prefix: '• Cạnh MQ', input: '{{input:f2}}', suffix: 'với cạnh NP.' },
            { prefix: '• Cạnh MQ', input: '{{input:f3}}', suffix: 'với cạnh QP.' }
          ],
          fields: [
            { id: 'f1', label: 'MQ và MN', accept: ['không song song'], displayAnswer: 'không song song' },
            { id: 'f2', label: 'MQ và NP', accept: ['song song'], displayAnswer: 'song song' },
            { id: 'f3', label: 'MQ và QP', accept: ['không song song'], displayAnswer: 'không song song' }
          ],
          explanation: 'Cạnh MQ song song với cạnh đối NP; vuông góc với MN và QP nên không song song với MN và QP.'
        },
        {
          id: 'b29-t1-c2',
          number: 'Câu 2',
          prompt: 'Viết tiếp vào chỗ chấm cho thích hợp. Trong hình bên, các hình MNPQ, PQRS và MNSR đều là hình chữ nhật. Vậy cạnh RS song song với các cạnh ...',
          diagram: {
            type: 'svg',
            id: 'b29-t1-c2-svg',
            svg: `<svg viewBox="0 0 260 155" width="100%" style="max-width:260px;display:block;margin:auto;">
              <rect x="45" y="30" width="160" height="90" fill="none" stroke="#0f172a" stroke-width="2"/>
              <line x1="125" y1="30" x2="125" y2="120" stroke="#0f172a" stroke-width="1.8"/>
              <text x="35" y="25" font-size="12" font-weight="bold" fill="#0f172a">M</text>
              <text x="122" y="25" font-size="12" font-weight="bold" fill="#0f172a">S</text>
              <text x="208" y="25" font-size="12" font-weight="bold" fill="#0f172a">N</text>
              <text x="35" y="134" font-size="12" font-weight="bold" fill="#0f172a">Q</text>
              <text x="122" y="134" font-size="12" font-weight="bold" fill="#0f172a">R</text>
              <text x="208" y="134" font-size="12" font-weight="bold" fill="#0f172a">P</text>
            </svg>`
          },
          subItems: [
            { prefix: 'Cạnh RS song song với các cạnh:', input: '{{input:f1}}', suffix: '' }
          ],
          fields: [
            {
              id: 'f1',
              label: 'Các cạnh song song với RS',
              accept: [
                { type: 'list', items: ['qp', 'mn'], unordered: true },
                'QP, MN'
              ],
              displayAnswer: 'QP, MN'
            }
          ],
          explanation: 'Cạnh RS song song với cạnh QP và cạnh MN.'
        },
        {
          id: 'b29-t1-c3',
          number: 'Câu 3',
          prompt: 'Tô đậm vào một hình ảnh về hai đường thẳng song song có trong bức tranh của Rô-bốt (trang 100).',
          diagram: {
            type: 'fallback',
            warning: 'Bức tranh của Rô-bốt đối chiếu trực tiếp trang 100 sách',
            labels: ['Thực hành tô đậm 1 cặp đường thẳng song song trên trang 100']
          },
          fields: [
            {
              id: 'f1',
              label: 'Xác nhận thực hành',
              accept: ['xong', 'đã tô', 'da to'],
              displayAnswer: 'Đã tô đậm một cặp đường thẳng song song trên bức tranh'
            }
          ],
          explanation: 'Chọn hai đường thẳng cùng phương, không cắt nhau (như hai cạnh đối của hình chữ nhật hoặc hai thanh song song trong tranh) để tô đậm.'
        },
        {
          id: 'b29-t1-c4',
          number: 'Câu 4',
          prompt: 'Khoanh vào chữ đặt trước câu trả lời đúng. Hình nào dưới đây có hai cặp cạnh song song với nhau?',
          diagram: {
            type: 'fallback',
            warning: 'Các hình A, B, C, D đối chiếu trực tiếp trang 101 sách',
            labels: ['Hình A', 'Hình B', 'Hình C', 'Hình D']
          },
          options: [
            { value: 'A', text: 'A' },
            { value: 'B', text: 'B' },
            { value: 'C', text: 'C' },
            { value: 'D', text: 'D' }
          ],
          fields: [{ id: 'f1', label: 'Đáp án đúng', accept: ['B'], displayAnswer: 'B' }],
          explanation: 'Hình B có hai cặp cạnh đối song song với nhau -> chọn B.'
        }
      ]
    },
    {
      id: 'bai-29-tiet-2',
      bai: 29,
      tiet: 2,
      title: 'Bài 29. Hai đường thẳng song song – Tiết 2',
      pages: [101, 102],
      questions: [
        {
          id: 'b29-t2-c2',
          number: 'Câu 2',
          prompt: 'Viết tiếp vào chỗ chấm cho thích hợp. Nam dùng que tính xếp thành 5 chữ cái (như trang 101):',
          diagram: {
            type: 'matchsticks',
            id: 'b29-t2-c2-svg',
            caption: 'Minh họa cách xếp một số chữ cái bằng que tính (trang 101)',
            width: 340,
            height: 110,
            sticks: [
              // Chữ H
              { x1: 25, y1: 25, x2: 25, y2: 85, highlight: true },
              { x1: 65, y1: 25, x2: 65, y2: 85, highlight: true },
              { x1: 25, y1: 55, x2: 65, y2: 55, highlight: false },
              // Chữ N
              { x1: 100, y1: 85, x2: 100, y2: 25, highlight: true },
              { x1: 100, y1: 25, x2: 140, y2: 85, highlight: false },
              { x1: 140, y1: 85, x2: 140, y2: 25, highlight: true }
            ],
            labels: [
              { x: 45, y: 102, text: 'H', size: 13 },
              { x: 120, y: 102, text: 'N', size: 13 },
              { x: 235, y: 58, text: 'Đối chiếu 5 chữ cái trang 101', size: 12 }
            ]
          },
          subItems: [
            { prefix: '• Chữ cái có ít nhất một cặp que tính được xếp song song là chữ:', input: '{{input:f1}}', suffix: '' },
            { prefix: '• Chữ cái có ít nhất một cặp que tính được xếp vuông góc là chữ:', input: '{{input:f2}}', suffix: '' }
          ],
          fields: [
            {
              id: 'f1',
              label: 'Chữ có cặp que song song',
              accept: [
                { type: 'list', items: ['h', 'n', 'o'], unordered: true },
                'H, N, O'
              ],
              displayAnswer: 'H, N, O'
            },
            {
              id: 'f2',
              label: 'Chữ có cặp que vuông góc',
              accept: [
                { type: 'list', items: ['h', 'o'], unordered: true },
                'H, O'
              ],
              displayAnswer: 'H, O'
            }
          ],
          explanation: 'Các chữ H, N, O có cặp que tính song song; các chữ H, O có cặp que tính vuông góc.'
        }
      ]
    },

    // ==================== BÀI 30: THỰC HÀNH VÀ TRẢI NGHIỆM VẼ HAI ĐƯỜNG THẲNG SONG SONG ====================
    {
      id: 'bai-30-tiet-1',
      bai: 30,
      tiet: 1,
      title: 'Bài 30. Thực hành và trải nghiệm vẽ hai đường thẳng song song – Tiết 1',
      pages: [103],
      questions: [
        {
          id: 'b30-t1-c1',
          number: 'Câu 1',
          prompt: 'Vẽ đường thẳng AB đi qua điểm O và song song với đường thẳng CD cho trước.',
          diagram: {
            type: 'svg',
            id: 'b30-t1-c1-svg',
            svg: `<svg viewBox="0 0 280 130" width="100%" style="max-width:280px;display:block;margin:auto;">
              <line x1="30" y1="95" x2="250" y2="95" stroke="#0f172a" stroke-width="2"/>
              <text x="35" y="88" font-size="12" font-weight="bold" fill="#0f172a">C</text>
              <text x="235" y="88" font-size="12" font-weight="bold" fill="#0f172a">D</text>
              <circle cx="140" cy="40" r="3.5" fill="#dc2626"/>
              <text x="150" y="43" font-size="12" font-weight="bold" fill="#0f172a">O</text>
            </svg>`
          },
          fields: [
            {
              id: 'f1',
              label: 'Xác nhận vẽ AB song song CD',
              accept: ['xong', 'đã vẽ', 'da ve'],
              displayAnswer: 'Đã vẽ đường thẳng AB qua O song song với CD'
            }
          ],
          explanation: 'Vẽ đường thẳng đi qua O vuông góc với CD, sau đó vẽ đường thẳng AB đi qua O vuông góc với đường thẳng vừa vẽ.'
        },
        {
          id: 'b30-t1-c2',
          number: 'Câu 2',
          prompt: 'a) Cho hình tam giác ABC có góc đỉnh A là góc vuông. Qua đỉnh B, vẽ đường thẳng BM song song với cạnh AC. Qua đỉnh C, vẽ đường thẳng CN song song với cạnh AB. Hai đường thẳng BM và CN cắt nhau tại điểm D. b) Viết tiếp vào chỗ chấm: Các cặp cạnh song song với nhau có trong hình tứ giác ABDC là ...',
          diagram: {
            type: 'svg',
            id: 'b30-t1-c2-svg',
            svg: `<svg viewBox="0 0 240 165" width="100%" style="max-width:240px;display:block;margin:auto;">
              <polygon points="50,125 50,35 155,125" fill="#f0fdf4" stroke="#0f172a" stroke-width="2"/>
              <path d="M 50 113 L 62 113 L 62 125" fill="none" stroke="#dc2626" stroke-width="1.5"/>
              <text x="40" y="138" font-size="12" font-weight="bold" fill="#0f172a">A</text>
              <text x="40" y="30" font-size="12" font-weight="bold" fill="#0f172a">B</text>
              <text x="160" y="138" font-size="12" font-weight="bold" fill="#0f172a">C</text>
            </svg>`
          },
          subItems: [
            { prefix: 'b) Các cặp cạnh song song trong tứ giác ABDC là:', input: '{{input:b1}}', suffix: '' }
          ],
          fields: [
            {
              id: 'b1',
              label: 'Các cặp cạnh song song',
              accept: [
                { type: 'list', items: ['ab và cd', 'ac và bd'], unordered: true },
                'AB và CD, AC và BD'
              ],
              displayAnswer: 'AB và CD, AC và BD'
            }
          ],
          explanation: 'Theo cách vẽ, AB song song với CD và AC song song với BD.'
        },
        {
          id: 'b30-t1-c3',
          number: 'Câu 3',
          prompt: 'a) Cho hình tứ giác ABCD có góc đỉnh A và góc đỉnh D đều là góc vuông. Vẽ đường thẳng đi qua B và song song với cạnh AD, cắt cạnh DC tại điểm E. b) Góc đỉnh E của hình tứ giác BEDA có là góc vuông hay không?',
          subItems: [
            { prefix: 'b) Trả lời:', input: '{{input:b1}}', suffix: '' }
          ],
          fields: [
            {
              id: 'b1',
              label: 'Góc đỉnh E có là góc vuông không',
              accept: ['có', 'là góc vuông', 'đúng'],
              displayAnswer: 'Có (góc đỉnh E là góc vuông)'
            }
          ],
          explanation: 'Vì BE song song với AD và AD vuông góc với DC nên BE cũng vuông góc với DC; do đó góc đỉnh E là góc vuông.'
        }
      ]
    },
    {
      id: 'bai-30-tiet-2',
      bai: 30,
      tiet: 2,
      title: 'Bài 30. Thực hành và trải nghiệm vẽ hai đường thẳng song song – Tiết 2',
      pages: [104],
      questions: [
        {
          id: 'b30-t2-c2',
          number: 'Câu 2',
          prompt: 'a) Vẽ đường tròn tâm O và vẽ các bán kính OA, OB sao cho đoạn thẳng OA vuông góc với đoạn thẳng OB. b) Vẽ đường thẳng đi qua điểm B và song song với đoạn thẳng OA.',
          diagram: {
            type: 'svg',
            id: 'b30-t2-c2-svg',
            svg: `<svg viewBox="0 0 200 180" width="100%" style="max-width:200px;display:block;margin:auto;">
              <circle cx="100" cy="90" r="55" fill="none" stroke="#0f172a" stroke-width="2"/>
              <circle cx="100" cy="90" r="3" fill="#0f172a"/>
              <text x="92" y="84" font-size="12" font-weight="bold" fill="#0f172a">O</text>
            </svg>`
          },
          fields: [
            {
              id: 'f1',
              label: 'Xác nhận thực hành',
              accept: ['xong', 'đã vẽ', 'da ve'],
              displayAnswer: 'Đã vẽ bán kính OA vuông góc OB và đường thẳng qua B song song OA'
            }
          ],
          explanation: 'Vẽ hai bán kính OA và OB tạo thành góc vuông tại O, sau đó dùng ê ke vẽ đường thẳng qua B vuông góc với OB (sẽ song song với OA).'
        }
      ]
    },

    // ==================== BÀI 31: HÌNH BÌNH HÀNH, HÌNH THOI ====================
    {
      id: 'bai-31-tiet-1',
      bai: 31,
      tiet: 1,
      title: 'Bài 31. Hình bình hành, hình thoi – Tiết 1',
      pages: [105, 106],
      questions: [
        {
          id: 'b31-t1-c1',
          number: 'Câu 1',
          prompt: 'Viết tên các hình bình hành có trong hình vẽ (đối chiếu trang 105 sách).',
          diagram: {
            type: 'fallback',
            warning: 'Hình vẽ các tứ giác đối chiếu trực tiếp trang 105 sách',
            labels: ['Nhận diện hình có hai cặp cạnh đối diện song song']
          },
          fields: [
            {
              id: 'f1',
              label: 'Tên hình bình hành',
              accept: ['hình bình hành', 'hbh', 'xong'],
              displayAnswer: 'Các hình có hai cặp cạnh đối diện song song (đối chiếu trang 105)'
            }
          ],
          explanation: 'Hình bình hành có hai cặp cạnh đối diện song song.'
        }
      ]
    },
    {
      id: 'bai-31-tiet-2',
      bai: 31,
      tiet: 2,
      title: 'Bài 31. Hình bình hành, hình thoi – Tiết 2',
      pages: [107, 108],
      questions: [
        {
          id: 'b31-t2-c1',
          number: 'Câu 1',
          prompt: 'Viết tiếp vào chỗ chấm cho thích hợp. Các hình ... là hình thoi (đối chiếu hình A, B, C, D trang 107).',
          diagram: {
            type: 'fallback',
            warning: 'Các hình A, B, C, D đối chiếu trực tiếp trang 107 sách',
            labels: ['Hình A', 'Hình B', 'Hình C', 'Hình D']
          },
          subItems: [
            { prefix: 'Các hình là hình thoi:', input: '{{input:f1}}', suffix: '' }
          ],
          fields: [
            {
              id: 'f1',
              label: 'Các hình thoi',
              accept: [
                { type: 'list', items: ['a', 'c', 'd'], unordered: true },
                'A, C, D'
              ],
              displayAnswer: 'A, C, D'
            }
          ],
          explanation: 'Hình thoi có hai cặp cạnh đối diện song song và bốn cạnh bằng nhau -> các hình A, C, D.'
        },
        {
          id: 'b31-t2-c2',
          number: 'Câu 2',
          prompt: 'Khoanh vào chữ đặt trước câu trả lời đúng. Cho dãy hình theo quy luật: hình bình hành, hình thoi, hình bình hành, ... Hình thích hợp với vị trí dấu "?" có dạng hình gì?',
          options: [
            { value: 'A', text: 'A. Hình bình hành' },
            { value: 'B', text: 'B. Hình chữ nhật' },
            { value: 'C', text: 'C. Hình thoi' }
          ],
          fields: [{ id: 'f1', label: 'Đáp án đúng', accept: ['C'], displayAnswer: 'C' }],
          explanation: 'Dãy lặp theo quy luật xen kẽ hình bình hành và hình thoi -> vị trí "?" là hình thoi (chọn C).'
        },
        {
          id: 'b31-t2-c3',
          number: 'Câu 3',
          prompt: 'Hãy xác định điểm D và điểm I để ABCD và EGHI là hình thoi và vẽ các hình thoi đó (trang 107).',
          diagram: {
            type: 'fallback',
            warning: 'Lưới điểm xác định D và I đối chiếu trực tiếp trang 107 sách',
            labels: ['Xác định điểm D để ABCD là hình thoi', 'Xác định điểm I để EGHI là hình thoi']
          },
          fields: [
            {
              id: 'f1',
              label: 'Xác nhận xác định điểm D, I',
              accept: ['xong', 'đã vẽ', 'da ve'],
              displayAnswer: 'Đã xác định D, I và vẽ hoàn chỉnh hai hình thoi'
            }
          ],
          explanation: 'Dựa vào tính chất 4 cạnh bằng nhau và các cặp cạnh đối song song của hình thoi để xác định D và I.'
        },
        {
          id: 'b31-t2-c4',
          number: 'Câu 4',
          prompt: 'Khoanh vào chữ đặt trước câu trả lời đúng. Hình trên trang 108 có mấy hình thoi?',
          diagram: {
            type: 'fallback',
            warning: 'Hình vẽ đếm số hình thoi đối chiếu trực tiếp trang 108 sách',
            labels: ['Đếm số hình thoi trên trang 108']
          },
          options: [
            { value: 'A', text: 'A. 1' },
            { value: 'B', text: 'B. 2' },
            { value: 'C', text: 'C. 3' },
            { value: 'D', text: 'D. 4' }
          ],
          fields: [{ id: 'f1', label: 'Đáp án đúng', accept: ['C'], displayAnswer: 'C' }],
          explanation: 'Hình vẽ có 3 hình thoi -> chọn C.'
        }
      ]
    },

    // ==================== BÀI 32: LUYỆN TẬP CHUNG ====================
    {
      id: 'bai-32-tiet-1',
      bai: 32,
      tiet: 1,
      title: 'Bài 32. Luyện tập chung – Tiết 1',
      pages: [110, 111],
      questions: [
        {
          id: 'b32-t1-c1',
          number: 'Câu 1',
          prompt: 'Quan sát hình vẽ và trả lời câu hỏi. Việt có một chồng các hình gồm hình tròn, hình vuông, hình tam giác, hình chữ nhật và hình bình hành. Việt muốn lấy từng hình mà không làm xê dịch các hình còn lại. Hỏi Việt cần lấy các hình đó theo thứ tự như thế nào?',
          diagram: {
            type: 'fallback',
            warning: 'Chồng hình xếp chồng lên nhau đối chiếu trực tiếp trang 110 sách',
            labels: ['Hình tròn', 'Hình vuông', 'Hình tam giác', 'Hình chữ nhật', 'Hình bình hành']
          },
          fields: [
            {
              id: 'f1',
              label: 'Thứ tự lấy các hình',
              accept: [
                {
                  type: 'list',
                  items: ['hình tam giác', 'hình tròn', 'hình bình hành', 'hình vuông', 'hình chữ nhật'],
                  unordered: false
                },
                'Hình tam giác, hình tròn, hình bình hành, hình vuông, hình chữ nhật'
              ],
              displayAnswer: 'Hình tam giác, hình tròn, hình bình hành, hình vuông, hình chữ nhật'
            }
          ],
          explanation: 'Lấy từ hình nằm trên cùng xuống dưới cùng: hình tam giác, hình tròn, hình bình hành, hình vuông, hình chữ nhật.'
        },
        {
          id: 'b32-t1-c2',
          number: 'Câu 2',
          prompt: 'Cho 5 đoạn thẳng trong hình trên trang 110. Hãy tìm và tô màu đỏ cho hai đoạn thẳng vuông góc với nhau, màu xanh cho hai đoạn thẳng song song với nhau.',
          diagram: {
            type: 'fallback',
            warning: '5 đoạn thẳng đối chiếu trực tiếp trang 110 sách',
            labels: ['Tô màu đỏ 2 đoạn thẳng vuông góc', 'Tô màu xanh 2 đoạn thẳng song song']
          },
          fields: [
            {
              id: 'f1',
              label: 'Xác nhận tô màu',
              accept: ['xong', 'đã tô', 'da to'],
              displayAnswer: 'Đã tô đỏ cặp vuông góc và tô xanh cặp song song'
            }
          ],
          explanation: 'Dùng ê ke xác định hai đoạn thẳng tạo góc vuông (tô đỏ) và hai đoạn thẳng song song không cắt nhau (tô xanh).'
        },
        {
          id: 'b32-t1-c3',
          number: 'Câu 3',
          prompt: 'a) Vẽ hình tròn tâm O, đường kính AB (trang 111).',
          diagram: {
            type: 'svg',
            id: 'b32-t1-c3-svg',
            svg: `<svg viewBox="0 0 220 160" width="100%" style="max-width:220px;display:block;margin:auto;">
              <circle cx="110" cy="80" r="55" fill="none" stroke="#0f172a" stroke-width="2"/>
              <line x1="55" y1="80" x2="165" y2="80" stroke="#0284c7" stroke-width="1.8"/>
              <circle cx="110" cy="80" r="3" fill="#0f172a"/>
              <text x="110" y="72" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a">O</text>
              <text x="45" y="84" font-size="12" font-weight="bold" fill="#0f172a">A</text>
              <text x="172" y="84" font-size="12" font-weight="bold" fill="#0f172a">B</text>
            </svg>`
          },
          fields: [
            {
              id: 'f1',
              label: 'Xác nhận vẽ hình tròn tâm O, đường kính AB',
              accept: ['xong', 'đã vẽ', 'da ve'],
              displayAnswer: 'Đã vẽ hình tròn tâm O, đường kính AB đi qua O'
            }
          ],
          explanation: 'Vẽ đường tròn tâm O rồi kẻ đoạn thẳng AB đi qua tâm O, có hai đầu mút nằm trên đường tròn.'
        }
      ]
    },
    {
      id: 'bai-32-tiet-2',
      bai: 32,
      tiet: 2,
      title: 'Bài 32. Luyện tập chung – Tiết 2',
      pages: [111, 112],
      questions: [
        {
          id: 'b32-t2-c1',
          number: 'Câu 1',
          prompt: 'Quan sát hình bên và trả lời câu hỏi: a) Theo dự đoán của em thì hai đoạn thẳng song song trong hình bên có cùng độ dài hay không? b) Kiểm tra lại bằng cách sử dụng thước kẻ. Theo kết quả kiểm tra thì hai đoạn thẳng đó có cùng độ dài hay không?',
          subItems: [
            { prefix: 'a) Dự đoán:', input: '{{input:a1}}', suffix: '' },
            { prefix: 'b) Kiểm tra bằng thước kẻ:', input: '{{input:b1}}', suffix: '' }
          ],
          fields: [
            { id: 'a1', label: 'Dự đoán', accept: ['có', 'cùng độ dài', 'bằng nhau'], displayAnswer: 'Có' },
            { id: 'b1', label: 'Kết quả kiểm tra', accept: ['có', 'cùng độ dài', 'bằng nhau'], displayAnswer: 'Có' }
          ],
          explanation: 'Cả dự đoán và kết quả đo bằng thước kẻ đều cho thấy hai đoạn thẳng song song trong hình có cùng độ dài.'
        },
        {
          id: 'b32-t2-c2',
          number: 'Câu 2',
          prompt: 'Đ, S? (Nhập Đ hoặc S) cho các nhận xét về hình vẽ trang 112:',
          subItems: [
            { prefix: 'a) Đoạn thẳng AD song song với đoạn thẳng BC ->', input: '{{input:a1}}', suffix: '' },
            { prefix: 'b) Đoạn thẳng HC song song với đoạn thẳng AD ->', input: '{{input:b1}}', suffix: '' },
            { prefix: 'c) Đoạn thẳng HC vuông góc với đoạn thẳng DC ->', input: '{{input:c1}}', suffix: '' },
            { prefix: 'd) Đoạn thẳng AH song song với đoạn thẳng BC ->', input: '{{input:d1}}', suffix: '' }
          ],
          fields: [
            { id: 'a1', label: 'Câu 2a', accept: ['Đ', 'D'], displayAnswer: 'Đ' },
            { id: 'b1', label: 'Câu 2b', accept: ['S'], displayAnswer: 'S' },
            { id: 'c1', label: 'Câu 2c', accept: ['Đ', 'D'], displayAnswer: 'Đ' },
            { id: 'd1', label: 'Câu 2d', accept: ['S'], displayAnswer: 'S' }
          ],
          explanation: 'a) AD song song với BC -> Đ; b) HC không song song với AD -> S; c) HC vuông góc với DC -> Đ; d) AH không song song với BC -> S.'
        },
        {
          id: 'b32-t2-c3',
          number: 'Câu 3',
          prompt: 'a) Vẽ đoạn thẳng MN song song với đoạn thẳng AC, điểm N nằm trên đoạn thẳng BC. b) Khoanh vào chữ đặt trước câu trả lời đúng: Nếu cắt hình vuông ABCD thành các phần theo đoạn thẳng AC, OM và MN thì với các phần đó, ta không thể ghép được hình nào trong các hình dưới đây?',
          diagram: {
            type: 'fallback',
            warning: 'Hình vuông ABCD và các hình ghép A, B, C đối chiếu trực tiếp trang 112 sách',
            labels: ['Hình vuông ABCD', 'Các mảnh cắt theo AC, OM, MN', 'Lựa chọn A, B, C']
          },
          options: [
            { value: 'A', text: 'A' },
            { value: 'B', text: 'B' },
            { value: 'C', text: 'C' }
          ],
          fields: [{ id: 'f1', label: 'Hình không thể ghép được', accept: ['B'], displayAnswer: 'B' }],
          explanation: 'Với các phần cắt theo AC, OM và MN từ hình vuông ABCD, không thể ghép được hình B.'
        },
        {
          id: 'b32-t2-c4',
          number: 'Câu 4',
          prompt: 'Lấy các que tính xếp thành hình dưới đây. Di chuyển 2 que tính để được 3 hình thoi. Hãy vẽ hình mô tả cách xếp các que tính sau khi di chuyển.',
          diagram: {
            type: 'matchsticks',
            id: 'b32-t2-c4-svg',
            caption: 'Hình xếp que tính ban đầu (trang 112) – các que đỏ gợi ý vị trí có thể chuyển để tạo 3 hình thoi',
            width: 320,
            height: 150,
            sticks: [
              // Hình thoi 1 (trái)
              { x1: 60, y1: 75, x2: 105, y2: 35, highlight: false },
              { x1: 105, y1: 35, x2: 150, y2: 75, highlight: false },
              { x1: 60, y1: 75, x2: 105, y2: 115, highlight: false },
              { x1: 105, y1: 115, x2: 150, y2: 75, highlight: false },
              // Hình thoi 2 (phải)
              { x1: 150, y1: 75, x2: 195, y2: 35, highlight: false },
              { x1: 195, y1: 35, x2: 240, y2: 75, highlight: false },
              { x1: 150, y1: 75, x2: 195, y2: 115, highlight: false },
              { x1: 195, y1: 115, x2: 240, y2: 75, highlight: false },
              // Hai que ngoài cùng/nhánh phụ biểu thị 2 que di chuyển
              { x1: 240, y1: 75, x2: 285, y2: 35, highlight: true },
              { x1: 240, y1: 75, x2: 285, y2: 115, highlight: true }
            ]
          },
          fields: [
            {
              id: 'f1',
              label: 'Số hình thoi tạo được sau khi di chuyển 2 que',
              accept: ['3', '3 hình thoi', 'ba'],
              unitAfter: 'hình thoi',
              displayAnswer: '3'
            }
          ],
          explanation: 'Chuyển 2 que tính ghép nối tiếp các cạnh bằng nhau để tạo thành cụm gồm 3 hình thoi liền nhau.'
        }
      ]
    },
    {
      id: 'bai-32-tiet-3',
      bai: 32,
      tiet: 3,
      title: 'Bài 32. Luyện tập chung – Tiết 3',
      pages: [113],
      questions: [
        {
          id: 'b32-t3-c1',
          number: 'Câu 1',
          prompt: 'Điền "vuông góc" hoặc "không vuông góc" vào chỗ chấm cho thích hợp; vẽ đoạn thẳng PQ và đoạn thẳng RS song song với đoạn thẳng MN (trang 113).',
          diagram: {
            type: 'svg',
            id: 'b32-t3-c1-svg',
            svg: `<svg viewBox="0 0 260 110" width="100%" style="max-width:260px;display:block;margin:auto;">
              <line x1="40" y1="55" x2="220" y2="55" stroke="#0f172a" stroke-width="2.5"/>
              <text x="32" y="59" font-size="12" font-weight="bold" fill="#0f172a">M</text>
              <text x="228" y="59" font-size="12" font-weight="bold" fill="#0f172a">N</text>
            </svg>`
          },
          fields: [
            {
              id: 'f1',
              label: 'Xác nhận điền và vẽ PQ, RS song song MN',
              accept: ['xong', 'song song', 'vuông góc', 'không vuông góc'],
              displayAnswer: 'Đã kiểm tra vuông góc/không vuông góc và vẽ PQ, RS song song với MN'
            }
          ],
          explanation: 'Dùng ê ke kiểm tra tính vuông góc rồi vẽ các đoạn thẳng PQ và RS có cùng phương, không cắt đoạn thẳng MN.'
        }
      ]
    }
  ];

  // ==================== 4. ENGINE HIỂN THỊ & CHẤM BÀI ====================
  const Batch4Engine = {
    lessons: BATCH_4_LESSONS,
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
            <button type="button" class="vbt-btn-grade" onclick="Batch4Engine.gradeLesson('${lesson.id}')">Chấm bài</button>
            <button type="button" class="vbt-btn-reset" onclick="Batch4Engine.resetLesson('${lesson.id}')">Làm lại</button>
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

  global.BATCH_4_LESSONS = BATCH_4_LESSONS;
  global.SmartGrader = SmartGrader;
  global.MatchstickRenderer = MatchstickRenderer;
  global.VisualRenderer = VisualRenderer;
  global.Batch4Engine = Batch4Engine;
})(typeof window !== 'undefined' ? window : globalThis);
