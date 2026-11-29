// ============================================================================
// BATCH-1.JS: DỮ LIỆU ĐẦY ĐỦ BÀI 1 ĐẾN BÀI 8 (TRANG 5 - TRANG 32)
// VỞ BÀI TẬP TOÁN 4 - TẬP 1 (KẾT NỐI TRI THỨC VỚI CUỘC SỐNG)
// ============================================================================

window.BATCH_1_DATA = [
  // ==========================================================================
  // TUẦN 1: BÀI 1 & BÀI 2 (TIẾT 1, TIẾT 2)
  // ==========================================================================
  {
    id: 'bai_1',
    week: 'Tuần 1',
    title: 'Bài 1. Ôn tập các số đến 100 000',
    pages: '5 - 7',
    sections: [
      {
        title: 'Tiết 1',
        page: '5 - 6',
        questions: [
          {
            id: 'b1_t1_c1',
            page: 5,
            kind: 'table',
            title: 'Câu 1. Hoàn thành bảng sau (theo mẫu).',
            layoutHtml: `
              <table class="book-table">
                <thead>
                  <tr>
                    <th>Viết số</th>
                    <th>Hàng chục nghìn</th>
                    <th>Hàng nghìn</th>
                    <th>Hàng trăm</th>
                    <th>Hàng chục</th>
                    <th>Hàng đơn vị</th>
                    <th>Đọc số</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="sample-row">
                    <td><strong>41 706</strong> <em>(Mẫu)</em></td>
                    <td>4</td>
                    <td>1</td>
                    <td>7</td>
                    <td>0</td>
                    <td>6</td>
                    <td>bốn mươi mốt nghìn bảy trăm linh sáu</td>
                  </tr>
                  <tr>
                    <td>{{0}}</td>
                    <td>5</td>
                    <td>3</td>
                    <td>0</td>
                    <td>1</td>
                    <td>4</td>
                    <td>{{1}}</td>
                  </tr>
                  <tr>
                    <td>96 375</td>
                    <td>{{2}}</td>
                    <td>{{3}}</td>
                    <td>{{4}}</td>
                    <td>{{5}}</td>
                    <td>{{6}}</td>
                    <td>chín mươi sáu nghìn ba trăm bảy mươi lăm</td>
                  </tr>
                  <tr>
                    <td>{{7}}</td>
                    <td>{{8}}</td>
                    <td>9</td>
                    <td>3</td>
                    <td>0</td>
                    <td>9</td>
                    <td>chín nghìn ba trăm linh chín</td>
                  </tr>
                </tbody>
              </table>
            `,
            inputs: [
              { width: '105px', rule: { type: 'number', answer: '53014' } },
              { width: '210px', rule: { type: 'text', answer: 'năm mươi ba nghìn không trăm mười bốn' } },
              { digitBox: true, rule: { type: 'number', answer: '9' } },
              { digitBox: true, rule: { type: 'number', answer: '6' } },
              { digitBox: true, rule: { type: 'number', answer: '3' } },
              { digitBox: true, rule: { type: 'number', answer: '7' } },
              { digitBox: true, rule: { type: 'number', answer: '5' } },
              { width: '105px', rule: { type: 'number', answer: '9309' } },
              { width: '75px', placeholder: 'trống/0', rule: { type: 'text', answer: ['', '0', '-', 'không'] } }
            ],
            explanation:
              '• Hàng 2: Gồm 5 chục nghìn, 3 nghìn, 0 trăm, 1 chục, 4 đơn vị → Viết số: <strong>53 014</strong>; Đọc số: <strong>năm mươi ba nghìn không trăm mười bốn</strong>.<br/>' +
              '• Hàng 3: Số 96 375 gồm: Hàng chục nghìn: <strong>9</strong>, Hàng nghìn: <strong>6</strong>, Hàng trăm: <strong>3</strong>, Hàng chục: <strong>7</strong>, Hàng đơn vị: <strong>5</strong>.<br/>' +
              '• Hàng 4: "chín nghìn ba trăm linh chín" → Viết số: <strong>9 309</strong> (không có hàng chục nghìn, điền <strong>0</strong> hoặc để trống).'
          },
          {
            id: 'b1_t1_c2',
            page: 5,
            kind: 'match',
            title: 'Câu 2. Nối (theo mẫu).',
            prompt: 'Chọn cách viết số và cách đọc số tương ứng với mỗi cấu tạo số:',
            layoutHtml: `
              <div class="sub-item" style="background:#fef9c3;">
                <strong>Mẫu:</strong> 2 chục nghìn, 5 nghìn, 3 trăm, 7 chục và 1 đơn vị → <strong>25 371</strong> → <strong>Hai mươi lăm nghìn ba trăm bảy mươi mốt</strong>
              </div>
              <div class="sub-item">
                • 6 chục nghìn, 3 nghìn, 1 trăm, 3 chục → Viết số: {{0}} → Đọc số: {{1}}
              </div>
              <div class="sub-item">
                • 8 chục nghìn, 8 nghìn, 4 trăm và 8 chục → Viết số: {{2}} → Đọc số: {{3}}
              </div>
              <div class="sub-item">
                • 9 chục nghìn, 5 nghìn và 6 đơn vị → Viết số: {{4}} → Đọc số: {{5}}
              </div>
            `,
            inputs: [
              { control: 'select', choices: ['', '88 480', '95 006', '63 130'], rule: { type: 'number', answer: '63130' } },
              { control: 'select', choices: ['', 'Tám mươi tám nghìn bốn trăm tám mươi', 'Chín mươi lăm nghìn không trăm linh sáu', 'Sáu mươi ba nghìn một trăm ba mươi'], rule: { type: 'text', answer: 'Sáu mươi ba nghìn một trăm ba mươi' } },
              { control: 'select', choices: ['', '88 480', '95 006', '63 130'], rule: { type: 'number', answer: '88480' } },
              { control: 'select', choices: ['', 'Tám mươi tám nghìn bốn trăm tám mươi', 'Chín mươi lăm nghìn không trăm linh sáu', 'Sáu mươi ba nghìn một trăm ba mươi'], rule: { type: 'text', answer: 'Tám mươi tám nghìn bốn trăm tám mươi' } },
              { control: 'select', choices: ['', '88 480', '95 006', '63 130'], rule: { type: 'number', answer: '95006' } },
              { control: 'select', choices: ['', 'Tám mươi tám nghìn bốn trăm tám mươi', 'Chín mươi lăm nghìn không trăm linh sáu', 'Sáu mươi ba nghìn một trăm ba mươi'], rule: { type: 'text', answer: 'Chín mươi lăm nghìn không trăm linh sáu' } }
            ],
            explanation:
              '• 6 chục nghìn, 3 nghìn, 1 trăm, 3 chục → <strong>63 130</strong> (Sáu mươi ba nghìn một trăm ba mươi).<br/>' +
              '• 8 chục nghìn, 8 nghìn, 4 trăm và 8 chục → <strong>88 480</strong> (Tám mươi tám nghìn bốn trăm tám mươi).<br/>' +
              '• 9 chục nghìn, 5 nghìn và 6 đơn vị → <strong>95 006</strong> (Chín mươi lăm nghìn không trăm linh sáu).'
          },
          {
            id: 'b1_t1_c3',
            page: 6,
            kind: 'fill',
            title: 'Câu 3. Viết số thích hợp vào chỗ chấm.',
            layoutHtml: `
              <div class="sub-item">a) 8 741 = 8 000 + 700 + 40 + {{0}}</div>
              <div class="sub-item">b) 54 283 = 50 000 + 4 000 + {{1}} + 80 + 3</div>
              <div class="sub-item">c) 69 240 = 60 000 + 9 000 + 200 + {{2}}</div>
              <div class="sub-item">d) 95 602 = 90 000 + 5 000 + {{3}} + 2</div>
            `,
            inputs: [
              { width: '90px', rule: { type: 'number', answer: '1' } },
              { width: '100px', rule: { type: 'number', answer: '200' } },
              { width: '90px', rule: { type: 'number', answer: '40' } },
              { width: '100px', rule: { type: 'number', answer: '600' } }
            ],
            explanation:
              'Phân tích số thành tổng các chục nghìn, nghìn, trăm, chục, đơn vị:<br/>' +
              'a) 8 741 = 8 000 + 700 + 40 + <strong>1</strong><br/>' +
              'b) 54 283 = 50 000 + 4 000 + <strong>200</strong> + 80 + 3<br/>' +
              'c) 69 240 = 60 000 + 9 000 + 200 + <strong>40</strong><br/>' +
              'd) 95 602 = 90 000 + 5 000 + <strong>600</strong> + 2'
          },
          {
            id: 'b1_t1_c4',
            page: 6,
            kind: 'fill',
            title: 'Câu 4. Số ?',
            svg: `
              <svg width="680" height="125" viewBox="0 0 680 125">
                <text x="10" y="25" font-weight="bold" font-size="14">a)</text>
                <line x1="35" y1="30" x2="660" y2="30" stroke="#0f172a" stroke-width="2"/>
                <polygon points="660,30 650,25 650,35" fill="#0f172a"/>
                <line x1="55" y1="22" x2="55" y2="38" stroke="#0f172a" stroke-width="2"/><text x="32" y="55" font-size="12">23 156</text>
                <line x1="130" y1="22" x2="130" y2="38" stroke="#0f172a" stroke-width="2"/><text x="107" y="55" font-size="12">23 157</text>
                <line x1="205" y1="22" x2="205" y2="38" stroke="#0f172a" stroke-width="2"/><rect x="182" y="42" width="46" height="18" fill="#fff" stroke="#1d4ed8"/>
                <line x1="280" y1="22" x2="280" y2="38" stroke="#0f172a" stroke-width="2"/><text x="257" y="55" font-size="12">23 159</text>
                <line x1="355" y1="22" x2="355" y2="38" stroke="#0f172a" stroke-width="2"/><rect x="332" y="42" width="46" height="18" fill="#fff" stroke="#1d4ed8"/>
                <line x1="430" y1="22" x2="430" y2="38" stroke="#0f172a" stroke-width="2"/><text x="407" y="55" font-size="12">23 161</text>
                <line x1="505" y1="22" x2="505" y2="38" stroke="#0f172a" stroke-width="2"/><rect x="482" y="42" width="46" height="18" fill="#fff" stroke="#1d4ed8"/>
                <line x1="580" y1="22" x2="580" y2="38" stroke="#0f172a" stroke-width="2"/><text x="557" y="55" font-size="12">23 163</text>

                <text x="10" y="85" font-weight="bold" font-size="14">b)</text>
                <line x1="35" y1="90" x2="660" y2="90" stroke="#0f172a" stroke-width="2"/>
                <polygon points="660,90 650,85 650,95" fill="#0f172a"/>
                <line x1="55" y1="82" x2="55" y2="98" stroke="#0f172a" stroke-width="2"/><text x="32" y="115" font-size="12">80 100</text>
                <line x1="150" y1="82" x2="150" y2="98" stroke="#0f172a" stroke-width="2"/><rect x="127" y="102" width="46" height="18" fill="#fff" stroke="#1d4ed8"/>
                <line x1="245" y1="82" x2="245" y2="98" stroke="#0f172a" stroke-width="2"/><text x="222" y="115" font-size="12">80 300</text>
                <line x1="340" y1="82" x2="340" y2="98" stroke="#0f172a" stroke-width="2"/><text x="317" y="115" font-size="12">80 400</text>
                <line x1="435" y1="82" x2="435" y2="98" stroke="#0f172a" stroke-width="2"/><text x="412" y="115" font-size="12">80 500</text>
                <line x1="530" y1="82" x2="530" y2="98" stroke="#0f172a" stroke-width="2"/><rect x="507" y="102" width="46" height="18" fill="#fff" stroke="#1d4ed8"/>
                <line x1="625" y1="82" x2="625" y2="98" stroke="#0f172a" stroke-width="2"/><rect x="602" y="102" width="46" height="18" fill="#fff" stroke="#1d4ed8"/>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">a) 23 156; 23 157; {{0}}; 23 159; {{1}}; 23 161; {{2}}; 23 163</div>
              <div class="sub-item">b) 80 100; {{3}}; 80 300; 80 400; 80 500; {{4}}; {{5}}</div>
            `,
            inputs: [
              { width: '95px', rule: { type: 'number', answer: '23158' } },
              { width: '95px', rule: { type: 'number', answer: '23160' } },
              { width: '95px', rule: { type: 'number', answer: '23162' } },
              { width: '95px', rule: { type: 'number', answer: '80200' } },
              { width: '95px', rule: { type: 'number', answer: '80600' } },
              { width: '95px', rule: { type: 'number', answer: '80700' } }
            ],
            explanation:
              'a) Hai vạch liền nhau hơn kém nhau 1 đơn vị: <strong>23 158</strong>, <strong>23 160</strong>, <strong>23 162</strong>.<br/>' +
              'b) Hai vạch liền nhau hơn kém nhau 100 đơn vị: <strong>80 200</strong>, <strong>80 600</strong>, <strong>80 700</strong>.'
          },
          {
            id: 'b1_t1_c5',
            page: 6,
            kind: 'table',
            title: 'Câu 5. Số ?',
            layoutHtml: `
              <table class="book-table">
                <thead>
                  <tr>
                    <th>Số liền trước</th>
                    <th>Số đã cho</th>
                    <th>Số liền sau</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>40 317</td>
                    <td>40 318</td>
                    <td>{{0}}</td>
                  </tr>
                  <tr>
                    <td>{{1}}</td>
                    <td>21 420</td>
                    <td>21 421</td>
                  </tr>
                  <tr>
                    <td>{{2}}</td>
                    <td>59 001</td>
                    <td>{{3}}</td>
                  </tr>
                  <tr>
                    <td>{{4}}</td>
                    <td>87 500</td>
                    <td>{{5}}</td>
                  </tr>
                </tbody>
              </table>
            `,
            inputs: [
              { width: '105px', rule: { type: 'number', answer: '40319' } },
              { width: '105px', rule: { type: 'number', answer: '21419' } },
              { width: '105px', rule: { type: 'number', answer: '59000' } },
              { width: '105px', rule: { type: 'number', answer: '59002' } },
              { width: '105px', rule: { type: 'number', answer: '87499' } },
              { width: '105px', rule: { type: 'number', answer: '87501' } }
            ],
            explanation:
              '• Số liền sau của 40 318 là <strong>40 319</strong>.<br/>' +
              '• Số liền trước của 21 420 là <strong>21 419</strong>.<br/>' +
              '• Số liền trước của 59 001 là <strong>59 000</strong>; số liền sau là <strong>59 002</strong>.<br/>' +
              '• Số liền trước của 87 500 là <strong>87 499</strong>; số liền sau là <strong>87 501</strong>.'
          }
        ]
      },
      {
        title: 'Tiết 2',
        page: '6 - 7',
        questions: [
          {
            id: 'b1_t2_c1',
            page: 6,
            kind: 'fill',
            title: 'Câu 1. >; <; = ?',
            layoutHtml: `
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                <div class="sub-item">
                  <strong>a)</strong><br/>
                  10 000 {{0}} 9 999<br/>
                  83 689 {{1}} 83 700<br/>
                  42 000 {{2}} 41 999
                </div>
                <div class="sub-item">
                  <strong>b)</strong><br/>
                  7 452 {{3}} 7 000 + 500 + 40 + 2<br/>
                  68 704 {{4}} 60 000 + 8 000 + 700 + 4<br/>
                  90 990 {{5}} 90 000 + 900 + 90
                </div>
              </div>
            `,
            inputs: [
              { control: 'select', choices: ['', '>', '<', '='], rule: { type: 'text', answer: '>' } },
              { control: 'select', choices: ['', '>', '<', '='], rule: { type: 'text', answer: '<' } },
              { control: 'select', choices: ['', '>', '<', '='], rule: { type: 'text', answer: '>' } },
              { control: 'select', choices: ['', '>', '<', '='], rule: { type: 'text', answer: '<' } },
              { control: 'select', choices: ['', '>', '<', '='], rule: { type: 'text', answer: '=' } },
              { control: 'select', choices: ['', '>', '<', '='], rule: { type: 'text', answer: '=' } }
            ],
            explanation:
              'a) 10 000 <strong>&gt;</strong> 9 999; 83 689 <strong>&lt;</strong> 83 700; 42 000 <strong>&gt;</strong> 41 999.<br/>' +
              'b) 7 000 + 500 + 40 + 2 = 7 542 → 7 452 <strong>&lt;</strong> 7 542.<br/>' +
              '60 000 + 8 000 + 700 + 4 = 68 704 → <strong>=</strong>.<br/>' +
              '90 000 + 900 + 90 = 90 990 → <strong>=</strong>.'
          },
          {
            id: 'b1_t2_c2a',
            page: 6,
            kind: 'mcq',
            title: 'Câu 2a. Khoanh vào chữ đặt trước câu trả lời đúng.',
            prompt: 'Trong các số 41 678, 40 768, 39 999, 50 000. Số bé nhất là:',
            options: [
              { value: 'A', label: 'A. 41 678' },
              { value: 'B', label: 'B. 40 768' },
              { value: 'C', label: 'C. 39 999' },
              { value: 'D', label: 'D. 50 000' }
            ],
            inputs: [{ rule: { type: 'text', answer: 'C' } }],
            explanation: 'So sánh hàng chục nghìn: 3 &lt; 4 &lt; 5 nên số bé nhất là <strong>39 999</strong> (Đáp án <strong>C</strong>).'
          },
          {
            id: 'b1_t2_c2b',
            page: 6,
            kind: 'mcq',
            title: 'Câu 2b. Khoanh vào chữ đặt trước câu trả lời đúng.',
            prompt: 'Số nào dưới đây có chữ số hàng nghìn là 5?',
            options: [
              { value: 'A', label: 'A. 62 597' },
              { value: 'B', label: 'B. 85 468' },
              { value: 'C', label: 'C. 51 490' },
              { value: 'D', label: 'D. 70 259' }
            ],
            inputs: [{ rule: { type: 'text', answer: 'B' } }],
            explanation: 'Số 8<strong>5</strong> 468 có chữ số hàng nghìn là 5 (Đáp án <strong>B</strong>).'
          },
          {
            id: 'b1_t2_c2c',
            page: 7,
            kind: 'mcq',
            title: 'Câu 2c. Khoanh vào chữ đặt trước câu trả lời đúng.',
            prompt: 'Số dân của một phường là 16 469 người. Số dân của phường đó làm tròn đến hàng trăm là:',
            options: [
              { value: 'A', label: 'A. 16 400' },
              { value: 'B', label: 'B. 16 000' },
              { value: 'C', label: 'C. 16 470' },
              { value: 'D', label: 'D. 16 500' }
            ],
            inputs: [{ rule: { type: 'text', answer: 'D' } }],
            explanation: 'Số 16 469 có chữ số hàng chục là 6 (&gt; 5) nên làm tròn lên thành <strong>16 500</strong> (Đáp án <strong>D</strong>).'
          },
          {
            id: 'b1_t2_c3',
            page: 7,
            kind: 'fill',
            title: 'Câu 3. Số ?',
            layoutHtml: `
              <div class="sub-item">• 8 000 + 300 + 90 + {{0}} = 8 397</div>
              <div class="sub-item">• 90 486 = 90 000 + {{1}} + 80 + 6</div>
              <div class="sub-item">• 70 000 + 600 + {{2}} + 1 = 70 691</div>
              <div class="sub-item">• 45 203 = {{3}} + 5 000 + 200 + 3</div>
            `,
            inputs: [
              { width: '80px', rule: { type: 'number', answer: '7' } },
              { width: '95px', rule: { type: 'number', answer: '400' } },
              { width: '85px', rule: { type: 'number', answer: '90' } },
              { width: '105px', rule: { type: 'number', answer: '40000' } }
            ],
            explanation:
              '• 8 000 + 300 + 90 + <strong>7</strong> = 8 397<br/>' +
              '• 90 486 = 90 000 + <strong>400</strong> + 80 + 6<br/>' +
              '• 70 000 + 600 + <strong>90</strong> + 1 = 70 691<br/>' +
              '• 45 203 = <strong>40 000</strong> + 5 000 + 200 + 3'
          },
          {
            id: 'b1_t2_c4',
            page: 7,
            kind: 'fill',
            title: 'Câu 4. Viết tiếp vào chỗ chấm cho thích hợp.',
            prompt:
              'Trong bốn ngày cuối của tuần chiến dịch tiêm chủng mở rộng, thành phố Đại Dương đã tiêm được số liều vắc-xin Sởi như sau:<br/>' +
              '• Thứ Năm: 29 650 liều vắc-xin &nbsp;&nbsp;|&nbsp;&nbsp; • Thứ Sáu: 26 986 liều vắc-xin<br/>' +
              '• Thứ Bảy: 31 875 liều vắc-xin &nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp; • Chủ nhật: 32 008 liều vắc-xin',
            layoutHtml: `
              <div class="sub-item">
                a) Thành phố Đại Dương tiêm được nhiều liều vắc-xin nhất vào ngày {{0}}.<br/>
                Thành phố Đại Dương tiêm được ít liều vắc-xin nhất vào ngày {{1}}.
              </div>
              <div class="sub-item">
                b) Tên các ngày sắp xếp theo thứ tự tiêm được số liều vắc-xin từ nhiều nhất đến ít nhất là:<br/>
                {{2}}
              </div>
            `,
            inputs: [
              { width: '130px', rule: { type: 'text', answer: ['Chủ nhật', 'ngày Chủ nhật'] } },
              { width: '130px', rule: { type: 'text', answer: ['Thứ Sáu', 'ngày Thứ Sáu', 'Thứ sáu'] } },
              {
                width: '360px',
                placeholder: 'Ví dụ: Chủ nhật, Thứ Bảy, Thứ Năm, Thứ Sáu',
                rule: {
                  type: 'text',
                  answer: [
                    'Chủ nhật, Thứ Bảy, Thứ Năm, Thứ Sáu',
                    'Chủ nhật; Thứ Bảy; Thứ Năm; Thứ Sáu',
                    'Chủ nhật, thứ bảy, thứ năm, thứ sáu'
                  ]
                }
              }
            ],
            explanation:
              'So sánh các số: 32 008 &gt; 31 875 &gt; 29 650 &gt; 26 986.<br/>' +
              'a) Nhiều nhất vào ngày <strong>Chủ nhật</strong>; ít nhất vào ngày <strong>Thứ Sáu</strong>.<br/>' +
              'b) Từ nhiều nhất đến ít nhất: <strong>Chủ nhật, Thứ Bảy, Thứ Năm, Thứ Sáu</strong>.'
          },
          {
            id: 'b1_t2_c5',
            page: 7,
            kind: 'fill',
            title: 'Câu 5. Viết số thích hợp vào chỗ chấm.',
            prompt: 'Lấy các que tính xếp thành số <strong>39 458</strong> như sau:',
            svg: `
              <svg width="460" height="115" viewBox="0 0 460 115">
                <defs>
                  <g id="match-h">
                    <rect x="0" y="0" width="38" height="6" rx="3" fill="#eab308" stroke="#854d0e" stroke-width="1"/>
                    <circle cx="36" cy="3" r="4" fill="#dc2626"/>
                  </g>
                  <g id="match-v">
                    <rect x="0" y="0" width="6" height="36" rx="3" fill="#eab308" stroke="#854d0e" stroke-width="1"/>
                    <circle cx="3" cy="3" r="4" fill="#dc2626"/>
                  </g>
                </defs>
                <g transform="translate(25,12)">
                  <use href="#match-h" x="5" y="0"/>
                  <use href="#match-v" x="41" y="5"/>
                  <use href="#match-h" x="5" y="42"/>
                  <use href="#match-v" x="41" y="47"/>
                  <use href="#match-h" x="5" y="84"/>
                </g>
                <g transform="translate(105,12)">
                  <use href="#match-h" x="5" y="0"/>
                  <use href="#match-v" x="0" y="5"/>
                  <use href="#match-v" x="41" y="5"/>
                  <use href="#match-h" x="5" y="42"/>
                  <use href="#match-v" x="41" y="47"/>
                  <use href="#match-h" x="5" y="84"/>
                </g>
                <g transform="translate(195,12)">
                  <use href="#match-v" x="0" y="5"/>
                  <use href="#match-v" x="41" y="5"/>
                  <use href="#match-h" x="5" y="42"/>
                  <use href="#match-v" x="41" y="47"/>
                </g>
                <g transform="translate(275,12)">
                  <use href="#match-h" x="5" y="0"/>
                  <use href="#match-v" x="0" y="5"/>
                  <use href="#match-h" x="5" y="42"/>
                  <use href="#match-v" x="41" y="47"/>
                  <use href="#match-h" x="5" y="84"/>
                </g>
                <g transform="translate(355,12)">
                  <use href="#match-h" x="5" y="0"/>
                  <use href="#match-v" x="0" y="5"/>
                  <use href="#match-v" x="41" y="5"/>
                  <use href="#match-h" x="5" y="42"/>
                  <use href="#match-v" x="0" y="47"/>
                  <use href="#match-v" x="41" y="47"/>
                  <use href="#match-h" x="5" y="84"/>
                </g>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">– Chuyển chỗ một que tính xếp được số lớn nhất có thể. Số đó là {{0}}</div>
              <div class="sub-item">– Chuyển chỗ hai que tính xếp được số bé nhất có thể. Số đó là {{1}}</div>
            `,
            inputs: [
              { width: '120px', rule: { type: 'number', answer: '99458' } },
              { width: '120px', rule: { type: 'number', answer: '23458' } }
            ],
            explanation:
              '• <strong>Chuyển chỗ 1 que tính để được số lớn nhất:</strong> Lấy 1 que ở thanh ngang dưới cùng của số 8 (biến số 8 thành số 9) chuyển sang thanh dọc trên bên trái của số 3 (biến số 3 thành số 9) → Số lớn nhất là <strong>99 458</strong>.<br/>' +
              '• <strong>Chuyển chỗ 2 que tính để được số bé nhất:</strong> Chuyển 1 que của số 3 tạo thành số 2 và 1 que của số 9 tạo thành số 3 → Số bé nhất có 5 chữ số xếp được là <strong>23 458</strong>.'
          }
        ]
      }
    ]
  },

  // ==========================================================================
  // BÀI 2: ÔN TẬP CÁC PHÉP TÍNH TRONG PHẠM VI 100 000 (TRANG 8 - 11)
  // ==========================================================================
  {
    id: 'bai_2',
    week: 'Tuần 1',
    title: 'Bài 2. Ôn tập các phép tính trong phạm vi 100 000',
    pages: '8 - 11',
    sections: [
      {
        title: 'Tiết 1',
        page: '8 - 9',
        questions: [
          {
            id: 'b2_t1_c1',
            page: 8,
            kind: 'fill',
            title: 'Câu 1. Tính nhẩm.',
            layoutHtml: `
              <div class="sub-item">
                <strong>a)</strong><br/>
                6 000 + 5 000 = {{0}}<br/>
                14 000 – 8 000 = {{1}}<br/>
                48 000 + 50 000 = {{2}}
              </div>
              <div class="sub-item">
                <strong>b)</strong><br/>
                27 000 + 3 000 + 7 000 = {{3}}<br/>
                52 000 – 2 000 – 30 000 = {{4}}<br/>
                63 000 + 6 000 – 39 000 = {{5}}
              </div>
            `,
            inputs: [
              { width: '110px', rule: { type: 'number', answer: '11000' } },
              { width: '110px', rule: { type: 'number', answer: '6000' } },
              { width: '110px', rule: { type: 'number', answer: '98000' } },
              { width: '110px', rule: { type: 'number', answer: '37000' } },
              { width: '110px', rule: { type: 'number', answer: '20000' } },
              { width: '110px', rule: { type: 'number', answer: '30000' } }
            ],
            explanation:
              'a) 6 000 + 5 000 = <strong>11 000</strong>; 14 000 – 8 000 = <strong>6 000</strong>; 48 000 + 50 000 = <strong>98 000</strong>.<br/>' +
              'b) 27 000 + 3 000 + 7 000 = <strong>37 000</strong>; 52 000 – 2 000 – 30 000 = <strong>20 000</strong>; 63 000 + 6 000 – 39 000 = <strong>30 000</strong>.'
          },
          {
            id: 'b2_t1_c2',
            page: 8,
            kind: 'fill',
            title: 'Câu 2. Đặt tính rồi tính.',
            layoutHtml: `
              <div class="vertical-calc-grid">
                <div class="v-calc-card">
                  <div class="v-calc-expr">7 538 + 8 291</div>
                  Kết quả: {{0}}
                </div>
                <div class="v-calc-card">
                  <div class="v-calc-expr">47 356 + 34 472</div>
                  Kết quả: {{1}}
                </div>
                <div class="v-calc-card">
                  <div class="v-calc-expr">42 152 – 926</div>
                  Kết quả: {{2}}
                </div>
                <div class="v-calc-card">
                  <div class="v-calc-expr">83 690 – 35 402</div>
                  Kết quả: {{3}}
                </div>
              </div>
            `,
            inputs: [
              { width: '115px', rule: { type: 'number', answer: '15829' } },
              { width: '115px', rule: { type: 'number', answer: '81828' } },
              { width: '115px', rule: { type: 'number', answer: '41226' } },
              { width: '115px', rule: { type: 'number', answer: '48288' } }
            ],
            explanation:
              '• 7 538 + 8 291 = <strong>15 829</strong><br/>' +
              '• 47 356 + 34 472 = <strong>81 828</strong><br/>' +
              '• 42 152 – 926 = <strong>41 226</strong><br/>' +
              '• 83 690 – 35 402 = <strong>48 288</strong>'
          },
          {
            id: 'b2_t1_c3',
            page: 8,
            kind: 'fill',
            title: 'Câu 3. Tính giá trị của biểu thức.',
            layoutHtml: `
              <div class="sub-item">
                a) 53 820 – (38 517 – 6 517) = 53 820 – {{0}} = {{1}}
              </div>
              <div class="sub-item">
                b) 20 400 + 7 250 + 3 250 = {{2}} + 3 250 = {{3}}
              </div>
            `,
            inputs: [
              { width: '110px', rule: { type: 'number', answer: '32000' } },
              { width: '110px', rule: { type: 'number', answer: '21820' } },
              { width: '110px', rule: { type: 'number', answer: '27650' } },
              { width: '110px', rule: { type: 'number', answer: '30900' } }
            ],
            explanation:
              'a) 53 820 – (38 517 – 6 517) = 53 820 – <strong>32 000</strong> = <strong>21 820</strong>.<br/>' +
              'b) 20 400 + 7 250 + 3 250 = <strong>27 650</strong> + 3 250 = <strong>30 900</strong>.'
          },
          {
            id: 'b2_t1_c4',
            page: 8,
            kind: 'word_problem',
            title: 'Câu 4. Giải bài toán có lời văn.',
            prompt:
              'Giá một đôi dép là 56 000 đồng, giá một hộp bút ít hơn giá một đôi dép là 43 500 đồng. Mẹ mua cho Lan một đôi dép và một hộp bút. Hỏi mẹ phải trả cho người bán hàng bao nhiêu tiền?',
            inputs: [
              { unit: 'đồng', rule: { type: 'number', answer: '68500' } }
            ],
            explanation:
              'Bước 1: Giá tiền một hộp bút là: 56 000 – 43 500 = 12 500 (đồng).<br/>' +
              'Bước 2: Mẹ phải trả cho người bán hàng số tiền là: 56 000 + 12 500 = <strong>68 500</strong> (đồng).'
          },
          {
            id: 'b2_t1_c5',
            page: 9,
            kind: 'fill',
            title: 'Câu 5. Viết chữ số thích hợp vào ô trống.',
            layoutHtml: `
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
                <div class="v-calc-card" style="font-family:monospace; font-size:1.1rem;">
                  <strong>a)</strong><br/>
                  <table style="margin:6px auto; border-collapse:collapse;">
                    <tr><td></td><td>4</td><td>9</td><td>{{0}}</td><td>5</td><td>7</td></tr>
                    <tr><td>+</td><td></td><td>3</td><td>6</td><td>{{1}}</td><td>{{2}}</td></tr>
                    <tr style="border-top:2px solid #000;"><td></td><td>{{3}}</td><td>3</td><td>3</td><td>9</td><td>7</td></tr>
                  </table>
                </div>
                <div class="v-calc-card" style="font-family:monospace; font-size:1.1rem;">
                  <strong>b)</strong><br/>
                  <table style="margin:6px auto; border-collapse:collapse;">
                    <tr><td></td><td>8</td><td>{{4}}</td><td>9</td><td>6</td><td>7</td></tr>
                    <tr><td>–</td><td>5</td><td>6</td><td>9</td><td>{{5}}</td><td>{{6}}</td></tr>
                    <tr style="border-top:2px solid #000;"><td></td><td>{{7}}</td><td>8</td><td>{{8}}</td><td>8</td><td>3</td></tr>
                  </table>
                </div>
              </div>
            `,
            inputs: [
              { digitBox: true, rule: { type: 'number', answer: '7' } },
              { digitBox: true, rule: { type: 'number', answer: '4' } },
              { digitBox: true, rule: { type: 'number', answer: '0' } },
              { digitBox: true, rule: { type: 'number', answer: '5' } },
              { digitBox: true, rule: { type: 'number', answer: '4' } },
              { digitBox: true, rule: { type: 'number', answer: '8' } },
              { digitBox: true, rule: { type: 'number', answer: '4' } },
              { digitBox: true, rule: { type: 'number', answer: '2' } },
              { digitBox: true, rule: { type: 'number', answer: '0' } }
            ],
            explanation:
              'a) 49 <strong>7</strong>57 + 3 6<strong>40</strong> = <strong>5</strong>3 397.<br/>' +
              'b) 8<strong>4</strong> 967 – 56 9<strong>84</strong> = <strong>2</strong>8 <strong>0</strong>83.'
          }
        ]
      },
      {
        title: 'Tiết 2',
        page: '9 - 10',
        questions: [
          {
            id: 'b2_t2_c1',
            page: 9,
            kind: 'match',
            title: 'Câu 1. Nối các phép tính có cùng kết quả.',
            layoutHtml: `
              <div class="sub-item">• 20 000 × 2 có cùng kết quả với: {{0}}</div>
              <div class="sub-item">• 5 000 × 4 có cùng kết quả với: {{1}}</div>
              <div class="sub-item">• 6 000 × 5 có cùng kết quả với: {{2}}</div>
            `,
            inputs: [
              { control: 'select', choices: ['', '60 000 : 3', '80 000 : 2', '90 000 : 3'], rule: { type: 'text', answer: '80 000 : 2' } },
              { control: 'select', choices: ['', '60 000 : 3', '80 000 : 2', '90 000 : 3'], rule: { type: 'text', answer: '60 000 : 3' } },
              { control: 'select', choices: ['', '60 000 : 3', '80 000 : 2', '90 000 : 3'], rule: { type: 'text', answer: '90 000 : 3' } }
            ],
            explanation:
              '• 20 000 × 2 = 40 000 = <strong>80 000 : 2</strong>.<br/>' +
              '• 5 000 × 4 = 20 000 = <strong>60 000 : 3</strong>.<br/>' +
              '• 6 000 × 5 = 30 000 = <strong>90 000 : 3</strong>.'
          },
          {
            id: 'b2_t2_c2',
            page: 9,
            kind: 'fill',
            title: 'Câu 2. Đặt tính rồi tính.',
            layoutHtml: `
              <div class="vertical-calc-grid">
                <div class="v-calc-card">
                  <div class="v-calc-expr">6 152 × 4</div>
                  Kết quả: {{0}}
                </div>
                <div class="v-calc-card">
                  <div class="v-calc-expr">13 051 × 7</div>
                  Kết quả: {{1}}
                </div>
                <div class="v-calc-card">
                  <div class="v-calc-expr">42 516 : 6</div>
                  Kết quả: {{2}}
                </div>
                <div class="v-calc-card">
                  <div class="v-calc-expr">72 915 : 9</div>
                  Kết quả: {{3}}
                </div>
              </div>
            `,
            inputs: [
              { width: '115px', rule: { type: 'number', answer: '24608' } },
              { width: '115px', rule: { type: 'number', answer: '91357' } },
              { width: '115px', rule: { type: 'number', answer: '7086' } },
              { width: '115px', rule: { type: 'number', answer: '8101' } }
            ],
            explanation:
              '• 6 152 × 4 = <strong>24 608</strong><br/>' +
              '• 13 051 × 7 = <strong>91 357</strong><br/>' +
              '• 42 516 : 6 = <strong>7 086</strong><br/>' +
              '• 72 915 : 9 = <strong>8 101</strong> (thương 8 101, dư 6).'
          },
          {
            id: 'b2_t2_c3',
            page: 10,
            kind: 'word_problem',
            title: 'Câu 3. Giải bài toán có lời văn.',
            prompt:
              'Có 5 xe ô tô, mỗi xe ô tô chở 3 800 kg muối lên miền núi. Dự kiến tất cả số muối đó được chia đều cho 8 xã. Hỏi mỗi xã sẽ nhận được bao nhiêu ki-lô-gam muối?',
            inputs: [
              { unit: 'kg', rule: { type: 'number', answer: '2375' } }
            ],
            explanation:
              'Bước 1: Tổng số muối 5 xe chở là: 3 800 × 5 = 19 000 (kg).<br/>' +
              'Bước 2: Mỗi xã nhận được số muối là: 19 000 : 8 = <strong>2 375</strong> (kg).'
          },
          {
            id: 'b2_t2_c4',
            page: 10,
            kind: 'fill',
            title: 'Câu 4. Tính giá trị của biểu thức.',
            layoutHtml: `
              <div class="sub-item">a) 24 000 : 6 × 5 = {{0}} × 5 = {{1}}</div>
              <div class="sub-item">b) 20 219 × (32 : 8) = 20 219 × {{2}} = {{3}}</div>
            `,
            inputs: [
              { width: '105px', rule: { type: 'number', answer: '4000' } },
              { width: '105px', rule: { type: 'number', answer: '20000' } },
              { width: '90px', rule: { type: 'number', answer: '4' } },
              { width: '115px', rule: { type: 'number', answer: '80876' } }
            ],
            explanation:
              'a) 24 000 : 6 × 5 = <strong>4 000</strong> × 5 = <strong>20 000</strong>.<br/>' +
              'b) 20 219 × (32 : 8) = 20 219 × <strong>4</strong> = <strong>80 876</strong>.'
          },
          {
            id: 'b2_t2_c5',
            page: 10,
            kind: 'fill',
            title: 'Câu 5. Viết chữ số thích hợp vào ô trống.',
            layoutHtml: `
              <div class="v-calc-card" style="max-width:260px; margin:auto; font-family:monospace; font-size:1.1rem;">
                <table style="margin:6px auto; border-collapse:collapse;">
                  <tr><td></td><td>1</td><td>{{0}}</td><td>8</td><td>{{1}}</td></tr>
                  <tr><td>×</td><td></td><td></td><td></td><td>{{2}}</td></tr>
                  <tr style="border-top:2px solid #000;"><td></td><td>{{3}}</td><td>0</td><td>{{4}}</td><td>7</td></tr>
                </table>
              </div>
            `,
            inputs: [
              { digitBox: true, rule: { type: 'number', answer: '0' } },
              { digitBox: true, rule: { type: 'number', answer: '9' } },
              { digitBox: true, rule: { type: 'number', answer: '3' } },
              { digitBox: true, rule: { type: 'number', answer: '3' } },
              { digitBox: true, rule: { type: 'number', answer: '6' } }
            ],
            explanation:
              'Phép nhân đúng là: 1<strong>0</strong>8<strong>9</strong> × <strong>3</strong> = <strong>3</strong>2<strong>6</strong>7 (hoặc 1<strong>0</strong>2<strong>9</strong> × <strong>3</strong> = <strong>3</strong>0<strong>8</strong>7).'
          }
        ]
      },
      {
        title: 'Tiết 3',
        page: '10 - 11',
        questions: [
          {
            id: 'b2_t3_c1a',
            page: 10,
            kind: 'mcq',
            title: 'Câu 1a. Khoanh vào chữ đặt trước câu trả lời đúng.',
            prompt: 'Tổng của 46 583 và 7 360 là:',
            options: [
              { value: 'A', label: 'A. 53 843' },
              { value: 'B', label: 'B. 53 943' },
              { value: 'C', label: 'C. 43 943' },
              { value: 'D', label: 'D. 39 223' }
            ],
            inputs: [{ rule: { type: 'text', answer: 'B' } }],
            explanation: '46 583 + 7 360 = <strong>53 943</strong> (Đáp án <strong>B</strong>).'
          },
          {
            id: 'b2_t3_c1b',
            page: 10,
            kind: 'mcq',
            title: 'Câu 1b. Khoanh vào chữ đặt trước câu trả lời đúng.',
            prompt: 'Hiệu của 76 539 và 57 492 là:',
            options: [
              { value: 'A', label: 'A. 19 047' },
              { value: 'B', label: 'B. 29 147' },
              { value: 'C', label: 'C. 19 147' },
              { value: 'D', label: 'D. 19 074' }
            ],
            inputs: [{ rule: { type: 'text', answer: 'A' } }],
            explanation: '76 539 – 57 492 = <strong>19 047</strong> (Đáp án <strong>A</strong>).'
          },
          {
            id: 'b2_t3_c1c',
            page: 10,
            kind: 'mcq',
            title: 'Câu 1c. Khoanh vào chữ đặt trước câu trả lời đúng.',
            prompt: 'Tích của 18 106 và 5 là:',
            options: [
              { value: 'A', label: 'A. 50 530' },
              { value: 'B', label: 'B. 90 500' },
              { value: 'C', label: 'C. 90 530' },
              { value: 'D', label: 'D. 90 503' }
            ],
            inputs: [{ rule: { type: 'text', answer: 'C' } }],
            explanation: '18 106 × 5 = <strong>90 530</strong> (Đáp án <strong>C</strong>).'
          },
          {
            id: 'b2_t3_c1d',
            page: 11,
            kind: 'mcq',
            title: 'Câu 1d. Khoanh vào chữ đặt trước câu trả lời đúng.',
            prompt: 'Thực hiện phép tính 48 724 : 7 được:',
            options: [
              { value: 'A', label: 'A. Thương là 6 960 và số dư là 11.' },
              { value: 'B', label: 'B. Thương là 696 và số dư là 4.' },
              { value: 'C', label: 'C. Thương là 6 960 và số dư là 3.' },
              { value: 'D', label: 'D. Thương là 6 960 và số dư là 4.' }
            ],
            inputs: [{ rule: { type: 'text', answer: 'D' } }],
            explanation: '48 724 : 7 = 6 960 (dư 4) (Đáp án <strong>D</strong>).'
          },
          {
            id: 'b2_t3_c2',
            page: 11,
            kind: 'word_problem',
            title: 'Câu 2. Giải bài toán có lời văn.',
            prompt:
              'Ở một siêu thị sách, tháng Tám bán được 10 620 quyển sách. Số sách bán được trong tháng Chín giảm 3 lần so với tháng Tám. Hỏi tháng Chín siêu thị đó bán được bao nhiêu quyển sách?',
            inputs: [
              { unit: 'quyển sách', rule: { type: 'number', answer: '3540' } }
            ],
            explanation:
              'Số quyển sách tháng Chín siêu thị đó bán được là: 10 620 : 3 = <strong>3 540</strong> (quyển sách).'
          },
          {
            id: 'b2_t3_c3',
            page: 11,
            kind: 'fill',
            title: 'Câu 3. Tính giá trị của biểu thức.',
            layoutHtml: `
              <div class="sub-item">a) (49 600 – 25 300) : 9 = {{0}} : 9 = {{1}}</div>
              <div class="sub-item">b) 59 360 + 4 050 × 8 = 59 360 + {{2}} = {{3}}</div>
            `,
            inputs: [
              { width: '110px', rule: { type: 'number', answer: '24300' } },
              { width: '110px', rule: { type: 'number', answer: '2700' } },
              { width: '110px', rule: { type: 'number', answer: '32400' } },
              { width: '115px', rule: { type: 'number', answer: '91760' } }
            ],
            explanation:
              'a) (49 600 – 25 300) : 9 = <strong>24 300</strong> : 9 = <strong>2 700</strong>.<br/>' +
              'b) 59 360 + 4 050 × 8 = 59 360 + <strong>32 400</strong> = <strong>91 760</strong>.'
          },
          {
            id: 'b2_t3_c4',
            page: 11,
            kind: 'word_problem',
            title: 'Câu 4. Giải bài toán có lời văn.',
            prompt:
              'Một cửa hàng xăng dầu nhập về 8 500 l dầu. Số lít xăng nhập về gấp 4 lần số lít dầu nhập về. Hỏi cửa hàng đó nhập về tất cả bao nhiêu lít dầu và xăng?',
            inputs: [
              { unit: 'lít', rule: { type: 'number', answer: '42500' } }
            ],
            explanation:
              'Bước 1: Số lít xăng cửa hàng nhập về là: 8 500 × 4 = 34 000 (lít).<br/>' +
              'Bước 2: Cửa hàng nhập về tất cả số lít dầu và xăng là: 8 500 + 34 000 = <strong>42 500</strong> (lít).'
          },
          {
            id: 'b2_t3_c5',
            page: 11,
            kind: 'fill',
            title: 'Câu 5. Tính nhẩm.',
            layoutHtml: `
              <div class="sub-item">a) (46 000 – 40 000) × 5 = {{0}}</div>
              <div class="sub-item">b) 9 000 + 42 000 : 6 = {{1}}</div>
            `,
            inputs: [
              { width: '115px', rule: { type: 'number', answer: '30000' } },
              { width: '115px', rule: { type: 'number', answer: '16000' } }
            ],
            explanation:
              'a) (46 000 – 40 000) × 5 = 6 000 × 5 = <strong>30 000</strong>.<br/>' +
              'b) 9 000 + 42 000 : 6 = 9 000 + 7 000 = <strong>16 000</strong>.'
          }
        ]
      }
    ]
  },

  // ==========================================================================
  // TUẦN 2: BÀI 3, BÀI 4, BÀI 5 (TRANG 12 - 19)
  // ==========================================================================
  {
    id: 'bai_3',
    week: 'Tuần 2',
    title: 'Bài 3. Số chẵn, số lẻ',
    pages: '12 - 13',
    sections: [
      {
        title: 'Tiết 1',
        page: '12',
        questions: [
          {
            id: 'b3_t1_c1',
            page: 12,
            kind: 'fill',
            title: 'Câu 1. Khoanh màu đỏ vào số chẵn, màu xanh vào số lẻ trong các số dưới đây.',
            prompt: 'Các số đã cho: <strong>129 ; 3 150 ; 5 108 ; 371 ; 943 ; 6 565 ; 6 496 ; 872 ; 1 134 ; 207</strong>',
            layoutHtml: `
              <div class="sub-item">• Các số chẵn (màu đỏ) là: {{0}}</div>
              <div class="sub-item">• Các số lẻ (màu xanh) là: {{1}}</div>
            `,
            inputs: [
              { width: '340px', placeholder: 'Nhập các số chẵn, cách nhau dấu phẩy', rule: { type: 'set', answer: ['3150', '5108', '6496', '872', '1134'] } },
              { width: '340px', placeholder: 'Nhập các số lẻ, cách nhau dấu phẩy', rule: { type: 'set', answer: ['129', '371', '943', '6565', '207'] } }
            ],
            explanation:
              '• Số chẵn có chữ số tận cùng là 0, 2, 4, 6, 8: <strong>3 150, 5 108, 6 496, 872, 1 134</strong>.<br/>' +
              '• Số lẻ có chữ số tận cùng là 1, 3, 5, 7, 9: <strong>129, 371, 943, 6 565, 207</strong>.'
          },
          {
            id: 'b3_t1_c2',
            page: 12,
            kind: 'fill',
            title: 'Câu 2. Viết tiếp vào chỗ chấm cho thích hợp.',
            svg: `
              <svg width="650" height="65" viewBox="0 0 650 65">
                <line x1="20" y1="25" x2="630" y2="25" stroke="#0f172a" stroke-width="2"/>
                <polygon points="630,25 620,20 620,30" fill="#0f172a"/>
                <line x1="40" y1="18" x2="40" y2="32" stroke="#0f172a" stroke-width="2"/><text x="33" y="50" font-size="13" font-weight="bold">10</text>
                <line x1="86" y1="18" x2="86" y2="32" stroke="#0f172a" stroke-width="2"/><text x="79" y="50" font-size="13" font-weight="bold">11</text>
                <line x1="132" y1="18" x2="132" y2="32" stroke="#0f172a" stroke-width="2"/><text x="125" y="50" font-size="13" font-weight="bold">12</text>
                <line x1="178" y1="18" x2="178" y2="32" stroke="#0f172a" stroke-width="2"/><text x="171" y="50" font-size="13" font-weight="bold">13</text>
                <line x1="224" y1="18" x2="224" y2="32" stroke="#0f172a" stroke-width="2"/><text x="217" y="50" font-size="13" font-weight="bold">14</text>
                <line x1="270" y1="18" x2="270" y2="32" stroke="#0f172a" stroke-width="2"/><text x="263" y="50" font-size="13" font-weight="bold">15</text>
                <line x1="316" y1="18" x2="316" y2="32" stroke="#0f172a" stroke-width="2"/><text x="309" y="50" font-size="13" font-weight="bold">16</text>
                <line x1="362" y1="18" x2="362" y2="32" stroke="#0f172a" stroke-width="2"/><text x="355" y="50" font-size="13" font-weight="bold">17</text>
                <line x1="408" y1="18" x2="408" y2="32" stroke="#0f172a" stroke-width="2"/><text x="401" y="50" font-size="13" font-weight="bold">18</text>
                <line x1="454" y1="18" x2="454" y2="32" stroke="#0f172a" stroke-width="2"/><text x="447" y="50" font-size="13" font-weight="bold">19</text>
                <line x1="500" y1="18" x2="500" y2="32" stroke="#0f172a" stroke-width="2"/><text x="493" y="50" font-size="13" font-weight="bold">20</text>
                <line x1="546" y1="18" x2="546" y2="32" stroke="#0f172a" stroke-width="2"/><text x="539" y="50" font-size="13" font-weight="bold">21</text>
                <line x1="592" y1="18" x2="592" y2="32" stroke="#0f172a" stroke-width="2"/><text x="585" y="50" font-size="13" font-weight="bold">22</text>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">Trên tia số có:<br/>
                • Các số chẵn là: {{0}}<br/>
                • Các số lẻ là: {{1}}
              </div>
            `,
            inputs: [
              { width: '320px', rule: { type: 'set', answer: ['10', '12', '14', '16', '18', '20', '22'] } },
              { width: '320px', rule: { type: 'set', answer: ['11', '13', '15', '17', '19', '21'] } }
            ],
            explanation:
              '• Các số chẵn trên tia số: <strong>10, 12, 14, 16, 18, 20, 22</strong>.<br/>' +
              '• Các số lẻ trên tia số: <strong>11, 13, 15, 17, 19, 21</strong>.'
          },
          {
            id: 'b3_t1_c3',
            page: 12,
            kind: 'fill',
            title: 'Câu 3. Viết số thích hợp vào chỗ chấm.',
            layoutHtml: `
              <div class="sub-item">Từ 110 đến 131 có {{0}} số chẵn, có {{1}} số lẻ.</div>
            `,
            inputs: [
              { width: '80px', rule: { type: 'number', answer: '11' } },
              { width: '80px', rule: { type: 'number', answer: '11' } }
            ],
            explanation:
              'Từ 110 đến 131 có tất cả 22 số tự nhiên liên tiếp (bắt đầu bằng số chẵn 110 và kết thúc bằng số lẻ 131), nên có <strong>11</strong> số chẵn và <strong>11</strong> số lẻ.'
          },
          {
            id: 'b3_t1_c4',
            page: 12,
            kind: 'word_problem',
            title: 'Câu 4. Giải bài toán có lời văn.',
            prompt: 'Việt đếm các số cách đều 5 từ 0 đến 100. Hỏi Việt đã đếm được bao nhiêu số chẵn, bao nhiêu số lẻ?',
            inputs: [
              { prefix: 'Số chẵn:', unit: 'số chẵn', rule: { type: 'number', answer: '11' } },
              { prefix: 'Số lẻ:', unit: 'số lẻ', rule: { type: 'number', answer: '10' } }
            ],
            explanation:
              'Các số cách đều 5 từ 0 đến 100 là: 0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100 (tất cả 21 số).<br/>' +
              '• Các số chẵn tận cùng bằng 0: 0, 10, 20, ..., 100 → có <strong>11</strong> số chẵn.<br/>' +
              '• Các số lẻ tận cùng bằng 5: 5, 15, 25, ..., 95 → có <strong>10</strong> số lẻ.'
          }
        ]
      },
      {
        title: 'Tiết 2',
        page: '12 - 13',
        questions: [
          {
            id: 'b3_t2_c1',
            page: 12,
            kind: 'fill',
            title: 'Câu 1. Số ?',
            layoutHtml: `
              <div class="sub-item">a) Bên dãy số chẵn: 120 ; 122 ; {{0}} ; {{1}} ; {{2}} ; 130</div>
              <div class="sub-item">b) Bên dãy số lẻ: 121 ; 123 ; {{3}} ; {{4}} ; {{5}} ; 131</div>
            `,
            inputs: [
              { width: '80px', rule: { type: 'number', answer: '124' } },
              { width: '80px', rule: { type: 'number', answer: '126' } },
              { width: '80px', rule: { type: 'number', answer: '128' } },
              { width: '80px', rule: { type: 'number', answer: '125' } },
              { width: '80px', rule: { type: 'number', answer: '127' } },
              { width: '80px', rule: { type: 'number', answer: '129' } }
            ],
            explanation:
              'a) Dãy số chẵn liên tiếp: 120, 122, <strong>124</strong>, <strong>126</strong>, <strong>128</strong>, 130.<br/>' +
              'b) Dãy số lẻ liên tiếp: 121, 123, <strong>125</strong>, <strong>127</strong>, <strong>129</strong>, 131.'
          },
          {
            id: 'b3_t2_c2',
            page: 13,
            kind: 'fill',
            title: 'Câu 2. Viết tên bông hoa A, B, C hoặc D thích hợp vào chỗ chấm.',
            svg: `
              <svg width="560" height="190" viewBox="0 0 560 190">
                <circle cx="40" cy="95" r="18" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
                <text x="27" y="100" font-size="12" font-weight="bold">Ong</text>
                <path d="M58,88 Q130,50 220,50" fill="none" stroke="#0284c7" stroke-width="3"/>
                <text x="125" y="45" font-size="13" font-weight="bold" fill="#0f172a">2 107</text>
                <path d="M220,50 Q310,25 430,25" fill="none" stroke="#0284c7" stroke-width="3"/>
                <text x="315" y="22" font-size="13" font-weight="bold">361</text>
                <circle cx="450" cy="25" r="15" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>
                <text x="445" y="30" font-weight="bold">A</text>
                <path d="M220,50 Q310,75 430,75" fill="none" stroke="#0284c7" stroke-width="3"/>
                <text x="315" y="70" font-size="13" font-weight="bold">6 408</text>
                <circle cx="450" cy="75" r="15" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>
                <text x="445" y="80" font-weight="bold">B</text>

                <path d="M58,102 Q130,140 220,140" fill="none" stroke="#0284c7" stroke-width="3"/>
                <text x="125" y="135" font-size="13" font-weight="bold" fill="#0f172a">4 210</text>
                <path d="M220,140 Q310,115 430,115" fill="none" stroke="#0284c7" stroke-width="3"/>
                <text x="315" y="112" font-size="13" font-weight="bold">1 965</text>
                <circle cx="450" cy="115" r="15" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>
                <text x="445" y="120" font-weight="bold">C</text>
                <path d="M220,140 Q310,165 430,165" fill="none" stroke="#0284c7" stroke-width="3"/>
                <text x="315" y="160" font-size="13" font-weight="bold">1 954</text>
                <circle cx="450" cy="165" r="15" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>
                <text x="445" y="170" font-weight="bold">D</text>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">
                Con ong bay theo đường:<br/>
                a) Ghi các số chẵn thì đến bông hoa {{0}}<br/>
                b) Ghi các số lẻ thì đến bông hoa {{1}}<br/>
                c) Ghi số chẵn rồi đến số lẻ thì đến bông hoa {{2}}<br/>
                d) Ghi số lẻ rồi đến số chẵn thì đến bông hoa {{3}}
              </div>
            `,
            inputs: [
              { digitBox: true, rule: { type: 'text', answer: 'D' } },
              { digitBox: true, rule: { type: 'text', answer: 'A' } },
              { digitBox: true, rule: { type: 'text', answer: 'C' } },
              { digitBox: true, rule: { type: 'text', answer: 'B' } }
            ],
            explanation:
              'a) 4 210 (chẵn) → 1 954 (chẵn) → Bông hoa <strong>D</strong>.<br/>' +
              'b) 2 107 (lẻ) → 361 (lẻ) → Bông hoa <strong>A</strong>.<br/>' +
              'c) 4 210 (chẵn) → 1 965 (lẻ) → Bông hoa <strong>C</strong>.<br/>' +
              'd) 2 107 (lẻ) → 6 408 (chẵn) → Bông hoa <strong>B</strong>.'
          },
          {
            id: 'b3_t2_c3',
            page: 13,
            kind: 'fill',
            title: 'Câu 3. a) Viết số thích hợp vào chỗ chấm. b) Viết tiếp các số để được ba số chẵn (lẻ) liên tiếp.',
            layoutHtml: `
              <div class="sub-item">
                <strong>a)</strong><br/>
                • Biết 124 và 126 là hai số chẵn liên tiếp. Hai số chẵn liên tiếp hơn kém nhau {{0}} đơn vị.<br/>
                • Biết 127 và 129 là hai số lẻ liên tiếp. Hai số lẻ liên tiếp hơn kém nhau {{1}} đơn vị.
              </div>
              <div class="sub-item">
                <strong>b)</strong><br/>
                – Viết tiếp các số chẵn để được ba số chẵn liên tiếp:<br/>
                112 ; {{2}} ; {{3}} &nbsp;&nbsp;hoặc&nbsp;&nbsp; {{4}} ; {{5}} ; 112<br/>
                – Viết tiếp các số lẻ để được ba số lẻ liên tiếp:<br/>
                261 ; {{6}} ; {{7}} &nbsp;&nbsp;hoặc&nbsp;&nbsp; {{8}} ; {{9}} ; 261
              </div>
            `,
            inputs: [
              { width: '65px', rule: { type: 'number', answer: '2' } },
              { width: '65px', rule: { type: 'number', answer: '2' } },
              { width: '75px', rule: { type: 'number', answer: '114' } },
              { width: '75px', rule: { type: 'number', answer: '116' } },
              { width: '75px', rule: { type: 'number', answer: '108' } },
              { width: '75px', rule: { type: 'number', answer: '110' } },
              { width: '75px', rule: { type: 'number', answer: '263' } },
              { width: '75px', rule: { type: 'number', answer: '265' } },
              { width: '75px', rule: { type: 'number', answer: '257' } },
              { width: '75px', rule: { type: 'number', answer: '259' } }
            ],
            explanation:
              'a) Hai số chẵn liên tiếp hơn kém nhau <strong>2</strong> đơn vị; hai số lẻ liên tiếp hơn kém nhau <strong>2</strong> đơn vị.<br/>' +
              'b) Ba số chẵn liên tiếp: 112; <strong>114</strong>; <strong>116</strong> hoặc <strong>108</strong>; <strong>110</strong>; 112.<br/>' +
              'Ba số lẻ liên tiếp: 261; <strong>263</strong>; <strong>265</strong> hoặc <strong>257</strong>; <strong>259</strong>; 261.'
          },
          {
            id: 'b3_t2_c4',
            page: 13,
            kind: 'fill',
            title: 'Câu 4. Viết tiếp vào chỗ chấm cho thích hợp.',
            prompt: 'Từ ba thẻ số <strong>9</strong>, <strong>3</strong>, <strong>0</strong> lập được:',
            layoutHtml: `
              <div class="sub-item">• Các số lẻ có ba chữ số là: {{0}}</div>
              <div class="sub-item">• Các số chẵn có ba chữ số là: {{1}}</div>
            `,
            inputs: [
              { width: '260px', placeholder: 'Cách nhau bởi dấu phẩy', rule: { type: 'set', answer: ['903', '309'] } },
              { width: '260px', placeholder: 'Cách nhau bởi dấu phẩy', rule: { type: 'set', answer: ['930', '390'] } }
            ],
            explanation:
              'Từ ba thẻ số 9, 3, 0 lập được các số có ba chữ số (hàng trăm khác 0):<br/>' +
              '• Các số lẻ (tận cùng là 3 hoặc 9): <strong>903, 309</strong>.<br/>' +
              '• Các số chẵn (tận cùng là 0): <strong>930, 390</strong>.'
          }
        ]
      }
    ]
  },

  // ==========================================================================
  // BÀI 4: BIỂU THỨC CHỨA CHỮ (TRANG 14 - 16)
  // ==========================================================================
  {
    id: 'bai_4',
    week: 'Tuần 2',
    title: 'Bài 4. Biểu thức chứa chữ',
    pages: '14 - 16',
    sections: [
      {
        title: 'Tiết 1',
        page: '14',
        questions: [
          {
            id: 'b4_t1_c1',
            page: 14,
            kind: 'fill',
            title: 'Câu 1. Tính giá trị của biểu thức.',
            layoutHtml: `
              <div class="sub-item">
                a) 20 × (a + 6) với a = 3:<br/>
                Nếu a = 3 thì 20 × (a + 6) = 20 × ({{0}} + 6) = 20 × {{1}} = {{2}}
              </div>
              <div class="sub-item">
                b) 120 – 72 : b với b = 6:<br/>
                Nếu b = 6 thì 120 – 72 : b = 120 – 72 : {{3}} = 120 – {{4}} = {{5}}
              </div>
            `,
            inputs: [
              { width: '70px', rule: { type: 'number', answer: '3' } },
              { width: '70px', rule: { type: 'number', answer: '9' } },
              { width: '90px', rule: { type: 'number', answer: '180' } },
              { width: '70px', rule: { type: 'number', answer: '6' } },
              { width: '70px', rule: { type: 'number', answer: '12' } },
              { width: '90px', rule: { type: 'number', answer: '108' } }
            ],
            explanation:
              'a) Với a = 3: 20 × (3 + 6) = 20 × 9 = <strong>180</strong>.<br/>' +
              'b) Với b = 6: 120 – 72 : 6 = 120 – 12 = <strong>108</strong>.'
          },
          {
            id: 'b4_t1_c2',
            page: 14,
            kind: 'fill',
            title: 'Câu 2. Viết tiếp vào chỗ chấm cho thích hợp.',
            prompt: 'Chu vi P của hình vuông có cạnh a được tính theo công thức: <strong>P = a × 4</strong>.',
            layoutHtml: `
              <div class="sub-item">
                • Chu vi của hình vuông với a = 6 m là P = {{0}} × 4 = {{1}} m.<br/>
                • Chu vi của hình vuông với a = 7 dm là P = {{2}} × 4 = {{3}} dm.
              </div>
            `,
            inputs: [
              { width: '70px', rule: { type: 'number', answer: '6' } },
              { width: '80px', rule: { type: 'number', answer: '24' } },
              { width: '70px', rule: { type: 'number', answer: '7' } },
              { width: '80px', rule: { type: 'number', answer: '28' } }
            ],
            explanation:
              '• Với a = 6 m: P = <strong>6</strong> × 4 = <strong>24</strong> (m).<br/>' +
              '• Với a = 7 dm: P = <strong>7</strong> × 4 = <strong>28</strong> (dm).'
          },
          {
            id: 'b4_t1_c3a',
            page: 14,
            kind: 'match',
            title: 'Câu 3a. Nối giá trị của biểu thức 35 + 5 × a (cột bên trái) với kết quả thích hợp (cột bên phải).',
            layoutHtml: `
              <div class="sub-item">• Giá trị của biểu thức với a = 1: {{0}}</div>
              <div class="sub-item">• Giá trị của biểu thức với a = 3: {{1}}</div>
              <div class="sub-item">• Giá trị của biểu thức với a = 8: {{2}}</div>
              <div class="sub-item">• Giá trị của biểu thức với a = 4: {{3}}</div>
            `,
            inputs: [
              { control: 'select', choices: ['', '55', '50', '40', '75'], rule: { type: 'number', answer: '40' } },
              { control: 'select', choices: ['', '55', '50', '40', '75'], rule: { type: 'number', answer: '50' } },
              { control: 'select', choices: ['', '55', '50', '40', '75'], rule: { type: 'number', answer: '75' } },
              { control: 'select', choices: ['', '55', '50', '40', '75'], rule: { type: 'number', answer: '55' } }
            ],
            explanation:
              '• a = 1 → 35 + 5 × 1 = <strong>40</strong><br/>' +
              '• a = 3 → 35 + 5 × 3 = <strong>50</strong><br/>' +
              '• a = 8 → 35 + 5 × 8 = <strong>75</strong><br/>' +
              '• a = 4 → 35 + 5 × 4 = <strong>55</strong>'
          },
          {
            id: 'b4_t1_c3b',
            page: 14,
            kind: 'mcq',
            title: 'Câu 3b. Khoanh vào chữ đặt trước câu trả lời đúng.',
            prompt: 'Với giá trị nào của a nêu ở trên thì biểu thức 35 + 5 × a có giá trị lớn nhất?',
            options: [
              { value: 'A', label: 'A. a = 1' },
              { value: 'B', label: 'B. a = 3' },
              { value: 'C', label: 'C. a = 8' },
              { value: 'D', label: 'D. a = 4' }
            ],
            inputs: [{ rule: { type: 'text', answer: 'C' } }],
            explanation: 'Khi a = 8 biểu thức có giá trị 75 là lớn nhất (Đáp án <strong>C</strong>).'
          }
        ]
      },
      {
        title: 'Tiết 2',
        page: '15',
        questions: [
          {
            id: 'b4_t2_c1',
            page: 15,
            kind: 'table',
            title: 'Câu 1. Số ?',
            prompt:
              'Chu vi P của hình chữ nhật có chiều dài a, chiều rộng b (cùng đơn vị đo) được tính theo công thức: <strong>P = (a + b) × 2</strong>.<br/>Hãy tính chu vi mảnh đất hình chữ nhật theo kích thước như bảng sau:',
            layoutHtml: `
              <table class="book-table">
                <thead>
                  <tr>
                    <th>Chiều dài (m)</th>
                    <th>Chiều rộng (m)</th>
                    <th>Chu vi mảnh đất (m)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>16</td><td>9</td><td>{{0}}</td></tr>
                  <tr><td>42</td><td>29</td><td>{{1}}</td></tr>
                  <tr><td>75</td><td>50</td><td>{{2}}</td></tr>
                </tbody>
              </table>
            `,
            inputs: [
              { width: '95px', rule: { type: 'number', answer: '50' } },
              { width: '95px', rule: { type: 'number', answer: '142' } },
              { width: '95px', rule: { type: 'number', answer: '250' } }
            ],
            explanation:
              '• (16 + 9) × 2 = 25 × 2 = <strong>50</strong> (m).<br/>' +
              '• (42 + 29) × 2 = 71 × 2 = <strong>142</strong> (m).<br/>' +
              '• (75 + 50) × 2 = 125 × 2 = <strong>250</strong> (m).'
          },
          {
            id: 'b4_t2_c2',
            page: 15,
            kind: 'fill',
            title: 'Câu 2. Tính giá trị của biểu thức.',
            layoutHtml: `
              <div class="sub-item">
                a) Tính giá trị của biểu thức a + b : 2 với a = 34, b = 16.<br/>
                Nếu a = 34 và b = 16 thì a + b : 2 = 34 + 16 : 2 = 34 + {{0}} = {{1}}
              </div>
              <div class="sub-item">
                b) Tính giá trị của biểu thức (a + b) × 2 với a = 28, b = 42.<br/>
                Nếu a = 28 và b = 42 thì (a + b) × 2 = (28 + 42) × 2 = {{2}} × 2 = {{3}}
              </div>
            `,
            inputs: [
              { width: '75px', rule: { type: 'number', answer: '8' } },
              { width: '85px', rule: { type: 'number', answer: '42' } },
              { width: '75px', rule: { type: 'number', answer: '70' } },
              { width: '85px', rule: { type: 'number', answer: '140' } }
            ],
            explanation:
              'a) 34 + 16 : 2 = 34 + 8 = <strong>42</strong>.<br/>' +
              'b) (28 + 42) × 2 = 70 × 2 = <strong>140</strong>.'
          },
          {
            id: 'b4_t2_c3',
            page: 15,
            kind: 'word_problem',
            title: 'Câu 3. Tính độ dài quãng đường ABCD.',
            prompt:
              'Độ dài quãng đường ABCD được tính theo công thức <strong>S = m + n + p</strong>. Hãy tính độ dài quãng đường ABCD biết độ dài đoạn CD bằng 2 lần độ dài đoạn AB, m = 5 km, n = 8 km.',
            svg: `
              <svg width="420" height="110" viewBox="0 0 420 110">
                <polyline points="40,85 110,25 250,25 380,85" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                <circle cx="40" cy="85" r="4" fill="#1d4ed8"/><text x="25" y="95" font-weight="bold">A</text>
                <circle cx="110" cy="25" r="4" fill="#1d4ed8"/><text x="103" y="18" font-weight="bold">B</text>
                <circle cx="250" cy="25" r="4" fill="#1d4ed8"/><text x="248" y="18" font-weight="bold">C</text>
                <circle cx="380" cy="85" r="4" fill="#1d4ed8"/><text x="386" y="95" font-weight="bold">D</text>
                <text x="58" y="50" font-style="italic" font-weight="bold" fill="#1d4ed8">m</text>
                <text x="175" y="20" font-style="italic" font-weight="bold" fill="#1d4ed8">n</text>
                <text x="320" y="50" font-style="italic" font-weight="bold" fill="#1d4ed8">p</text>
              </svg>
            `,
            inputs: [
              { unit: 'km', rule: { type: 'number', answer: '23' } }
            ],
            explanation:
              'Bước 1: Độ dài đoạn CD (p) là: 5 × 2 = 10 (km).<br/>' +
              'Bước 2: Độ dài quãng đường ABCD là: S = 5 + 8 + 10 = <strong>23</strong> (km).'
          },
          {
            id: 'b4_t2_c4',
            page: 15,
            kind: 'mcq',
            title: 'Câu 4. Khoanh vào chữ đặt trước câu trả lời đúng.',
            prompt: 'Với giá trị nào của m dưới đây thì biểu thức 12 : (3 – m) có giá trị bé nhất?',
            options: [
              { value: 'A', label: 'A. m = 2' },
              { value: 'B', label: 'B. m = 1' },
              { value: 'C', label: 'C. m = 0' }
            ],
            inputs: [{ rule: { type: 'text', answer: 'C' } }],
            explanation:
              '• Với m = 2: 12 : (3 – 2) = 12.<br/>' +
              '• Với m = 1: 12 : (3 – 1) = 6.<br/>' +
              '• Với m = 0: 12 : (3 – 0) = 4 (bé nhất). Chọn <strong>C</strong>.'
          }
        ]
      },
      {
        title: 'Tiết 3',
        page: '16',
        questions: [
          {
            id: 'b4_t3_c1',
            page: 16,
            kind: 'fill',
            title: 'Câu 1. Viết số thích hợp vào chỗ chấm.',
            prompt: 'Chu vi P của hình tam giác có độ dài ba cạnh lần lượt là a, b, c (cùng đơn vị đo) được tính theo công thức: <strong>P = a + b + c</strong>.',
            layoutHtml: `
              <div class="sub-item">a) Với a = 62 cm, b = 75 cm, c = 81 cm thì P = {{0}} cm.</div>
              <div class="sub-item">b) Với a = 50 dm, b = 61 dm, c = 72 dm thì P = {{1}} dm.</div>
            `,
            inputs: [
              { width: '90px', rule: { type: 'number', answer: '218' } },
              { width: '90px', rule: { type: 'number', answer: '183' } }
            ],
            explanation:
              'a) P = 62 + 75 + 81 = <strong>218</strong> (cm).<br/>' +
              'b) P = 50 + 61 + 72 = <strong>183</strong> (dm).'
          },
          {
            id: 'b4_t3_c2',
            page: 16,
            kind: 'fill',
            title: 'Câu 2. Đ, S ?',
            prompt:
              'Cho các biểu thức: &nbsp;<strong>(A)</strong> m – (n – p) &nbsp;|&nbsp; <strong>(B)</strong> m × (n – p) &nbsp;|&nbsp; <strong>(C)</strong> m × n – m × p &nbsp;|&nbsp; <strong>(D)</strong> m – n + p',
            layoutHtml: `
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                <div class="sub-item">a) (A) = (B) {{0}}</div>
                <div class="sub-item">b) (A) = (C) {{1}}</div>
                <div class="sub-item">c) (A) = (D) {{2}}</div>
                <div class="sub-item">d) (B) = (C) {{3}}</div>
              </div>
            `,
            inputs: [
              { control: 'select', choices: ['', 'Đ', 'S'], rule: { type: 'text', answer: 'S' } },
              { control: 'select', choices: ['', 'Đ', 'S'], rule: { type: 'text', answer: 'S' } },
              { control: 'select', choices: ['', 'Đ', 'S'], rule: { type: 'text', answer: 'Đ' } },
              { control: 'select', choices: ['', 'Đ', 'S'], rule: { type: 'text', answer: 'Đ' } }
            ],
            explanation:
              '• m – (n – p) = m – n + p nên <strong>(A) = (D) là Đ</strong>; (A) = (B) và (A) = (C) là <strong>S</strong>.<br/>' +
              '• m × (n – p) = m × n – m × p nên <strong>(B) = (C) là Đ</strong>.'
          },
          {
            id: 'b4_t3_c3',
            page: 16,
            kind: 'match',
            title: 'Câu 3. Nối mỗi biểu thức với quả bưởi ghi giá trị của biểu thức đó.',
            prompt: 'Trên cây bưởi có các số: <strong>25, 30, 20, 27, 14, 28, 18, 45, 8, 10</strong>.',
            layoutHtml: `
              <div class="sub-item">• a + b (với a = 8, b = 6) = {{0}}</div>
              <div class="sub-item">• a × 4 (với a = 7) = {{1}}</div>
              <div class="sub-item">• (m – 3) × 9 (với m = 8) = {{2}}</div>
              <div class="sub-item">• a × 2 + b × 2 (với a = 7, b = 3) = {{3}}</div>
              <div class="sub-item">• a × a (với a = 5) = {{4}}</div>
              <div class="sub-item">• a + b + c (với a = 15, b = 6, c = 7) = {{5}}</div>
            `,
            inputs: [
              { width: '80px', rule: { type: 'number', answer: '14' } },
              { width: '80px', rule: { type: 'number', answer: '28' } },
              { width: '80px', rule: { type: 'number', answer: '45' } },
              { width: '80px', rule: { type: 'number', answer: '20' } },
              { width: '80px', rule: { type: 'number', answer: '25' } },
              { width: '80px', rule: { type: 'number', answer: '28' } }
            ],
            explanation:
              '• 8 + 6 = <strong>14</strong><br/>' +
              '• 7 × 4 = <strong>28</strong><br/>' +
              '• (8 – 3) × 9 = 5 × 9 = <strong>45</strong><br/>' +
              '• 7 × 2 + 3 × 2 = 14 + 6 = <strong>20</strong><br/>' +
              '• 5 × 5 = <strong>25</strong><br/>' +
              '• 15 + 6 + 7 = <strong>28</strong>'
          }
        ]
      }
    ]
  },

  // ==========================================================================
  // BÀI 5: GIẢI BÀI TOÁN CÓ BA BƯỚC TÍNH (TRANG 17 - 19)
  // ==========================================================================
  {
    id: 'bai_5',
    week: 'Tuần 2',
    title: 'Bài 5. Giải bài toán có ba bước tính',
    pages: '17 - 19',
    sections: [
      {
        title: 'Tiết 1',
        page: '17',
        questions: [
          {
            id: 'b5_t1_c1',
            page: 17,
            kind: 'word_problem',
            title: 'Câu 1. Giải bài toán có lời văn.',
            prompt:
              'Mai đến cửa hàng bán hoa mua 9 bông hoa hồng, mỗi bông giá 6 000 đồng và mua 2 bó hoa cúc, mỗi bó giá 30 000 đồng. Hỏi Mai phải trả cô bán hàng tất cả bao nhiêu tiền?',
            inputs: [
              { unit: 'đồng', rule: { type: 'number', answer: '114000' } }
            ],
            explanation:
              'Bước 1: Giá tiền 9 bông hoa hồng là: 6 000 × 9 = 54 000 (đồng).<br/>' +
              'Bước 2: Giá tiền 2 bó hoa cúc là: 30 000 × 2 = 60 000 (đồng).<br/>' +
              'Bước 3: Mai phải trả tất cả số tiền là: 54 000 + 60 000 = <strong>114 000</strong> (đồng).'
          },
          {
            id: 'b5_t1_c2',
            page: 17,
            kind: 'word_problem',
            title: 'Câu 2. Giải bài toán có lời văn.',
            prompt:
              'Chia 48 cái bánh nướng vào các hộp, mỗi hộp 4 cái và chia 28 cái bánh dẻo vào các hộp, mỗi hộp 2 cái. Hỏi số hộp bánh nướng hay số hộp bánh dẻo có nhiều hơn và nhiều hơn mấy hộp?',
            inputs: [
              { prefix: 'Loại nhiều hơn:', placeholder: 'bánh dẻo / bánh nướng', rule: { type: 'text', answer: ['bánh dẻo', 'số hộp bánh dẻo', 'hộp bánh dẻo'] } },
              { prefix: 'Nhiều hơn:', unit: 'hộp', rule: { type: 'number', answer: '2' } }
            ],
            explanation:
              'Bước 1: Số hộp bánh nướng là: 48 : 4 = 12 (hộp).<br/>' +
              'Bước 2: Số hộp bánh dẻo là: 28 : 2 = 14 (hộp).<br/>' +
              'Bước 3: Vì 14 &gt; 12 nên số hộp <strong>bánh dẻo</strong> nhiều hơn và nhiều hơn: 14 – 12 = <strong>2</strong> (hộp).'
          },
          {
            id: 'b5_t1_c3',
            page: 17,
            kind: 'word_problem',
            title: 'Câu 3. Giải bài toán có lời văn.',
            prompt:
              'Tính chu vi hình tam giác ABC, biết AB = 15 cm, cạnh AC dài gấp 2 lần cạnh AB, cạnh AB ngắn hơn cạnh BC là 10 cm.',
            inputs: [
              { unit: 'cm', rule: { type: 'number', answer: '70' } }
            ],
            explanation:
              'Bước 1: Độ dài cạnh AC là: 15 × 2 = 30 (cm).<br/>' +
              'Bước 2: Độ dài cạnh BC là: 15 + 10 = 25 (cm).<br/>' +
              'Bước 3: Chu vi hình tam giác ABC là: 15 + 30 + 25 = <strong>70</strong> (cm).'
          }
        ]
      },
      {
        title: 'Tiết 2',
        page: '18 - 19',
        questions: [
          {
            id: 'b5_t2_c1',
            page: 18,
            kind: 'word_problem',
            title: 'Câu 1. Giải bài toán có lời văn.',
            prompt:
              'Đàn vịt thứ nhất có 1 500 con. Đàn vịt thứ hai có nhiều hơn đàn vịt thứ nhất 400 con. Đàn vịt thứ ba có ít hơn đàn vịt thứ hai 300 con. Hỏi cả ba đàn vịt có bao nhiêu con?',
            inputs: [
              { unit: 'con', rule: { type: 'number', answer: '5000' } }
            ],
            explanation:
              'Bước 1: Đàn vịt thứ hai có: 1 500 + 400 = 1 900 (con).<br/>' +
              'Bước 2: Đàn vịt thứ ba có: 1 900 – 300 = 1 600 (con).<br/>' +
              'Bước 3: Cả ba đàn vịt có: 1 500 + 1 900 + 1 600 = <strong>5 000</strong> (con).'
          },
          {
            id: 'b5_t2_c2',
            page: 18,
            kind: 'word_problem',
            title: 'Câu 2. Giải bài toán có lời văn.',
            prompt:
              'Một cửa hàng có 350 m vải hoa. Lần thứ nhất bán được 75 m vải hoa, lần thứ hai bán được gấp đôi số mét vải hoa ở lần thứ nhất, lần thứ ba bán nốt số vải hoa còn lại thì vừa hết. Hỏi lần thứ ba cửa hàng bán được bao nhiêu mét vải hoa?',
            inputs: [
              { unit: 'm', rule: { type: 'number', answer: '125' } }
            ],
            explanation:
              'Bước 1: Lần thứ hai bán được: 75 × 2 = 150 (m).<br/>' +
              'Bước 2: Cả hai lần đầu bán được: 75 + 150 = 225 (m).<br/>' +
              'Bước 3: Lần thứ ba bán được: 350 – 225 = <strong>125</strong> (m).'
          },
          {
            id: 'b5_t2_c3',
            page: 18,
            kind: 'word_problem',
            title: 'Câu 3. Đặt đề toán theo tóm tắt sau rồi giải.',
            svg: `
              <svg width="460" height="145" viewBox="0 0 460 145">
                <text x="15" y="38" font-size="14" font-weight="bold">Ngỗng:</text>
                <line x1="90" y1="33" x2="180" y2="33" stroke="#0f172a" stroke-width="3"/>
                <path d="M90,30 Q135,10 180,30" fill="none" stroke="#64748b" stroke-dasharray="4,3"/>
                <text x="115" y="16" font-size="13" font-weight="bold">18 con</text>

                <text x="15" y="78" font-size="14" font-weight="bold">Vịt:</text>
                <line x1="90" y1="73" x2="270" y2="73" stroke="#0f172a" stroke-width="3"/>
                <line x1="180" y1="33" x2="180" y2="73" stroke="#64748b" stroke-dasharray="4,3"/>

                <text x="15" y="118" font-size="14" font-weight="bold">Gà:</text>
                <line x1="90" y1="113" x2="350" y2="113" stroke="#0f172a" stroke-width="3"/>
                <line x1="270" y1="73" x2="270" y2="113" stroke="#64748b" stroke-dasharray="4,3"/>
                <path d="M270,110 Q310,90 350,110" fill="none" stroke="#64748b" stroke-dasharray="4,3"/>
                <text x="290" y="96" font-size="13" font-weight="bold">15 con</text>

                <path d="M365,28 Q380,28 380,45 L380,65 Q380,73 390,73 Q380,73 380,81 L380,101 Q380,118 365,118" fill="none" stroke="#0f172a" stroke-width="2"/>
                <text x="398" y="78" font-size="14" font-weight="bold">? con</text>
              </svg>
            `,
            prompt:
              '<em>Đề toán mẫu theo tóm tắt:</em> Một trang trại nuôi 18 con ngỗng, số vịt gấp đôi số ngỗng, số gà nhiều hơn số vịt 15 con. Hỏi trang trại đó nuôi tất cả bao nhiêu con ngỗng, vịt và gà?<br/>Em hãy viết đề toán & lời giải vào khung dưới đây và điền đáp số cuối cùng:',
            inputs: [
              { unit: 'con', rule: { type: 'number', answer: '105' } }
            ],
            explanation:
              '• Số con vịt là: 18 × 2 = 36 (con).<br/>' +
              '• Số con gà là: 36 + 15 = 51 (con).<br/>' +
              '• Cả ba loại có tất cả: 18 + 36 + 51 = <strong>105</strong> (con).'
          },
          {
            id: 'b5_t2_c4',
            page: 19,
            kind: 'word_problem',
            title: 'Câu 4. Tóm tắt bài toán rồi giải.',
            prompt:
              'Một cửa hàng, ngày thứ Sáu bán được 12 máy tính, ngày thứ Bảy bán được nhiều hơn ngày thứ Sáu 5 máy tính, ngày Chủ nhật bán được nhiều hơn ngày thứ Bảy 10 máy tính. Hỏi ngày Chủ nhật cửa hàng đó bán được bao nhiêu máy tính?',
            inputs: [
              { unit: 'máy tính', rule: { type: 'number', answer: '27' } }
            ],
            explanation:
              '• Số máy tính bán được ngày thứ Bảy là: 12 + 5 = 17 (máy tính).<br/>' +
              '• Số máy tính bán được ngày Chủ nhật là: 17 + 10 = <strong>27</strong> (máy tính).'
          }
        ]
      }
    ]
  },

  // ==========================================================================
  // TUẦN 3: BÀI 6 & BÀI 7 (TRANG 20 - 26)
  // ==========================================================================
  {
    id: 'bai_6',
    week: 'Tuần 3',
    title: 'Bài 6. Luyện tập chung',
    pages: '20 - 23',
    sections: [
      {
        title: 'Tiết 1',
        page: '20 - 21',
        questions: [
          {
            id: 'b6_t1_c1',
            page: 20,
            kind: 'fill',
            title: 'Câu 1. Viết tiếp vào chỗ chấm cho thích hợp.',
            prompt: 'Cho các số: <strong>63 968 ; 57 379 ; 56 949 ; 65 607</strong>',
            layoutHtml: `
              <div class="sub-item">
                a) Số chẵn là: {{0}}<br/>
                Các số lẻ là: {{1}}
              </div>
              <div class="sub-item">b) Viết theo thứ tự từ lớn đến bé là: {{2}}</div>
              <div class="sub-item">c) Làm tròn số bé nhất đến hàng trăm ta được số {{3}}</div>
              <div class="sub-item">d) Làm tròn số lớn nhất đến hàng nghìn ta được số {{4}}</div>
            `,
            inputs: [
              { width: '110px', rule: { type: 'number', answer: '63968' } },
              { width: '260px', rule: { type: 'set', answer: ['57379', '56949', '65607'] } },
              { width: '320px', rule: { type: 'ordered_list', answer: ['65607', '63968', '57379', '56949'] } },
              { width: '110px', rule: { type: 'number', answer: '56900' } },
              { width: '110px', rule: { type: 'number', answer: '66000' } }
            ],
            explanation:
              'a) Số chẵn: <strong>63 968</strong>; Các số lẻ: <strong>57 379; 56 949; 65 607</strong>.<br/>' +
              'b) Từ lớn đến bé: <strong>65 607; 63 968; 57 379; 56 949</strong>.<br/>' +
              'c) Số bé nhất là 56 949 làm tròn đến hàng trăm được <strong>56 900</strong>.<br/>' +
              'd) Số lớn nhất là 65 607 làm tròn đến hàng nghìn được <strong>66 000</strong>.'
          },
          {
            id: 'b6_t1_c2',
            page: 20,
            kind: 'fill',
            title: 'Câu 2. Đặt tính rồi tính.',
            layoutHtml: `
              <div class="vertical-calc-grid">
                <div class="v-calc-card"><div class="v-calc-expr">53 746 – 6 352</div>Kết quả: {{0}}</div>
                <div class="v-calc-card"><div class="v-calc-expr">48 207 + 39 568</div>Kết quả: {{1}}</div>
                <div class="v-calc-card"><div class="v-calc-expr">9 014 × 6</div>Kết quả: {{2}}</div>
                <div class="v-calc-card"><div class="v-calc-expr">67 219 : 8</div>Thương: {{3}}, dư {{4}}</div>
              </div>
            `,
            inputs: [
              { width: '110px', rule: { type: 'number', answer: '47394' } },
              { width: '110px', rule: { type: 'number', answer: '87775' } },
              { width: '110px', rule: { type: 'number', answer: '54084' } },
              { width: '85px', rule: { type: 'number', answer: '8402' } },
              { width: '50px', rule: { type: 'number', answer: '3' } }
            ],
            explanation:
              '• 53 746 – 6 352 = <strong>47 394</strong><br/>' +
              '• 48 207 + 39 568 = <strong>87 775</strong><br/>' +
              '• 9 014 × 6 = <strong>54 084</strong><br/>' +
              '• 67 219 : 8 = <strong>8 402</strong> (dư <strong>3</strong>)'
          },
          {
            id: 'b6_t1_c3a',
            page: 21,
            kind: 'mcq',
            title: 'Câu 3a. Khoanh vào chữ đặt trước câu trả lời đúng.',
            prompt: 'Biểu thức nào dưới đây có giá trị lớn nhất?',
            options: [
              { value: 'A', label: 'A. 30 000 + 20 000 × 2' },
              { value: 'B', label: 'B. 8 000 × 6 + 40 000' },
              { value: 'C', label: 'C. 60 000 + 3 000 × 7' }
            ],
            inputs: [{ rule: { type: 'text', answer: 'B' } }],
            explanation: 'A = 70 000; <strong>B = 88 000</strong>; C = 81 000 → Lớn nhất là <strong>B</strong>.'
          },
          {
            id: 'b6_t1_c3b',
            page: 21,
            kind: 'mcq',
            title: 'Câu 3b. Khoanh vào chữ đặt trước câu trả lời đúng.',
            prompt: 'Biểu thức nào dưới đây có giá trị bé nhất?',
            options: [
              { value: 'A', label: 'A. 90 000 – 6 000 × 5' },
              { value: 'B', label: 'B. 2 000 + 90 000 : 3' },
              { value: 'C', label: 'C. 56 000 : 8 + 20 000' }
            ],
            inputs: [{ rule: { type: 'text', answer: 'C' } }],
            explanation: 'A = 60 000; B = 32 000; <strong>C = 27 000</strong> → Bé nhất là <strong>C</strong>.'
          },
          {
            id: 'b6_t1_c4',
            page: 21,
            kind: 'word_problem',
            title: 'Câu 4. Giải bài toán có lời văn.',
            prompt:
              'Một trận đấu bóng đá có 25 827 khán giả vào sân xem trực tiếp, trong đó có 19 473 khán giả nam. Hỏi số khán giả nữ ít hơn số khán giả nam bao nhiêu người?',
            inputs: [
              { unit: 'người', rule: { type: 'number', answer: '13119' } }
            ],
            explanation:
              'Bước 1: Số khán giả nữ là: 25 827 – 19 473 = 6 354 (người).<br/>' +
              'Bước 2: Số khán giả nữ ít hơn số khán giả nam là: 19 473 – 6 354 = <strong>13 119</strong> (người).'
          },
          {
            id: 'b6_t1_c5',
            page: 21,
            kind: 'fill',
            title: 'Câu 5. Tính giá trị của biểu thức.',
            layoutHtml: `
              <div class="sub-item">a) 32 750 – 27 750 : 5 = 32 750 – {{0}} = {{1}}</div>
              <div class="sub-item">b) 3 653 + 5 103 × 9 = 3 653 + {{2}} = {{3}}</div>
            `,
            inputs: [
              { width: '105px', rule: { type: 'number', answer: '5550' } },
              { width: '105px', rule: { type: 'number', answer: '27200' } },
              { width: '105px', rule: { type: 'number', answer: '45927' } },
              { width: '105px', rule: { type: 'number', answer: '49580' } }
            ],
            explanation:
              'a) 32 750 – 27 750 : 5 = 32 750 – <strong>5 550</strong> = <strong>27 200</strong>.<br/>' +
              'b) 3 653 + 5 103 × 9 = 3 653 + <strong>45 927</strong> = <strong>49 580</strong>.'
          }
        ]
      },
      {
        title: 'Tiết 2',
        page: '22 - 23',
        questions: [
          {
            id: 'b6_t2_c1',
            page: 22,
            kind: 'fill',
            title: 'Câu 1. Đặt tính rồi tính và thử lại (theo mẫu).',
            prompt:
              '<em>Mẫu:</em> 10 214 × 5 = 51 070 (Thử lại: 51 070 : 5 = 10 214) &nbsp;|&nbsp; 56 962 : 8 = 7 120 dư 2 (Thử lại: 7 120 × 8 + 2 = 56 962)',
            layoutHtml: `
              <div class="sub-item">
                a) 13 107 × 9 = {{0}}<br/>
                Thử lại: {{1}} : 9 = 13 107
              </div>
              <div class="sub-item">
                b) 61 237 : 7 = {{2}} (dư {{3}})<br/>
                Thử lại: {{4}} × 7 + {{5}} = 61 237
              </div>
            `,
            inputs: [
              { width: '115px', rule: { type: 'number', answer: '117963' } },
              { width: '115px', rule: { type: 'number', answer: '117963' } },
              { width: '95px', rule: { type: 'number', answer: '8748' } },
              { width: '50px', rule: { type: 'number', answer: '1' } },
              { width: '95px', rule: { type: 'number', answer: '8748' } },
              { width: '50px', rule: { type: 'number', answer: '1' } }
            ],
            explanation:
              'a) 13 107 × 9 = <strong>117 963</strong>. Thử lại: <strong>117 963</strong> : 9 = 13 107.<br/>' +
              'b) 61 237 : 7 = <strong>8 748</strong> (dư <strong>1</strong>). Thử lại: <strong>8 748</strong> × 7 + <strong>1</strong> = 61 237.'
          },
          {
            id: 'b6_t2_c2',
            page: 22,
            kind: 'fill',
            title: 'Câu 2. Tính giá trị của biểu thức.',
            layoutHtml: `
              <div class="sub-item">
                a) a + b – 457 với a = 643 và b = 96:<br/>
                a + b – 457 = 643 + 96 – 457 = {{0}} – 457 = {{1}}
              </div>
              <div class="sub-item">
                b) 1 304 × m : n với m = 7 và n = 8:<br/>
                1 304 × m : n = 1 304 × 7 : 8 = {{2}} : 8 = {{3}}
              </div>
            `,
            inputs: [
              { width: '85px', rule: { type: 'number', answer: '739' } },
              { width: '85px', rule: { type: 'number', answer: '282' } },
              { width: '95px', rule: { type: 'number', answer: '9128' } },
              { width: '95px', rule: { type: 'number', answer: '1141' } }
            ],
            explanation:
              'a) 643 + 96 – 457 = <strong>739</strong> – 457 = <strong>282</strong>.<br/>' +
              'b) 1 304 × 7 : 8 = <strong>9 128</strong> : 8 = <strong>1 141</strong>.'
          },
          {
            id: 'b6_t2_c3',
            page: 23,
            kind: 'word_problem',
            title: 'Câu 3. Giải bài toán có lời văn.',
            prompt:
              'Việt mua 8 quyển vở và 1 quyển truyện thiếu nhi. Mỗi quyển vở giá 6 500 đồng, một quyển truyện thiếu nhi giá 18 000 đồng. Việt đưa cho cô bán hàng tờ tiền 100 000 đồng. Hỏi cô bán hàng phải trả lại Việt bao nhiêu tiền?',
            inputs: [
              { unit: 'đồng', rule: { type: 'number', answer: '30000' } }
            ],
            explanation:
              'Bước 1: Giá tiền 8 quyển vở là: 6 500 × 8 = 52 000 (đồng).<br/>' +
              'Bước 2: Tổng số tiền Việt mua hết là: 52 000 + 18 000 = 70 000 (đồng).<br/>' +
              'Bước 3: Cô bán hàng phải trả lại Việt: 100 000 – 70 000 = <strong>30 000</strong> (đồng).'
          },
          {
            id: 'b6_t2_c4',
            page: 23,
            kind: 'fill',
            title: 'Câu 4. Tính giá trị của biểu thức.',
            layoutHtml: `
              <div class="sub-item">a) (13 528 – 7 425) × 5 = {{0}} × 5 = {{1}}</div>
              <div class="sub-item">b) 18 463 + 7 520 + 4 380 = {{2}} + 4 380 = {{3}}</div>
            `,
            inputs: [
              { width: '105px', rule: { type: 'number', answer: '6103' } },
              { width: '105px', rule: { type: 'number', answer: '30515' } },
              { width: '105px', rule: { type: 'number', answer: '25983' } },
              { width: '105px', rule: { type: 'number', answer: '30363' } }
            ],
            explanation:
              'a) (13 528 – 7 425) × 5 = <strong>6 103</strong> × 5 = <strong>30 515</strong>.<br/>' +
              'b) 18 463 + 7 520 + 4 380 = <strong>25 983</strong> + 4 380 = <strong>30 363</strong>.'
          },
          {
            id: 'b6_t2_c5',
            page: 23,
            kind: 'word_problem',
            title: 'Câu 5. Tìm tuổi của chị Lan năm nay.',
            prompt:
              'Nam hỏi chị Lan: Chị Lan ơi, năm nay chị bao nhiêu tuổi?<br/>Chị Lan trả lời: Năm nay, tuổi của chị là số lẻ bé nhất có hai chữ số khác nhau.<br/>Em hãy cùng Nam tìm tuổi của chị Lan năm nay.',
            inputs: [
              { unit: 'tuổi', rule: { type: 'number', answer: '13' } }
            ],
            explanation:
              'Số lẻ bé nhất có hai chữ số là 11, nhưng hai chữ số của 11 giống nhau. Số lẻ bé nhất tiếp theo có hai chữ số khác nhau là <strong>13</strong>. Vậy năm nay chị Lan <strong>13</strong> tuổi.'
          }
        ]
      }
    ]
  },

  // ==========================================================================
  // BÀI 7: ĐO GÓC, ĐƠN VỊ ĐO GÓC (TRANG 24 - 26)
  // ==========================================================================
  {
    id: 'bai_7',
    week: 'Tuần 3',
    title: 'Bài 7. Đo góc, đơn vị đo góc',
    pages: '24 - 26',
    sections: [
      {
        title: 'Tiết 1',
        page: '24 - 25',
        questions: [
          {
            id: 'b7_t1_c1',
            page: '24 - 25',
            kind: 'fill',
            title: 'Câu 1. Quan sát thước đo góc rồi viết số đo của mỗi góc vào chỗ chấm.',
            svg: `
              <svg width="680" height="240" viewBox="0 0 680 240">
                <g transform="translate(15,10)">
                  <path d="M10,95 A85,85 0 0,1 180,95 Z" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
                  <line x1="95" y1="95" x2="178" y2="95" stroke="#0284c7" stroke-width="2.5"/>
                  <line x1="95" y1="95" x2="124" y2="15" stroke="#0284c7" stroke-width="2.5"/>
                  <circle cx="95" cy="95" r="3" fill="#0f172a"/>
                  <text x="90" y="110" font-size="12" font-weight="bold">O</text>
                  <text x="172" y="110" font-size="12" font-weight="bold">A</text>
                  <text x="122" y="12" font-size="12" font-weight="bold">B</text>
                  <circle cx="130" cy="25" r="14" fill="#38bdf8"/><text x="122" y="29" font-size="11" font-weight="bold" fill="#fff">70</text>
                </g>
                <g transform="translate(235,10)">
                  <path d="M10,95 A85,85 0 0,1 180,95 Z" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
                  <line x1="95" y1="95" x2="178" y2="95" stroke="#0284c7" stroke-width="2.5"/>
                  <line x1="95" y1="95" x2="95" y2="10" stroke="#0284c7" stroke-width="2.5"/>
                  <circle cx="95" cy="95" r="3" fill="#0f172a"/>
                  <text x="90" y="110" font-size="12" font-weight="bold">O</text>
                  <text x="172" y="110" font-size="12" font-weight="bold">C</text>
                  <text x="90" y="8" font-size="12" font-weight="bold">D</text>
                  <circle cx="95" cy="28" r="14" fill="#38bdf8"/><text x="87" y="32" font-size="11" font-weight="bold" fill="#fff">90</text>
                </g>
                <g transform="translate(455,10)">
                  <path d="M10,95 A85,85 0 0,1 180,95 Z" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
                  <line x1="95" y1="95" x2="178" y2="95" stroke="#0284c7" stroke-width="2.5"/>
                  <line x1="95" y1="95" x2="52" y2="21" stroke="#0284c7" stroke-width="2.5"/>
                  <circle cx="95" cy="95" r="3" fill="#0f172a"/>
                  <text x="90" y="110" font-size="12" font-weight="bold">O</text>
                  <text x="172" y="110" font-size="12" font-weight="bold">E</text>
                  <text x="40" y="18" font-size="12" font-weight="bold">G</text>
                  <circle cx="52" cy="36" r="15" fill="#38bdf8"/><text x="41" y="40" font-size="11" font-weight="bold" fill="#fff">120</text>
                </g>
                <g transform="translate(235,125)">
                  <path d="M10,95 A85,85 0 0,1 180,95 Z" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
                  <line x1="5" y1="95" x2="185" y2="95" stroke="#0284c7" stroke-width="2.5"/>
                  <circle cx="95" cy="95" r="3" fill="#0f172a"/>
                  <text x="90" y="110" font-size="12" font-weight="bold">O</text>
                  <text x="2" y="110" font-size="12" font-weight="bold">M</text>
                  <text x="180" y="110" font-size="12" font-weight="bold">N</text>
                  <circle cx="24" cy="76" r="15" fill="#38bdf8"/><text x="13" y="80" font-size="11" font-weight="bold" fill="#fff">180</text>
                </g>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">• Góc đỉnh O; cạnh OA, OB bằng {{0}}°</div>
              <div class="sub-item">• Góc đỉnh O; cạnh OC, OD bằng {{1}}°</div>
              <div class="sub-item">• Góc đỉnh O; cạnh OE, OG bằng {{2}}°</div>
              <div class="sub-item">• Góc đỉnh O; cạnh OM, ON bằng {{3}}°</div>
            `,
            inputs: [
              { width: '75px', rule: { type: 'number', answer: '70' } },
              { width: '75px', rule: { type: 'number', answer: '90' } },
              { width: '75px', rule: { type: 'number', answer: '120' } },
              { width: '75px', rule: { type: 'number', answer: '180' } }
            ],
            explanation:
              'Quan sát số ghi trên thước đo góc:<br/>' +
              '• Góc đỉnh O; cạnh OA, OB bằng <strong>70°</strong>.<br/>' +
              '• Góc đỉnh O; cạnh OC, OD bằng <strong>90°</strong>.<br/>' +
              '• Góc đỉnh O; cạnh OE, OG bằng <strong>120°</strong>.<br/>' +
              '• Góc đỉnh O; cạnh OM, ON bằng <strong>180°</strong>.'
          },
          {
            id: 'b7_t1_c2',
            page: 25,
            kind: 'fill',
            title: 'Câu 2. a) Quan sát tranh rồi viết số đo các góc sau. b) Viết tiếp vào chỗ chấm cho thích hợp.',
            svg: `
              <svg width="560" height="175" viewBox="0 0 560 175">
                <g transform="translate(20,15)">
                  <rect x="0" y="0" width="220" height="145" rx="8" fill="#e0f2fe" stroke="#7dd3fc"/>
                  <polygon points="35,125 165,125 165,30" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="18" y="135" font-weight="bold">N</text>
                  <text x="172" y="135" font-weight="bold">H</text>
                  <text x="172" y="30" font-weight="bold">M</text>
                  <text x="58" y="118" font-size="12" font-weight="bold" fill="#1d4ed8">45°</text>
                  <text x="140" y="118" font-size="12" font-weight="bold" fill="#1d4ed8">90°</text>
                </g>
                <g transform="translate(275,15)">
                  <rect x="0" y="0" width="250" height="145" rx="8" fill="#e0f2fe" stroke="#7dd3fc"/>
                  <polygon points="65,25 185,20 195,115 55,135" fill="none" stroke="#0f172a" stroke-width="2.2"/>
                  <line x1="65" y1="25" x2="195" y2="115" stroke="#0f172a" stroke-width="2"/>
                  <line x1="185" y1="20" x2="55" y2="135" stroke="#0f172a" stroke-width="2"/>
                  <text x="48" y="25" font-weight="bold">A</text>
                  <text x="192" y="22" font-weight="bold">B</text>
                  <text x="38" y="138" font-weight="bold">C</text>
                  <text x="202" y="120" font-weight="bold">D</text>
                  <text x="64" y="112" font-size="12" font-weight="bold" fill="#1d4ed8">36°</text>
                  <text x="165" y="96" font-size="12" font-weight="bold" fill="#1d4ed8">52°</text>
                </g>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">
                <strong>a)</strong><br/>
                – Góc đỉnh N; cạnh NM, NH bằng {{0}}°<br/>
                – Góc đỉnh H; cạnh HM, HN bằng {{1}}°<br/>
                – Góc đỉnh C; cạnh CA, CB bằng {{2}}°<br/>
                – Góc đỉnh D; cạnh DA, DB bằng {{3}}°
              </div>
              <div class="sub-item">
                <strong>b)</strong> Trong các góc ở câu a, góc có số đo bé nhất là góc đỉnh {{4}}
              </div>
            `,
            inputs: [
              { width: '75px', rule: { type: 'number', answer: '45' } },
              { width: '75px', rule: { type: 'number', answer: '90' } },
              { width: '75px', rule: { type: 'number', answer: '36' } },
              { width: '75px', rule: { type: 'number', answer: '52' } },
              { digitBox: true, rule: { type: 'text', answer: 'C' } }
            ],
            explanation:
              'a) Góc đỉnh N = <strong>45°</strong>; Góc đỉnh H = <strong>90°</strong>; Góc đỉnh C = <strong>36°</strong>; Góc đỉnh D = <strong>52°</strong>.<br/>' +
              'b) Vì 36° &lt; 45° &lt; 52° &lt; 90° nên góc có số đo bé nhất là góc đỉnh <strong>C</strong>.'
          }
        ]
      },
      {
        title: 'Tiết 2',
        page: '25 - 26',
        questions: [
          {
            id: 'b7_t2_c1',
            page: 25,
            kind: 'table',
            title: 'Câu 1. Viết số đo góc vào ô trống.',
            svg: `
              <svg width="320" height="150" viewBox="0 0 320 150">
                <polygon points="85,25 225,25 275,125 35,125" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                <text x="72" y="20" font-weight="bold">A</text>
                <text x="230" y="20" font-weight="bold">B</text>
                <text x="282" y="130" font-weight="bold">C</text>
                <text x="20" y="130" font-weight="bold">D</text>
                <text x="82" y="45" font-size="13" font-weight="bold" fill="#1d4ed8">120°</text>
                <text x="195" y="45" font-size="13" font-weight="bold" fill="#1d4ed8">120°</text>
                <text x="55" y="118" font-size="13" font-weight="bold" fill="#1d4ed8">60°</text>
                <text x="235" y="118" font-size="13" font-weight="bold" fill="#1d4ed8">60°</text>
              </svg>
            `,
            layoutHtml: `
              <table class="book-table">
                <thead>
                  <tr><th>Góc</th><th>Số đo góc</th></tr>
                </thead>
                <tbody>
                  <tr><td>Góc đỉnh A; cạnh AB, AD</td><td>{{0}}°</td></tr>
                  <tr><td>Góc đỉnh B; cạnh BA, BC</td><td>{{1}}°</td></tr>
                  <tr><td>Góc đỉnh C; cạnh CB, CD</td><td>{{2}}°</td></tr>
                  <tr><td>Góc đỉnh D; cạnh DA, DC</td><td>{{3}}°</td></tr>
                </tbody>
              </table>
            `,
            inputs: [
              { width: '80px', rule: { type: 'number', answer: '120' } },
              { width: '80px', rule: { type: 'number', answer: '120' } },
              { width: '80px', rule: { type: 'number', answer: '60' } },
              { width: '80px', rule: { type: 'number', answer: '60' } }
            ],
            explanation:
              'Đọc số đo trên hình thang cân ABCD:<br/>' +
              '• Góc đỉnh A; cạnh AB, AD = <strong>120°</strong><br/>' +
              '• Góc đỉnh B; cạnh BA, BC = <strong>120°</strong><br/>' +
              '• Góc đỉnh C; cạnh CB, CD = <strong>60°</strong><br/>' +
              '• Góc đỉnh D; cạnh DA, DC = <strong>60°</strong>'
          },
          {
            id: 'b7_t2_c2',
            page: 26,
            kind: 'fill',
            title: 'Câu 2. Dùng thước đo góc để đo các góc rồi viết vào chỗ chấm.',
            svg: `
              <svg width="380" height="145" viewBox="0 0 380 145">
                <polygon points="105,20 35,125 345,125" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                <text x="100" y="15" font-weight="bold">A</text>
                <text x="20" y="130" font-weight="bold">B</text>
                <text x="352" y="130" font-weight="bold">C</text>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">• Góc đỉnh A; cạnh AB, AC bằng {{0}}°</div>
              <div class="sub-item">• Góc đỉnh B; cạnh BA, BC bằng {{1}}°</div>
              <div class="sub-item">• Góc đỉnh C; cạnh CA, CB bằng {{2}}°</div>
            `,
            inputs: [
              { width: '80px', rule: { type: 'number', answer: '90' } },
              { width: '80px', rule: { type: 'number', answer: '60' } },
              { width: '80px', rule: { type: 'number', answer: '30' } }
            ],
            explanation:
              'Đo bằng thước đo góc (ê-ke):<br/>' +
              '• Góc đỉnh A; cạnh AB, AC bằng <strong>90°</strong>.<br/>' +
              '• Góc đỉnh B; cạnh BA, BC bằng <strong>60°</strong>.<br/>' +
              '• Góc đỉnh C; cạnh CA, CB bằng <strong>30°</strong>.'
          },
          {
            id: 'b7_t2_c3',
            page: 26,
            kind: 'fill',
            title: 'Câu 3. Dùng thước đo góc để đo góc được tạo bởi hai kim đồng hồ.',
            svg: `
              <svg width="640" height="155" viewBox="0 0 640 155">
                <circle cx="80" cy="70" r="52" fill="#fff" stroke="#38bdf8" stroke-width="5"/>
                <text x="72" y="32" font-size="11" font-weight="bold">12</text>
                <text x="118" y="74" font-size="11" font-weight="bold">3</text>
                <text x="76" y="114" font-size="11" font-weight="bold">6</text>
                <text x="35" y="74" font-size="11" font-weight="bold">9</text>
                <line x1="80" y1="70" x2="80" y2="35" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
                <line x1="80" y1="70" x2="112" y2="70" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
                <circle cx="80" cy="70" r="3.5" fill="#0284c7"/>
                <text x="54" y="142" font-size="13" font-weight="bold">A (3 giờ)</text>

                <circle cx="240" cy="70" r="52" fill="#fff" stroke="#38bdf8" stroke-width="5"/>
                <text x="232" y="32" font-size="11" font-weight="bold">12</text>
                <text x="278" y="74" font-size="11" font-weight="bold">3</text>
                <text x="236" y="114" font-size="11" font-weight="bold">6</text>
                <text x="195" y="74" font-size="11" font-weight="bold">9</text>
                <line x1="240" y1="70" x2="240" y2="35" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
                <line x1="240" y1="70" x2="268" y2="54" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
                <circle cx="240" cy="70" r="3.5" fill="#0284c7"/>
                <text x="214" y="142" font-size="13" font-weight="bold">B (2 giờ)</text>

                <circle cx="400" cy="70" r="52" fill="#fff" stroke="#38bdf8" stroke-width="5"/>
                <text x="392" y="32" font-size="11" font-weight="bold">12</text>
                <text x="438" y="74" font-size="11" font-weight="bold">3</text>
                <text x="396" y="114" font-size="11" font-weight="bold">6</text>
                <text x="355" y="74" font-size="11" font-weight="bold">9</text>
                <line x1="400" y1="70" x2="400" y2="35" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
                <line x1="400" y1="70" x2="428" y2="86" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
                <circle cx="400" cy="70" r="3.5" fill="#0284c7"/>
                <text x="374" y="142" font-size="13" font-weight="bold">C (4 giờ)</text>

                <circle cx="560" cy="70" r="52" fill="#fff" stroke="#38bdf8" stroke-width="5"/>
                <text x="552" y="32" font-size="11" font-weight="bold">12</text>
                <text x="598" y="74" font-size="11" font-weight="bold">3</text>
                <text x="556" y="114" font-size="11" font-weight="bold">6</text>
                <text x="515" y="74" font-size="11" font-weight="bold">9</text>
                <line x1="560" y1="70" x2="560" y2="35" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
                <line x1="560" y1="70" x2="560" y2="105" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
                <circle cx="560" cy="70" r="3.5" fill="#0284c7"/>
                <text x="534" y="142" font-size="13" font-weight="bold">D (6 giờ)</text>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">
                <strong>a) Viết số đo góc vào chỗ chấm cho thích hợp.</strong><br/>
                • Hai kim đồng hồ ở đồng hồ A tạo ra góc {{0}}°<br/>
                • Hai kim đồng hồ ở đồng hồ B tạo ra góc {{1}}°<br/>
                • Hai kim đồng hồ ở đồng hồ C tạo ra góc {{2}}°<br/>
                • Hai kim đồng hồ ở đồng hồ D tạo ra góc {{3}}°
              </div>
              <div class="sub-item">
                <strong>b) Khoanh vào chữ đặt dưới đồng hồ có hai kim đồng hồ tạo ra góc có số đo lớn nhất:</strong>
                {{4}}
              </div>
            `,
            inputs: [
              { width: '75px', rule: { type: 'number', answer: '90' } },
              { width: '75px', rule: { type: 'number', answer: '60' } },
              { width: '75px', rule: { type: 'number', answer: '120' } },
              { width: '75px', rule: { type: 'number', answer: '180' } },
              { control: 'select', choices: ['', 'A', 'B', 'C', 'D'], rule: { type: 'text', answer: 'D' } }
            ],
            explanation:
              'a) Đồng hồ A (3 giờ): <strong>90°</strong>; Đồng hồ B (2 giờ): <strong>60°</strong>; Đồng hồ C (4 giờ): <strong>120°</strong>; Đồng hồ D (6 giờ): <strong>180°</strong>.<br/>' +
              'b) Đồng hồ có góc lớn nhất là <strong>D</strong> (180°).'
          }
        ]
      }
    ]
  },

  // ==========================================================================
  // BÀI 8: GÓC NHỌN, GÓC TÙ, GÓC BẸT (TRANG 27 - 32)
  // ==========================================================================
  {
    id: 'bai_8',
    week: 'Tuần 4',
    title: 'Bài 8. Góc nhọn, góc tù, góc bẹt',
    pages: '27 - 32',
    sections: [
      {
        title: 'Tiết 1',
        page: '27 - 28',
        questions: [
          {
            id: 'b8_t1_c1',
            page: 27,
            kind: 'fill',
            title: 'Câu 1. Viết tiếp vào chỗ chấm cho thích hợp (theo mẫu).',
            svg: `
              <svg width="650" height="220" viewBox="0 0 650 220">
                <g transform="translate(20,10)">
                  <polyline points="20,25 65,75 140,75" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="10" y="22" font-weight="bold">Q</text>
                  <text x="60" y="92" font-weight="bold">B</text>
                  <text x="144" y="80" font-weight="bold">P</text>
                  <text x="35" y="108" font-size="12" font-style="italic" fill="#1d4ed8">Mẫu: Góc tù</text>
                </g>
                <g transform="translate(230,10)">
                  <polyline points="35,20 35,75 115,75" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="20" y="22" font-weight="bold">N</text>
                  <text x="20" y="85" font-weight="bold">T</text>
                  <text x="120" y="80" font-weight="bold">L</text>
                  <text x="45" y="108" font-size="12" font-weight="bold">Hình 2</text>
                </g>
                <g transform="translate(440,10)">
                  <polyline points="110,20 30,75 125,75" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="115" y="22" font-weight="bold">A</text>
                  <text x="15" y="82" font-weight="bold">G</text>
                  <text x="130" y="80" font-weight="bold">C</text>
                  <text x="45" y="108" font-size="12" font-weight="bold">Hình 3</text>
                </g>
                <g transform="translate(110,125)">
                  <line x1="20" y1="50" x2="170" y2="50" stroke="#0f172a" stroke-width="2.5"/>
                  <circle cx="95" cy="50" r="3" fill="#0f172a"/>
                  <text x="15" y="42" font-weight="bold">H</text>
                  <text x="90" y="40" font-weight="bold">T</text>
                  <text x="165" y="42" font-weight="bold">N</text>
                  <text x="65" y="75" font-size="12" font-weight="bold">Hình 4</text>
                </g>
                <g transform="translate(360,125)">
                  <polyline points="20,25 80,60 155,35" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="8" y="25" font-weight="bold">P</text>
                  <text x="75" y="78" font-weight="bold">S</text>
                  <text x="160" y="38" font-weight="bold">B</text>
                  <text x="65" y="90" font-size="12" font-weight="bold">Hình 5</text>
                </g>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item" style="background:#fef9c3;">Mẫu (Góc đỉnh B; cạnh BQ, BP): <strong>Góc tù</strong></div>
              <div class="sub-item">• Hình 2 (Góc đỉnh T; cạnh TN, TL): {{0}}</div>
              <div class="sub-item">• Hình 3 (Góc đỉnh G; cạnh GA, GC): {{1}}</div>
              <div class="sub-item">• Hình 4 (Góc đỉnh T; cạnh TH, TN): {{2}}</div>
              <div class="sub-item">• Hình 5 (Góc đỉnh S; cạnh SP, SB): {{3}}</div>
            `,
            inputs: [
              { control: 'select', choices: ['', 'Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'], rule: { type: 'text', answer: 'Góc vuông' } },
              { control: 'select', choices: ['', 'Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'], rule: { type: 'text', answer: 'Góc nhọn' } },
              { control: 'select', choices: ['', 'Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'], rule: { type: 'text', answer: 'Góc bẹt' } },
              { control: 'select', choices: ['', 'Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'], rule: { type: 'text', answer: 'Góc tù' } }
            ],
            explanation:
              '• Hình 2 (đỉnh T; cạnh TN, TL): <strong>Góc vuông</strong>.<br/>' +
              '• Hình 3 (đỉnh G; cạnh GA, GC): <strong>Góc nhọn</strong>.<br/>' +
              '• Hình 4 (đỉnh T; cạnh TH, TN): <strong>Góc bẹt</strong>.<br/>' +
              '• Hình 5 (đỉnh S; cạnh SP, SB): <strong>Góc tù</strong>.'
          },
          {
            id: 'b8_t1_c2',
            page: 27,
            kind: 'fill',
            title: 'Câu 2. Ghi chữ A vào con tàu có mũi là một góc tù và chữ B vào con tàu có mũi là một góc nhọn.',
            svg: `
              <svg width="520" height="145" viewBox="0 0 520 145">
                <g transform="translate(20,15)">
                  <rect x="0" y="95" width="210" height="25" fill="#7dd3fc"/>
                  <polygon points="30,95 5,30 190,30 190,95" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="65" y="70" font-size="13" font-weight="bold">Con tàu bên trái</text>
                </g>
                <g transform="translate(275,15)">
                  <rect x="0" y="95" width="220" height="25" fill="#7dd3fc"/>
                  <polygon points="45,95 10,30 200,30 200,95" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="75" y="70" font-size="13" font-weight="bold">Con tàu bên phải</text>
                </g>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">• Con tàu bên trái ghi chữ: {{0}}</div>
              <div class="sub-item">• Con tàu bên phải ghi chữ: {{1}}</div>
            `,
            inputs: [
              { control: 'select', choices: ['', 'A', 'B'], rule: { type: 'text', answer: 'B' } },
              { control: 'select', choices: ['', 'A', 'B'], rule: { type: 'text', answer: 'A' } }
            ],
            explanation:
              '• Con tàu bên trái có mũi là góc nhọn → ghi chữ <strong>B</strong>.<br/>' +
              '• Con tàu bên phải có mũi là góc tù → ghi chữ <strong>A</strong>.'
          },
          {
            id: 'b8_t1_c3',
            page: 28,
            kind: 'mcq',
            title: 'Câu 3. Chọn miếng bánh mà Linh đã lấy.',
            prompt:
              'Rô-bốt cắt chiếc bánh hình tròn thành 3 miếng như hình vẽ dưới đây. Bạn Linh lấy một miếng. Biết rằng:<br/>' +
              '• Linh không lấy miếng bánh lớn nhất.<br/>' +
              '• Miếng bánh mà Linh lấy có góc ở đỉnh H không phải là góc nhọn.<br/>' +
              'Hỏi Linh đã lấy miếng bánh nào?',
            svg: `
              <svg width="260" height="190" viewBox="0 0 260 190">
                <circle cx="130" cy="95" r="65" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
                <line x1="35" y1="35" x2="225" y2="155" stroke="#0f172a" stroke-width="2.5"/>
                <line x1="130" y1="95" x2="215" y2="55" stroke="#0f172a" stroke-width="2.5"/>
                <circle cx="130" cy="95" r="3.5" fill="#0f172a"/>
                <text x="115" y="112" font-weight="bold">H</text>
                <text x="20" y="38" font-weight="bold">Y</text>
                <text x="220" y="55" font-weight="bold">D</text>
                <text x="228" y="162" font-weight="bold">P</text>
              </svg>
            `,
            options: [
              { value: 'YHP', label: 'Miếng bánh lớn nhất (nửa hình tròn góc bẹt đỉnh H; cạnh HY, HP)' },
              { value: 'YHD', label: 'Miếng bánh có góc tù đỉnh H; cạnh HY, HD' },
              { value: 'DHP', label: 'Miếng bánh có góc nhọn đỉnh H; cạnh HD, HP' }
            ],
            inputs: [{ rule: { type: 'text', answer: 'YHD' } }],
            explanation:
              'Chiếc bánh được chia thành 3 miếng: 1 nửa hình tròn (góc bẹt - lớn nhất), 1 miếng góc nhọn (cạnh HD, HP) và 1 miếng góc tù (cạnh HY, HD). Vì Linh không lấy miếng lớn nhất và góc ở đỉnh H không phải góc nhọn nên Linh lấy <strong>miếng bánh có góc tù đỉnh H; cạnh HY, HD</strong>.'
          },
          {
            id: 'b8_t1_c4',
            page: 28,
            kind: 'fill',
            title: 'Câu 4. Viết tên hình tứ giác thích hợp vào chỗ chấm.',
            svg: `
              <svg width="520" height="150" viewBox="0 0 520 150">
                <g transform="translate(20,15)">
                  <polygon points="50,20 190,20 155,115 15,115" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="35" y="20" font-weight="bold">A</text>
                  <text x="195" y="20" font-weight="bold">H</text>
                  <text x="160" y="122" font-weight="bold">G</text>
                  <text x="2" y="122" font-weight="bold">T</text>
                </g>
                <g transform="translate(275,15)">
                  <polygon points="25,40 195,15 195,115 25,115" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="8" y="42" font-weight="bold">S</text>
                  <text x="202" y="18" font-weight="bold">G</text>
                  <text x="202" y="122" font-weight="bold">L</text>
                  <text x="8" y="122" font-weight="bold">D</text>
                </g>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">
                Hình tứ giác {{0}} có 2 góc nhọn và 2 góc tù. Hình tứ giác {{1}} có 2 góc vuông.
              </div>
            `,
            inputs: [
              { width: '105px', rule: { type: 'set', answer: ['AHGT'] } },
              { width: '105px', rule: { type: 'set', answer: ['SGLD'] } }
            ],
            explanation:
              '• Hình tứ giác <strong>AHGT</strong> có 2 góc nhọn (đỉnh T, H) và 2 góc tù (đỉnh A, G).<br/>' +
              '• Hình tứ giác <strong>SGLD</strong> có 2 góc vuông (đỉnh D, L).'
          },
          {
            id: 'b8_t1_c5',
            page: 28,
            kind: 'fill',
            title: 'Câu 5. Chọn tia phù hợp để vẽ thêm đoạn thẳng tạo thành góc yêu cầu.',
            prompt: 'Bấm chọn tia nét đứt đúng trên mỗi hình dưới đây (hoặc chọn mã tia 0 / 1):',
            svg: `
              <svg width="650" height="150" viewBox="0 0 650 150">
                <g id="svg_b8_t1_c5_a" transform="translate(15,15)">
                  <text x="0" y="12" font-size="12" font-weight="bold">a) Góc nhọn đỉnh X:</text>
                  <line x1="25" y1="95" x2="155" y2="95" stroke="#0f172a" stroke-width="2.5"/>
                  <circle cx="25" cy="95" r="3.5" fill="#0f172a"/><text x="12" y="108" font-weight="bold">X</text>
                  <circle cx="155" cy="95" r="3.5" fill="#0f172a"/><text x="155" y="108" font-weight="bold">Y</text>
                  <g class="ray-option" style="cursor:pointer; opacity:0.55;" onclick="toggleSvgRay('svg_b8_t1_c5_a', 0, 'ans_b8_t1_c5_0')">
                    <line x1="25" y1="95" x2="120" y2="30" stroke="#16a34a" stroke-width="3" stroke-dasharray="5,3"/>
                    <text x="123" y="30" font-weight="bold" fill="#16a34a">Z₁ (0)</text>
                  </g>
                  <g class="ray-option" style="cursor:pointer; opacity:0.55;" onclick="toggleSvgRay('svg_b8_t1_c5_a', 1, 'ans_b8_t1_c5_0')">
                    <line x1="25" y1="95" x2="5" y2="30" stroke="#dc2626" stroke-width="3" stroke-dasharray="5,3"/>
                    <text x="2" y="25" font-weight="bold" fill="#dc2626">Z₂ (1)</text>
                  </g>
                </g>

                <g id="svg_b8_t1_c5_b" transform="translate(230,15)">
                  <text x="0" y="12" font-size="12" font-weight="bold">b) Góc tù đỉnh O:</text>
                  <line x1="75" y1="95" x2="175" y2="95" stroke="#0f172a" stroke-width="2.5"/>
                  <circle cx="75" cy="95" r="3.5" fill="#0f172a"/><text x="70" y="112" font-weight="bold">O</text>
                  <circle cx="175" cy="95" r="3.5" fill="#0f172a"/><text x="175" y="108" font-weight="bold">B</text>
                  <g class="ray-option" style="cursor:pointer; opacity:0.55;" onclick="toggleSvgRay('svg_b8_t1_c5_b', 0, 'ans_b8_t1_c5_1')">
                    <line x1="75" y1="95" x2="145" y2="30" stroke="#dc2626" stroke-width="3" stroke-dasharray="5,3"/>
                    <text x="148" y="30" font-weight="bold" fill="#dc2626">A₁ (0)</text>
                  </g>
                  <g class="ray-option" style="cursor:pointer; opacity:0.55;" onclick="toggleSvgRay('svg_b8_t1_c5_b', 1, 'ans_b8_t1_c5_1')">
                    <line x1="75" y1="95" x2="15" y2="35" stroke="#16a34a" stroke-width="3" stroke-dasharray="5,3"/>
                    <text x="5" y="32" font-weight="bold" fill="#16a34a">A₂ (1)</text>
                  </g>
                </g>

                <g id="svg_b8_t1_c5_c" transform="translate(445,15)">
                  <text x="0" y="12" font-size="12" font-weight="bold">c) Góc bẹt đỉnh I:</text>
                  <line x1="95" y1="95" x2="180" y2="95" stroke="#0f172a" stroke-width="2.5"/>
                  <circle cx="95" cy="95" r="3.5" fill="#0f172a"/><text x="92" y="112" font-weight="bold">I</text>
                  <circle cx="180" cy="95" r="3.5" fill="#0f172a"/><text x="180" y="108" font-weight="bold">K</text>
                  <g class="ray-option" style="cursor:pointer; opacity:0.55;" onclick="toggleSvgRay('svg_b8_t1_c5_c', 0, 'ans_b8_t1_c5_2')">
                    <line x1="95" y1="95" x2="10" y2="95" stroke="#16a34a" stroke-width="3" stroke-dasharray="5,3"/>
                    <text x="5" y="85" font-weight="bold" fill="#16a34a">H₁ (0)</text>
                  </g>
                  <g class="ray-option" style="cursor:pointer; opacity:0.55;" onclick="toggleSvgRay('svg_b8_t1_c5_c', 1, 'ans_b8_t1_c5_2')">
                    <line x1="95" y1="95" x2="95" y2="25" stroke="#dc2626" stroke-width="3" stroke-dasharray="5,3"/>
                    <text x="90" y="20" font-weight="bold" fill="#dc2626">H₂ (1)</text>
                  </g>
                </g>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">a) Chọn đoạn XZ tạo góc nhọn với XY: {{0}}</div>
              <div class="sub-item">b) Chọn đoạn OA tạo góc tù với OB: {{1}}</div>
              <div class="sub-item">c) Chọn đoạn IH tạo góc bẹt với IK: {{2}}</div>
            `,
            inputs: [
              { control: 'select', choices: ['', '0', '1'], rule: { type: 'text', answer: '0' } },
              { control: 'select', choices: ['', '0', '1'], rule: { type: 'text', answer: '1' } },
              { control: 'select', choices: ['', '0', '1'], rule: { type: 'text', answer: '0' } }
            ],
            explanation:
              'a) Đoạn <strong>XZ₁</strong> (chọn 0) tạo góc nhọn đỉnh X.<br/>' +
              'b) Đoạn <strong>OA₂</strong> (chọn 1) tạo góc tù đỉnh O.<br/>' +
              'c) Đoạn <strong>IH₁</strong> (chọn 0) thẳng hàng tạo góc bẹt đỉnh I.'
          }
        ]
      },
      {
        title: 'Tiết 2',
        page: '29 - 31',
        questions: [
          {
            id: 'b8_t2_c1',
            page: 29,
            kind: 'fill',
            title: 'Câu 1. Viết tiếp vào chỗ chấm cho thích hợp.',
            svg: `
              <svg width="650" height="190" viewBox="0 0 650 190">
                <g transform="translate(15,10)">
                  <polyline points="85,15 15,65 100,65" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="5" y="70" font-weight="bold">A</text>
                </g>
                <g transform="translate(165,10)">
                  <polyline points="15,15 65,65 145,65" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="60" y="82" font-weight="bold">B</text>
                </g>
                <g transform="translate(350,10)">
                  <polyline points="20,20 110,65 20,75" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="115" y="70" font-weight="bold">C</text>
                </g>
                <g transform="translate(505,10)">
                  <polyline points="25,15 25,65 95,65" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="12" y="72" font-weight="bold">D</text>
                </g>
                <g transform="translate(45,105)">
                  <polyline points="10,20 75,65 150,45" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="70" y="82" font-weight="bold">E</text>
                </g>
                <g transform="translate(245,105)">
                  <line x1="15" y1="50" x2="155" y2="50" stroke="#0f172a" stroke-width="2.5"/>
                  <circle cx="85" cy="50" r="3" fill="#0f172a"/>
                  <text x="80" y="40" font-weight="bold">G</text>
                </g>
                <g transform="translate(450,105)">
                  <polyline points="105,15 30,65 115,65" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="15" y="72" font-weight="bold">H</text>
                </g>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">
                Trong các góc trên (theo tên đỉnh A, B, C, D, E, G, H):<br/>
                • Các góc nhọn là góc đỉnh: {{0}}<br/>
                • Các góc tù là góc đỉnh: {{1}}<br/>
                • Góc bẹt là góc đỉnh: {{2}}<br/>
                • Góc vuông là góc đỉnh: {{3}}
              </div>
            `,
            inputs: [
              { width: '160px', placeholder: 'Ví dụ: A, C, H', rule: { type: 'set', answer: ['A', 'C', 'H'] } },
              { width: '140px', placeholder: 'Ví dụ: B, E', rule: { type: 'set', answer: ['B', 'E'] } },
              { digitBox: true, rule: { type: 'text', answer: 'G' } },
              { digitBox: true, rule: { type: 'text', answer: 'D' } }
            ],
            explanation:
              '• Các góc nhọn là góc đỉnh: <strong>A, C, H</strong>.<br/>' +
              '• Các góc tù là góc đỉnh: <strong>B, E</strong>.<br/>' +
              '• Góc bẹt là góc đỉnh: <strong>G</strong>.<br/>' +
              '• Góc vuông là góc đỉnh: <strong>D</strong>.'
          },
          {
            id: 'b8_t2_c2',
            page: 29,
            kind: 'fill',
            title: 'Câu 2. a) Viết số thích hợp vào chỗ chấm. b) Hoàn thành bảng ghi lại số góc mỗi loại.',
            svg: `
              <svg width="360" height="175" viewBox="0 0 360 175">
                <rect x="10" y="10" width="340" height="155" rx="8" fill="#e0f2fe" stroke="#7dd3fc"/>
                <line x1="175" y1="95" x2="175" y2="25" stroke="#0284c7" stroke-width="3"/>
                <line x1="175" y1="95" x2="275" y2="95" stroke="#0284c7" stroke-width="3"/>
                <line x1="175" y1="95" x2="75" y2="150" stroke="#0284c7" stroke-width="3"/>
                <line x1="175" y1="95" x2="275" y2="150" stroke="#0284c7" stroke-width="3"/>
                <circle cx="175" cy="95" r="4" fill="#0f172a"/>
                <text x="155" y="95" font-weight="bold">G</text>
                <text x="180" y="30" font-weight="bold">A</text>
                <text x="280" y="98" font-weight="bold">E</text>
                <text x="58" y="154" font-weight="bold">N</text>
                <text x="280" y="154" font-weight="bold">M</text>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">
                <strong>a)</strong> Hình bên có {{0}} góc vuông, {{1}} góc nhọn, {{2}} góc tù.
              </div>
              <div class="sub-item">
                <strong>b)</strong> Ghi lại số góc mỗi loại bằng các gạch (nhập số gạch | tương ứng hoặc số lượng):
                <table class="book-table">
                  <thead><tr><th>Loại góc</th><th>Góc nhọn</th><th>Góc vuông</th><th>Góc tù</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Số góc</strong></td><td>{{3}}</td><td>{{4}}</td><td>{{5}}</td></tr>
                  </tbody>
                </table>
              </div>
            `,
            inputs: [
              { digitBox: true, rule: { type: 'number', answer: '1' } },
              { digitBox: true, rule: { type: 'number', answer: '1' } },
              { digitBox: true, rule: { type: 'number', answer: '4' } },
              { width: '75px', placeholder: '|', rule: { type: 'text', answer: ['|', '1', 'I'] } },
              { width: '75px', placeholder: '|', rule: { type: 'text', answer: ['|', '1', 'I'] } },
              { width: '75px', placeholder: '||||', rule: { type: 'text', answer: ['||||', '4', 'IIII'] } }
            ],
            explanation:
              'Các góc đỉnh G tạo bởi 4 tia GA, GE, GM, GN:<br/>' +
              '• <strong>1</strong> góc vuông (góc đỉnh G; cạnh GA, GE).<br/>' +
              '• <strong>1</strong> góc nhọn (góc đỉnh G; cạnh GE, GM).<br/>' +
              '• <strong>4</strong> góc tù (góc đỉnh G; cạnh GA, GM; cạnh GA, GN; cạnh GN, GM; cạnh GE, GN).'
          },
          {
            id: 'b8_t2_c3',
            page: 30,
            kind: 'fill',
            title: 'Câu 3. Viết tiếp vào chỗ chấm cho thích hợp (theo mẫu).',
            prompt:
              'Quan sát các mặt đồng hồ: Đồng hồ 1 chỉ <strong>1 giờ</strong>, Đồng hồ 2 chỉ <strong>3 giờ</strong> (Mẫu), Đồng hồ 3 chỉ <strong>5 giờ</strong>, Đồng hồ 4 chỉ <strong>6 giờ</strong>.',
            layoutHtml: `
              <div class="sub-item" style="background:#fef9c3;"><strong>Mẫu:</strong> Lúc 3 giờ, kim giờ và kim phút tạo thành góc vuông.</div>
              <div class="sub-item">• Lúc {{0}} giờ, kim giờ và kim phút tạo thành góc nhọn.</div>
              <div class="sub-item">• Lúc {{1}} giờ, kim giờ và kim phút tạo thành góc tù.</div>
              <div class="sub-item">• Lúc {{2}} giờ, kim giờ và kim phút tạo thành góc bẹt.</div>
            `,
            inputs: [
              { width: '75px', rule: { type: 'text', answer: ['1', '1 giờ'] } },
              { width: '75px', rule: { type: 'text', answer: ['5', '5 giờ'] } },
              { width: '75px', rule: { type: 'text', answer: ['6', '6 giờ'] } }
            ],
            explanation:
              '• Lúc <strong>1</strong> giờ: góc nhọn.<br/>' +
              '• Lúc <strong>5</strong> giờ: góc tù.<br/>' +
              '• Lúc <strong>6</strong> giờ: góc bẹt.'
          },
          {
            id: 'b8_t2_c4',
            page: 30,
            kind: 'fill',
            title: 'Câu 4. Miệng của chiếc hộp đựng dế than, dế lửa và dế út tiêu.',
            svg: `
              <svg width="560" height="150" viewBox="0 0 560 150">
                <g transform="translate(15,15)">
                  <polygon points="20,25 110,25 145,105 20,105" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="8" y="25" font-weight="bold">A</text><text x="112" y="22" font-weight="bold">B</text>
                  <text x="148" y="112" font-weight="bold">C</text><text x="8" y="112" font-weight="bold">D</text>
                </g>
                <g transform="translate(200,15)">
                  <polygon points="45,25 145,25 115,105 15,105" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="32" y="22" font-weight="bold">G</text><text x="148" y="22" font-weight="bold">H</text>
                  <text x="118" y="112" font-weight="bold">I</text><text x="2" y="112" font-weight="bold">E</text>
                </g>
                <g transform="translate(385,15)">
                  <polygon points="15,40 145,15 115,75 85,115" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                  <text x="2" y="42" font-weight="bold">K</text><text x="148" y="18" font-weight="bold">L</text>
                  <text x="120" y="80" font-weight="bold">M</text><text x="72" y="122" font-weight="bold">N</text>
                </g>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">a) Hình tứ giác có nhiều góc nhọn nhất là: {{0}}</div>
              <div class="sub-item">b) Biết miệng chiếc hộp đựng dế út tiêu có cả góc vuông, góc tù và góc nhọn. Hình là miệng chiếc hộp ấy là: {{1}}</div>
            `,
            inputs: [
              { width: '105px', rule: { type: 'set', answer: ['KLMN'] } },
              { width: '105px', rule: { type: 'set', answer: ['ABCD'] } }
            ],
            explanation:
              'a) Hình tứ giác <strong>KLMN</strong> có 3 góc nhọn (nhiều nhất).<br/>' +
              'b) Hình tứ giác <strong>ABCD</strong> có 2 góc vuông (A, D), 1 góc tù (B) và 1 góc nhọn (C).'
          },
          {
            id: 'b8_t2_c5',
            page: 31,
            kind: 'mcq',
            title: 'Câu 5. Khoanh vào chữ đặt trước câu trả lời đúng.',
            prompt:
              'Ở một ngã tư, bốn anh em chia tay nhau, mỗi người đi theo một con đường dẫn đến các vương quốc Hoa Đỏ, Rồng, Suối Ếch và Bếp Sắt.<br/>' +
              'Anh cả đi đến vương quốc Rồng.<br/>' +
              'Em út đi theo con đường không tạo với con đường của anh cả một góc bẹt hay góc nhọn.<br/>' +
              'Vậy em út đi đến vương quốc nào?',
            svg: `
              <svg width="300" height="175" viewBox="0 0 300 175">
                <line x1="140" y1="80" x2="140" y2="15" stroke="#0284c7" stroke-width="3.5"/>
                <line x1="140" y1="80" x2="45" y2="80" stroke="#334155" stroke-width="3.5"/>
                <line x1="140" y1="80" x2="140" y2="155" stroke="#0f172a" stroke-width="3.5"/>
                <line x1="140" y1="80" x2="215" y2="145" stroke="#7dd3fc" stroke-width="3.5"/>
                <circle cx="140" cy="80" r="4.5" fill="#0f172a"/>
                <text x="148" y="25" font-size="13" font-weight="bold">Bếp Sắt</text>
                <text x="10" y="72" font-size="13" font-weight="bold">Suối Ếch</text>
                <text x="95" y="155" font-size="13" font-weight="bold">Rồng</text>
                <text x="220" y="145" font-size="13" font-weight="bold">Hoa Đỏ</text>
              </svg>
            `,
            options: [
              { value: 'A', label: 'A. Suối Ếch' },
              { value: 'B', label: 'B. Bếp Sắt' },
              { value: 'C', label: 'C. Hoa Đỏ' }
            ],
            inputs: [{ rule: { type: 'text', answer: 'A' } }],
            explanation:
              '• Đường đi Rồng và Bếp Sắt tạo thành góc bẹt.<br/>' +
              '• Đường đi Rồng và Hoa Đỏ tạo thành góc nhọn.<br/>' +
              '• Đường đi Rồng và <strong>Suối Ếch</strong> tạo thành góc vuông (không phải góc bẹt hay góc nhọn). Chọn <strong>A</strong>.'
          }
        ]
      },
      {
        title: 'Tiết 3',
        page: '31 - 32',
        questions: [
          {
            id: 'b8_t3_c1',
            page: 31,
            kind: 'fill',
            title: 'Câu 1. Hãy tìm 1 góc tù, 1 góc nhọn và 1 góc bẹt trong hình bên rồi viết tiếp vào chỗ chấm cho thích hợp.',
            svg: `
              <svg width="320" height="175" viewBox="0 0 320 175">
                <rect x="45" y="30" width="210" height="120" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                <line x1="150" y1="30" x2="45" y2="150" stroke="#0f172a" stroke-width="2"/>
                <line x1="150" y1="30" x2="255" y2="150" stroke="#0f172a" stroke-width="2"/>
                <text x="30" y="30" font-weight="bold">D</text>
                <text x="145" y="22" font-weight="bold">C</text>
                <text x="260" y="30" font-weight="bold">E</text>
                <text x="30" y="155" font-weight="bold">A</text>
                <text x="260" y="155" font-weight="bold">B</text>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">• Góc đỉnh {{0}}; cạnh {{1}} là góc tù.</div>
              <div class="sub-item">• Góc đỉnh {{2}}; cạnh {{3}} là góc nhọn.</div>
              <div class="sub-item">• Góc đỉnh {{4}}; cạnh {{5}} là góc bẹt.</div>
            `,
            inputs: [
              { digitBox: true, rule: { type: 'text', answer: ['A', 'B'] } },
              { width: '110px', placeholder: 'VD: AC, AE', rule: { type: 'any_valid_angle_desc', validPatterns: ['ac,ae', 'ae,ac', 'bc,bd', 'bd,bc'] } },
              { digitBox: true, rule: { type: 'text', answer: ['A', 'B', 'C'] } },
              { width: '110px', placeholder: 'VD: CA, CB', rule: { type: 'any_valid_angle_desc', validPatterns: ['ca,cb', 'cb,ca', 'ca,cd', 'cd,ca', 'cb,ce', 'ce,cb', 'ad,ac', 'ac,ad', 'ab,ac', 'ac,ab', 'ba,bc', 'bc,ba', 'bc,be', 'be,bc'] } },
              { digitBox: true, rule: { type: 'text', answer: 'C' } },
              { width: '110px', placeholder: 'VD: CD, CE', rule: { type: 'any_valid_angle_desc', validPatterns: ['cd,ce', 'ce,cd'] } }
            ],
            explanation:
              'Ví dụ một cách chọn đúng:<br/>' +
              '• Góc đỉnh <strong>A</strong>; cạnh <strong>AC, AE</strong> (hoặc đỉnh B; cạnh BC, BD) là góc tù.<br/>' +
              '• Góc đỉnh <strong>C</strong>; cạnh <strong>CA, CB</strong> (hoặc CA, CD; CB, CE...) là góc nhọn.<br/>' +
              '• Góc đỉnh <strong>C</strong>; cạnh <strong>CD, CE</strong> là góc bẹt.'
          },
          {
            id: 'b8_t3_c2',
            page: 31,
            kind: 'fill',
            title: 'Câu 2. Viết số thích hợp vào chỗ chấm.',
            svg: `
              <svg width="340" height="165" viewBox="0 0 340 165">
                <line x1="20" y1="145" x2="320" y2="145" stroke="#0f172a" stroke-width="2"/>
                <rect x="65" y="110" width="35" height="35" fill="none" stroke="#0f172a" stroke-width="2"/>
                <rect x="215" y="90" width="55" height="55" fill="none" stroke="#0f172a" stroke-width="2"/>
                <polygon points="100,110 185,145 250,45 165,10" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                <text x="48" y="95" font-weight="bold">D</text>
                <text x="95" y="102" font-weight="bold">O</text>
                <text x="95" y="160" font-weight="bold">B</text>
                <text x="180" y="160" font-weight="bold">M</text>
                <text x="200" y="88" font-weight="bold">A</text>
                <text x="255" y="48" font-weight="bold">C</text>
                <text x="275" y="88" font-weight="bold">E</text>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">Hình trên có {{0}} góc nhọn, {{1}} góc vuông, {{2}} góc tù.</div>
            `,
            inputs: [
              { width: '75px', rule: { type: 'number', answer: '4' } },
              { width: '75px', rule: { type: 'number', answer: '12' } },
              { width: '75px', rule: { type: 'number', answer: '4' } }
            ],
            explanation:
              'Đếm tất cả các góc trong hình gồm 3 hình vuông ghép lại:<br/>' +
              '• Có <strong>4</strong> góc nhọn (ở quanh đỉnh O và đỉnh M).<br/>' +
              '• Có <strong>12</strong> góc vuông (4 góc của mỗi hình vuông × 3 hình vuông = 12 góc vuông).<br/>' +
              '• Có <strong>4</strong> góc tù (tạo bởi cạnh nghiêng của hình vuông lớn với cạnh của hai hình vuông nhỏ tại O, A, M).'
          },
          {
            id: 'b8_t3_c3',
            page: 32,
            kind: 'fill',
            title: 'Câu 3. Chọn đoạn thẳng OP và OQ phù hợp để vẽ thêm.',
            prompt:
              'a) Vẽ thêm đoạn thẳng OP để đoạn thẳng OP tạo với đoạn thẳng OA một góc tù, đồng thời tạo với đoạn thẳng OB một góc nhọn.<br/>' +
              'b) Vẽ thêm đoạn thẳng OQ để đoạn thẳng OQ tạo với mỗi đoạn thẳng OA và OB một góc nhọn.',
            svg: `
              <svg width="360" height="175" viewBox="0 0 360 175">
                <line x1="40" y1="145" x2="280" y2="145" stroke="#0f172a" stroke-width="2.5"/>
                <line x1="280" y1="145" x2="120" y2="25" stroke="#0f172a" stroke-width="2.5"/>
                <circle cx="40" cy="145" r="3.5" fill="#0f172a"/><text x="25" y="140" font-weight="bold">A</text>
                <circle cx="120" cy="25" r="3.5" fill="#0f172a"/><text x="126" y="25" font-weight="bold">B</text>
                <circle cx="280" cy="145" r="3.5" fill="#0f172a"/><text x="286" y="150" font-weight="bold">O</text>
                <line x1="280" y1="145" x2="295" y2="25" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="5,3"/>
                <text x="300" y="25" font-weight="bold" fill="#16a34a">P (Vị trí 1)</text>
                <line x1="280" y1="145" x2="65" y2="75" stroke="#1d4ed8" stroke-width="2.5" stroke-dasharray="5,3"/>
                <text x="25" y="72" font-weight="bold" fill="#1d4ed8">Q (Vị trí 2)</text>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">a) Đoạn thẳng OP nằm ở vị trí nào? {{0}}</div>
              <div class="sub-item">b) Đoạn thẳng OQ nằm ở vị trí nào? {{1}}</div>
            `,
            inputs: [
              { control: 'select', choices: ['', 'Vị trí 1 (ngoài góc AOB, bên phải đường vuông góc với OA)', 'Vị trí 2 (nằm trong góc nhọn AOB)'], rule: { type: 'text', answer: 'Vị trí 1 (ngoài góc AOB, bên phải đường vuông góc với OA)' } },
              { control: 'select', choices: ['', 'Vị trí 1 (ngoài góc AOB, bên phải đường vuông góc với OA)', 'Vị trí 2 (nằm trong góc nhọn AOB)'], rule: { type: 'text', answer: 'Vị trí 2 (nằm trong góc nhọn AOB)' } }
            ],
            explanation:
              'a) Đoạn <strong>OP ở Vị trí 1</strong> tạo với OA một góc tù (&gt; 90°) và tạo với OB một góc nhọn (&lt; 90°).<br/>' +
              'b) Đoạn <strong>OQ ở Vị trí 2</strong> (nằm trong góc nhọn AOB) chia góc AOB thành 2 góc nhọn nên tạo với cả OA và OB hai góc nhọn.'
          },
          {
            id: 'b8_t3_c4',
            page: 32,
            kind: 'fill',
            title: 'Câu 4. Viết số thích hợp vào chỗ chấm.',
            prompt: 'Quan sát các bước hướng dẫn gấp một tờ giấy hình vuông (Bước 1 → Bước 2 → Bước 3 → Bước 4 → Bước 5).',
            svg: `
              <svg width="220" height="135" viewBox="0 0 220 135">
                <polygon points="110,15 195,68 110,120 25,68" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
                <line x1="25" y1="68" x2="195" y2="68" stroke="#0f172a" stroke-width="2" stroke-dasharray="6,4"/>
                <line x1="110" y1="15" x2="110" y2="120" stroke="#94a3b8" stroke-width="1.5"/>
              </svg>
            `,
            layoutHtml: `
              <div class="sub-item">Sau bước thứ năm, hình thu được có {{0}} góc vuông và {{1}} góc tù ở các đỉnh.</div>
            `,
            inputs: [
              { width: '75px', rule: { type: 'number', answer: '2' } },
              { width: '75px', rule: { type: 'number', answer: '2' } }
            ],
            explanation:
              'Sau bước thứ năm, hình thu được là một tứ giác có <strong>2</strong> góc vuông (đỉnh trên và đỉnh dưới) và <strong>2</strong> góc tù (đỉnh bên trái và đỉnh bên phải).'
          },
          {
            id: 'b8_t3_c5',
            page: 32,
            kind: 'mcq',
            title: 'Câu 5. Khoanh vào chữ đặt trước câu trả lời đúng.',
            prompt:
              'Hai bạn đứng dựa lưng vào nhau rồi mỗi bạn đi thẳng về phía trước. Đường đi của mỗi bạn tạo ra một đoạn thẳng. Góc tạo bởi hai đoạn thẳng đó là góc gì?',
            options: [
              { value: 'A', label: 'A. Góc nhọn' },
              { value: 'B', label: 'B. Góc vuông' },
              { value: 'C', label: 'C. Góc tù' },
              { value: 'D', label: 'D. Góc bẹt' }
            ],
            inputs: [{ rule: { type: 'text', answer: 'D' } }],
            explanation:
              'Hai bạn đi thẳng về hai phía ngược nhau trên cùng một đường thẳng nên tạo thành <strong>Góc bẹt</strong> (Đáp án <strong>D</strong>).'
          }
        ]
      }
    ]
  }
];
