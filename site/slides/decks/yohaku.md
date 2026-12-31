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

/* 意匠「余白」：見出しを左の列に置き、右の広い面で1つのことだけを見せる */
section { grid-template-columns: 300px 1fr; column-gap: 72px; padding: 84px 88px 76px; background: #fff; color: #1c1c1a; font: 24px/1.75 'BIZ UDPGothic', 'BIZ UDPゴシック', 'Yu Gothic', Meiryo, 'Hiragino Sans', sans-serif; }
section h2 { grid-column: 1; grid-row: 1 / 9; font-size: 32px; font-weight: 400; line-height: 1.6; text-wrap: wrap; }
section > :not(h2, footer) { grid-column: 2; }
section > p { font-size: 20px; color: #5a5a55; }
section footer { left: 88px; bottom: 32px; color: #6a6a64; }
section::after { right: 88px; bottom: 32px; color: #1c1c1a; }

section.cover { display: block; padding: 292px 88px 0; }
section.cover h1 { font-size: 76px; font-weight: 400; line-height: 1.25; letter-spacing: .02em; }
section.cover h1 + p { margin-top: 26px; font-size: 28px; color: #1c1c1a; }
section.cover p:last-of-type { position: absolute; left: 88px; top: 84px; font-size: 22px; line-height: 1.7; color: #1c1c1a; }

section.points > p { font-size: 24px; color: #1c1c1a; }
section.points ol { margin-top: 44px; }
section.points li { padding: 0 0 32px; }
section.points li strong { font-size: 32px; line-height: 1.7; }

section.table table { margin-top: -8px; font-size: 22px; line-height: 1.45; }
section.table :is(th, td) { padding: 17px 2px 17px 14px; border-bottom: 1px solid #d4d4cf; white-space: nowrap; }
section.table :is(th, td):first-child { padding-left: 2px; width: 336px; white-space: normal; }
section.table th { padding-top: 2px; font-weight: 400; font-size: 20px; color: #5a5a55; }
section.table td:nth-child(4) { font-size: 30px; font-weight: 700; line-height: 1; color: #0d6248; }
section.table tbody tr:last-child td { border-bottom: 0; border-top: 2px solid #1c1c1a; }
section.table > p { margin-top: 18px; }

section.chart .bars { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); height: 456px; padding: 0 24px 48px 84px; border: 0; }
section.chart .bars div { position: relative; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; border-bottom: 1px solid #1c1c1a; }
section.chart .bars b { order: 1; z-index: 1; padding: 0 6px; background: #fff; font-size: 26px; font-weight: 400; line-height: 1.6; }
section.chart .bars i { order: 2; width: 6px; height: calc(var(--v) * 14px); background: #1c1c1a; }
section.chart .bars div span { position: absolute; bottom: -48px; color: #5a5a55; }
section.chart .bars div:nth-child(6) b { font-size: 56px; font-weight: 700; line-height: 1.3; color: #0d6248; }
section.chart .bars div:nth-child(6) i { width: 14px; background: #0d6248; }
section.chart .goal { position: absolute; left: 0; right: 24px; bottom: calc(48px + var(--goal) * 14px); height: 0; border-top: 1px dashed #5a5a55; }
section.chart .goal span { position: absolute; left: 0; bottom: 0; font-size: 20px; line-height: 1.6; color: #5a5a55; }
section.chart > p { margin-top: 20px; }

section.compare h3 { font-size: 32px; font-weight: 400; line-height: 1.5; }
section.compare h3:nth-of-type(2) { margin-top: 38px; font-weight: 700; color: #0d6248; }
section.compare ul { display: grid; grid-template-columns: 1fr 1fr; column-gap: 40px; margin-top: 12px; font-size: 22px; line-height: 1.5; }
section.compare li { display: flex; gap: 18px; padding: 12px 0; border-top: 1px solid #d4d4cf; min-height: 92px; }
section.compare li strong { flex: none; font-weight: 400; color: #5a5a55; }

section.summary ul { display: grid; grid-template-columns: 1fr 1fr; column-gap: 40px; margin-top: -22px; }
section.summary ul li { font-size: 20px; line-height: 1.6; color: #5a5a55; }
section.summary ul strong { display: block; font-size: 88px; line-height: 1.3; letter-spacing: -.02em; color: #0d6248; }
section.summary ol { margin-top: 32px; }
section.summary ol li { padding: 12px 0; border-top: 1px solid #d4d4cf; line-height: 1.6; }
</style>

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
