---
marp: true
theme: default
size: 16:9
paginate: true
footer: 架空の自治体・架空のデータによる見本
---

<style>
/*!
利用条件（再配布するときは、このコメントを残してください）

この原稿と意匠の自作部分、書き出したHTMLに入る次のスクリプトは MIT License です。
- 原稿・意匠（design-lab）、スライド切り替え（markdownutil）: Copyright (c) 2026 YanTKYS
- @marp-team/marpit-svg-polyfill（書き出したHTMLだけに含まれる）: Copyright (c) 2018 Marp team (marp-team@marp.app)

MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/

/* 土台（全案共通）：Marp標準テーマの余白・罫・箇条書きの印を外す */
section { display: grid; place-content: start stretch; box-sizing: border-box; width: 1280px; height: 720px; padding: 0; overflow: hidden; line-height: 1.6; word-break: auto-phrase; overflow-wrap: anywhere; line-break: strict; font-feature-settings: normal; }
section *, section::before, section::after, section *::before, section *::after { box-sizing: border-box; }
section :is(h1, h2, h3, p, ul, ol, li, table, thead, tbody, tr, th, td) { margin: 0; padding: 0; border: 0; background: none; color: inherit; font-size: inherit; line-height: inherit; letter-spacing: inherit; }
section :is(ul, ol) { list-style: none; }
section li + li { margin: 0; }
/* 項目をグリッドにすると、PPTX でも1項目ずつ別の文字枠になる。番号は CSS カウンターだと文字化けするため直接書く */
section :is(ol, ul) > li { display: grid; }
section:is(.points, .summary) li { align-content: start; }
section ol > li > br, section.summary ul br:first-of-type { display: none; }
section li:nth-child(1) { --n: '1'; }
section li:nth-child(2) { --n: '2'; }
section li:nth-child(3) { --n: '3'; }
section li:nth-child(4) { --n: '4'; }
section li:nth-child(5) { --n: '5'; }
section :is(h1, h2, h3) { text-wrap: balance; }
section table { display: table; width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
section table tr, section table tr:nth-child(2n) { border: 0; background: none; }
/* 余白0のセルがあると PPTX で表が消えるため、2px を下限にする */
section table :is(th, td) { border: 0; padding: 2px; }
section th { font-weight: 700; text-align: left; }
section :is(strong, b) { color: inherit; font-weight: 700; }
section i { display: block; font-style: normal; }
section .bars { position: relative; font-variant-numeric: tabular-nums; }
section .bars b { white-space: nowrap; }
section footer, section::after { position: absolute; margin: 0; padding: 0; width: auto; height: auto; font-size: 16px; line-height: 1.4; background: none; }

/* 意匠「標示盤」：暗い盤面を区画に分け、いま見る区画だけを琥珀で点灯させる */
section { grid-template-rows: 112px 1fr; gap: 6px; padding: 0 0 52px; background: #171a18; color: #f1efe5; font: 25px/1.55 'BIZ UDPGothic', 'BIZ UDPゴシック', 'Yu Gothic', Meiryo, 'Hiragino Sans', sans-serif; }
section h2 { align-content: center; padding: 0 56px; background: #30342f; font-size: 35px; line-height: 1.35; }
section > p { padding: 0 56px; font-size: 20px; color: #b9beb4; }
section footer { left: 56px; bottom: 15px; color: #b9beb4; }
section::after { right: 56px; bottom: 15px; color: #f1efe5; }

section.cover { grid-template: 1fr 136px / 1fr 400px; }
section.cover h1 { grid-area: 1 / 1 / 2 / 3; padding: 366px 72px 0; background: #262a27; border-left: 24px solid #f4b741; font-size: 84px; line-height: 1.2; letter-spacing: .02em; }
section.cover h1 + p { grid-area: 2 / 1; padding: 44px 72px 0 96px; background: #30342f; font-size: 30px; color: #f1efe5; }
section.cover p:last-of-type { grid-area: 2 / 2; padding: 32px 36px 0; background: #30342f; font-size: 23px; color: #f1efe5; }

section.points { grid-template-rows: 112px auto 1fr; }
section.points > p { padding: 22px 56px; background: #262a27; font-size: 24px; color: #f1efe5; }
section.points ol { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
section.points li { padding: 34px 40px 0; background: #262a27; line-height: 1.65; }
section.points li:first-child { padding-left: 56px; }
section.points li::before { content: var(--n); display: block; font-size: 88px; font-weight: 700; line-height: 1.1; color: #d5d9cf; }
section.points li strong { margin: 14px 0 8px; font-size: 30px; color: #fff; }

section.table { grid-template-rows: 112px 1fr 64px; }
section.table table { height: 100%; line-height: 1.35; border-collapse: separate; border-spacing: 0 3px; }
section.table :is(th, td) { padding: 0 24px; background: #262a27; vertical-align: middle; }
section.table :is(th, td):first-child { padding-left: 56px; width: 560px; }
section.table :is(th, td):last-child { padding-right: 56px; }
section.table th { height: 54px; background: #171a18; font-size: 21px; font-weight: 400; color: #b9beb4; }
section.table td:nth-child(n + 2) { font-size: 28px; }
section.table td:nth-child(5) { font-weight: 700; }
section.table tbody tr:last-child td { background: #f4b741; color: #24251f; }
section.table > p { align-self: center; }

section.chart { grid-template-rows: 112px 1fr 64px; }
section.chart .bars { display: grid; grid-template-rows: repeat(6, 1fr); gap: 3px; padding-top: 40px; background: #171a18; }
section.chart .bars div { display: grid; grid-template-columns: 150px 906px 1fr; align-items: center; padding: 0 0 0 56px; background: #262a27; }
section.chart .bars i { width: calc(var(--v) * 36px); height: 36px; background: repeating-linear-gradient(90deg, #d5d9cf 0 31px, #262a27 31px 36px); }
section.chart .bars b { font-size: 34px; line-height: 1.2; }
section.chart .bars div:nth-child(6) { color: #f4b741; }
section.chart .bars div:nth-child(6) i { background: repeating-linear-gradient(90deg, #f4b741 0 31px, #262a27 31px 36px); }
section.chart .goal { position: absolute; left: calc(206px + var(--goal) * 36px - 4px); top: 0; bottom: 0; width: 0; border-left: 3px dashed #fff; }
section.chart .goal span { position: absolute; left: 12px; top: 2px; white-space: nowrap; font-size: 22px; color: #fff; }
section.chart > p { align-self: center; }

section.compare { grid-template: 112px 84px 1fr / 1fr 1fr; }
section.compare h2 { grid-area: 1 / 1 / 2 / 3; }
section.compare h3 { padding: 19px 40px 0; background: #30342f; font-size: 30px; }
section.compare h3:nth-of-type(1) { grid-area: 2 / 1; padding-left: 56px; }
section.compare h3:nth-of-type(2) { grid-area: 2 / 2; background: #f4b741; color: #24251f; }
section.compare ul { display: grid; grid-template-rows: repeat(4, 1fr); gap: 3px; }
section.compare ul:nth-of-type(1) { grid-area: 3 / 1; }
section.compare ul:nth-of-type(2) { grid-area: 3 / 2; }
section.compare li { display: grid; grid-template-columns: 82px 1fr; align-items: center; padding: 0 40px; background: #262a27; line-height: 1.4; }
section.compare ul:nth-of-type(1) li { padding-left: 56px; }
section.compare li strong { font-weight: 400; color: #b9beb4; }

section.summary { grid-template: 112px 1fr 1fr / 460px 1fr; }
section.summary h2 { grid-area: 1 / 1 / 2 / 3; }
section.summary ul { grid-area: 2 / 1 / 4 / 2; display: grid; grid-template-rows: 1fr 1fr; gap: 6px; }
section.summary ul li { display: grid; align-content: center; padding: 0 40px 0 56px; background: #262a27; font-size: 23px; }
section.summary ul strong { font-size: 84px; line-height: 1.15; }
section.summary ol { grid-area: 2 / 2 / 4 / 3; display: grid; grid-template-rows: repeat(3, 1fr); gap: 6px; }
section.summary ol li { display: grid; align-content: center; padding: 0 44px; background: #262a27; }
section.summary ol strong { font-size: 28px; }
section.summary ol li:first-child { background: #f4b741; color: #24251f; }
section.summary ol br, </style>

<!-- _class: cover -->
<!-- _paginate: false -->

# 窓口の受付業務を見直す

令和8年度 業務改善の中間報告

さくら野市 業務改革課<br>令和8年10月20日

---

<!-- _class: points -->

## 書く回数と確認の重なりを減らし、待ち時間を短くした

3つの窓口で受付の手順を見直し、令和8年4月から9月まで試行した。

1. **書く回数を減らす**<br>氏名と住所を一度書けば、関係する申請書のすべてに印字される。
2. **確認を一度で済ませる**<br>本人確認と添付書類の点検を、受付の1か所にまとめた。
3. **混む時間をずらす**<br>予約枠を午後に設け、来庁が集まる午前の混雑を和らげた。

---

<!-- _class: table -->

## 4つの手続すべてで、1件当たりの処理時間が短くなった

| 手続 | 件数 | 見直し前 | 見直し後 | 短縮 |
| --- | ---: | ---: | ---: | ---: |
| 住民票の写しの交付 | 4,820件 | 12分 | 8分 | 4分 |
| 転入・転出の届出 | 1,260件 | 38分 | 26分 | 12分 |
| 国民健康保険の加入・脱退の届出（資格確認書の交付を含む） | 980件 | 34分 | 25分 | 9分 |
| 児童手当の認定請求 | 540件 | 31分 | 22分 | 9分 |
| **全体（件数で加重平均）** | **7,600件** | **20.5分** | **14.2分** | **6.3分** |

処理時間は1件当たりの平均。見直し前は令和7年度、見直し後と件数は令和8年度で、いずれも4月から9月。

---

<!-- _class: chart -->

<style scoped>
/* グラフの値。画面の数字と同じ値を、棒の長さとして書く */
.bars { --goal: 15; }
.bars > :nth-child(1) { --v: 24; }
.bars > :nth-child(2) { --v: 22; }
.bars > :nth-child(3) { --v: 19; }
.bars > :nth-child(4) { --v: 16; }
.bars > :nth-child(5) { --v: 15; }
.bars > :nth-child(6) { --v: 13; }
</style>

## 平均の待ち時間は24分から13分へ。8月に目標の15分に届いた

<div class="bars">
<div><span>4月</span><i></i><b>24分</b></div>
<div><span>5月</span><i></i><b>22分</b></div>
<div><span>6月</span><i></i><b>19分</b></div>
<div><span>7月</span><i></i><b>16分</b></div>
<div><span>8月</span><i></i><b>15分</b></div>
<div><span>9月</span><i></i><b>13分</b></div>
<p class="goal"><span>目標 15分</span></p>
</div>

試行した3窓口の月平均（令和8年度）。受付番号の発行から呼び出しまでの時間。

---

<!-- _class: compare -->

## 残る12窓口への拡大は、段階的に進めるB案を推す

### A案　一斉に広げる

- **時期** 令和9年4月に12窓口
- **費用** 初年度 640万円
- **利点** 効果が早く全窓口に及ぶ
- **懸念** 職員研修が3月に集中する

### B案　段階的に広げる（推奨）

- **時期** 令和9年4月に6窓口、10月に6窓口
- **費用** 初年度 690万円
- **利点** 不具合を直しながら進められる
- **懸念** 半年間、窓口により手順が異なる

---

<!-- _class: summary -->

## まとめ　B案での拡大を決め、11月から準備に入る

- **14.2分**<br>1件当たりの処理時間<br>見直し前は20.5分
- **13分**<br>9月の平均の待ち時間<br>4月は24分

1. **決めること**<br>B案での拡大と、初年度の費用690万円
2. **次の予定**<br>11月に手順書を確定、1月に職員研修、4月に6窓口で開始
3. **残る課題**<br>予約を使わない来庁者の待ち時間は、別に測る必要がある
