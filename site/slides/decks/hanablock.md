---
marp: true
theme: default
size: 16:9
paginate: true
footer: 架空の自治体・架空のデータによる見本
backgroundImage: url("data:image/png;base64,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")
backgroundSize: cover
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

/* 意匠「花ブロック」：穴あきブロックの壁を表紙に、本文は同じ壁を左端に細く通す
   左端の帯は先頭の設定（backgroundImage）に置く。CSS の背景画像は PPTX に出ないため
   文様は沖縄文様集 v0.4.0 の breeze（原色）、印は沖縄アイコン v0.4.0 の hana-block（Solid、色のみ指定）。ともに CC0 1.0 */
/*!
素材の利用条件: 次の図案は CC0 1.0 です（上の MIT License の対象外）。 https://creativecommons.org/publicdomain/zero/1.0/
- breeze（花ブロックの風）: 沖縄文様集 v0.4.0 https://github.com/YanTKYS/okinawa-patterns/tree/v0.4.0
- hana-block（花ブロック）: 沖縄・糸満アイコン v0.4.0 https://github.com/YanTKYS/okinawa-icons/tree/v0.4.0
*/
section { padding: 42px 60px 64px 116px; background-color: #fffaf0; color: #3d2a22; font: 24px/1.6 'BIZ UDPGothic', 'BIZ UDPゴシック', 'Yu Gothic', Meiryo, 'Hiragino Sans', sans-serif; }
section h2 { font-size: 37px; line-height: 1.35; color: #8c3018; }
section > p { font-size: 20px; color: #6a5246; }
section footer { left: 116px; bottom: 24px; color: #6a5246; }
section::after { right: 60px; bottom: 24px; color: #8c3018; font-weight: 700; }

section.cover { display: block; padding: 0; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Ctitle%3E%E8%8A%B1%E3%83%96%E3%83%AD%E3%83%83%E3%82%AF%E3%81%AE%E9%A2%A8%3C/title%3E%3Crect x='0' y='0' width='80' height='80' fill='%23d95b3e'/%3E%3Cg transform='translate(40 40)'%3E%3Cg transform='rotate(0)'%3E%3Cpath d='M4 4 Q34 0 34 34 Q0 34 4 4' fill='%23fff7e4' stroke='none' stroke-width='1'/%3E%3Cpath d='M12 12 Q29 11 29 29 Q11 29 12 12' fill='%23d95b3e' stroke='none' stroke-width='1'/%3E%3C/g%3E%3Cg transform='rotate(90)'%3E%3Cpath d='M4 4 Q34 0 34 34 Q0 34 4 4' fill='%23fff7e4' stroke='none' stroke-width='1'/%3E%3Cpath d='M12 12 Q29 11 29 29 Q11 29 12 12' fill='%23d95b3e' stroke='none' stroke-width='1'/%3E%3C/g%3E%3Cg transform='rotate(180)'%3E%3Cpath d='M4 4 Q34 0 34 34 Q0 34 4 4' fill='%23fff7e4' stroke='none' stroke-width='1'/%3E%3Cpath d='M12 12 Q29 11 29 29 Q11 29 12 12' fill='%23d95b3e' stroke='none' stroke-width='1'/%3E%3C/g%3E%3Cg transform='rotate(270)'%3E%3Cpath d='M4 4 Q34 0 34 34 Q0 34 4 4' fill='%23fff7e4' stroke='none' stroke-width='1'/%3E%3Cpath d='M12 12 Q29 11 29 29 Q11 29 12 12' fill='%23d95b3e' stroke='none' stroke-width='1'/%3E%3C/g%3E%3Ccircle cx='0' cy='0' r='3' fill='%23f7b643'/%3E%3C/g%3E%3Ccircle cx='0' cy='0' r='5' fill='%23fff7e4'/%3E%3Ccircle cx='0' cy='80' r='5' fill='%23fff7e4'/%3E%3Ccircle cx='80' cy='0' r='5' fill='%23fff7e4'/%3E%3Ccircle cx='80' cy='80' r='5' fill='%23fff7e4'/%3E%3C/svg%3E") 0 0 / 160px 160px !important; }
section.cover::before { content: ''; position: absolute; left: 160px; top: 80px; width: 960px; height: 560px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='%23b8452a'%3E  %3Ctitle%3E%E8%8A%B1%E3%83%96%E3%83%AD%E3%83%83%E3%82%AF%3C/title%3E  %3Cpath fill-rule='evenodd' d='M3 2H21Q22 2 22 3V21Q22 22 21 22H3Q2 22 2 21V3Q2 2 3 2ZM5 5Q11 5 11 11Q5 11 5 5ZM19 5Q13 5 13 11Q19 11 19 5ZM5 19Q11 19 11 13Q5 13 5 19ZM19 19Q13 19 13 13Q19 13 19 19Z'/%3E%3C/svg%3E") 64px 56px / 72px 72px no-repeat, #fffaf0; }
section.cover h1 { position: absolute; left: 224px; top: 240px; width: 850px; font-size: 66px; line-height: 1.3; color: #8c3018; }
section.cover h1 + p { position: absolute; left: 224px; top: 344px; font-size: 30px; color: #3d2a22; }
section.cover p:last-of-type { position: absolute; left: 224px; top: 484px; width: 420px; font-size: 24px; color: #3d2a22; }
section.cover footer { left: 224px; bottom: 100px; }

section.points { row-gap: 14px; }
section.points > p { font-size: 25px; color: #3d2a22; }
section.points ol { display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 20px; border: 3px solid #b8452a; }
section.points li { height: 380px; padding: 0 28px; border-left: 3px solid #b8452a; background: #fff; line-height: 1.7; }
section.points li:first-child { border-left: 0; }
section.points li::before { content: var(--n); display: block; width: 64px; height: 64px; margin: 0 0 34px -28px; background: #b8452a; color: #fff; font-size: 36px; font-weight: 700; line-height: 64px; text-align: center; }
section.points li strong { margin-bottom: 12px; font-size: 29px; color: #8c3018; }

section.table { row-gap: 20px; }
section.table table { line-height: 1.4; }
section.table :is(th, td) { padding: 14px 18px; }
section.table :is(th, td):first-child { width: 500px; }
section.table th { background: #b8452a; color: #fff; }
section.table td { background: #fff; border-bottom: 3px solid #f3dcc8; }
section.table td:nth-child(4) { font-size: 27px; font-weight: 700; color: #8c3018; }
section.table tbody tr:last-child td { border-bottom: 0; background: #f3dcc8; }

section.chart { row-gap: 20px; }
section.chart .bars { display: grid; grid-template-rows: repeat(6, 1fr); height: 440px; padding-top: 38px; }
section.chart .bars div { display: grid; grid-template-columns: 90px 1fr; align-items: center; position: relative; }
section.chart .bars i { width: calc(var(--v) * 36px); height: 46px; background: #c67d5b; }
section.chart .bars b { position: absolute; z-index: 1; padding: 4px 8px 4px 0; background: #fffaf0; left: calc(106px + var(--v) * 36px); font-size: 30px; line-height: 1.2; }
section.chart .bars div:nth-child(6) i { background: #b8452a; }
section.chart .bars div:nth-child(6) b { font-size: 38px; color: #8c3018; }
section.chart .goal { position: absolute; left: calc(90px + var(--goal) * 36px); top: 8px; bottom: 0; width: 0; border-left: 3px dashed #3d2a22; }
section.chart .goal span { position: absolute; left: 12px; top: -10px; white-space: nowrap; font-size: 21px; font-weight: 700; color: #3d2a22; }

section.compare { grid-template: auto auto 1fr / 1fr 1fr; }
section.compare h2 { grid-area: 1 / 1 / 2 / 3; margin-bottom: 26px; }
section.compare h3 { padding: 13px 28px; border: 3px solid #b8452a; font-size: 28px; line-height: 1.5; background: #fff; color: #8c3018; }
section.compare h3:nth-of-type(1) { grid-area: 2 / 1; border-right: 0; }
section.compare h3:nth-of-type(2) { grid-area: 2 / 2; background: #b8452a; color: #fff; }
section.compare ul { height: 412px; padding: 10px 28px; border: 3px solid #b8452a; border-top: 0; background: #fff; }
section.compare ul:nth-of-type(1) { grid-area: 3 / 1; border-right: 0; }
section.compare ul:nth-of-type(2) { grid-area: 3 / 2; }
section.compare li { display: grid; grid-template-columns: 76px 1fr; align-items: center; height: 97px; border-top: 1px solid #e3b197; line-height: 1.45; }
section.compare li:first-child { border-top: 0; }
section.compare li strong { color: #8c3018; }

section.summary { grid-template: auto auto 1fr / 1fr; row-gap: 20px; }
section.summary ul { display: grid; grid-template-columns: 1fr 1fr; border: 3px solid #b8452a; background: #b8452a; }
section.summary ul li { padding: 10px 28px 14px; font-size: 21px; line-height: 1.4; color: #fff; }
section.summary ul li + li { border-left: 3px solid #fffaf0; }
section.summary ul strong { display: block; font-size: 60px; line-height: 1.25; }
section.summary ol li { height: 106px; padding: 12px 0 0; border-bottom: 2px solid #e3b197; line-height: 1.55; }
section.summary ol strong { font-size: 27px; color: #8c3018; }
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
