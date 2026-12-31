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

/* 意匠「折本」：縦組みの表題を右端に立て、右から左へ折り進める */
section { grid-template-columns: 1fr 172px; padding: 0; background: linear-gradient(90deg, transparent, rgba(57, 30, 55, .14)) 1080px 0 / 28px 100% no-repeat, linear-gradient(#e2d4dd, #e2d4dd) 100% 0 / 172px 100% no-repeat, #fbf8ee; color: #2e2430; font: 24px/1.7 'BIZ UDPGothic', 'BIZ UDPゴシック', 'Yu Gothic', Meiryo, 'Hiragino Sans', sans-serif; }
section :is(h1, h2, h3) { font-family: 'BIZ UDPMincho', 'BIZ UDP明朝 Medium', 'Yu Mincho', 'Hiragino Mincho ProN', serif; color: #391e37; writing-mode: vertical-rl; text-orientation: upright; }
section h2 { grid-area: 1 / 2 / 9 / 3; justify-self: center; align-self: start; height: 660px; padding-top: 48px; font-size: 34px; line-height: 1.6; text-wrap: wrap; }
section > p { font-size: 20px; color: #5d4a5a; }
section footer { left: 56px; bottom: 22px; color: #5d4a5a; }
section::after { right: 76px; bottom: 22px; width: 20px; text-align: center; color: #391e37; }

section.cover { display: block; background: linear-gradient(90deg, rgba(57, 30, 55, .1), transparent 36px) 320px 0 / 320px 100% no-repeat, linear-gradient(90deg, rgba(57, 30, 55, .1), transparent 36px) 640px 0 / 320px 100% no-repeat, linear-gradient(#542240, #542240) 100% 0 / 320px 100% no-repeat, #fbf8ee; }
section.cover h1 { position: absolute; right: 100px; top: 64px; height: 600px; font-size: 52px; line-height: 120px; letter-spacing: .06em; color: #fbf3f0; }
section.cover p { position: absolute; font-family: 'BIZ UDPMincho', 'BIZ UDP明朝 Medium', 'Yu Mincho', 'Hiragino Mincho ProN', serif; writing-mode: vertical-rl; text-orientation: upright; color: #2e2430; }
section.cover h1 + p { right: 440px; top: 92px; font-size: 32px; line-height: 80px; }
section.cover p:last-of-type { left: 112px; bottom: 92px; font-size: 26px; line-height: 48px; }

section.points { grid-template-columns: 1fr 104px 172px; }
section.points h2 { grid-area: 1 / 3; }
section.points > p { grid-area: 1 / 2; justify-self: center; height: 632px; padding-top: 56px; font: 24px/2 'BIZ UDPMincho', 'BIZ UDP明朝 Medium', 'Yu Mincho', 'Hiragino Mincho ProN', serif; writing-mode: vertical-rl; text-orientation: upright; color: #2e2430; }
section.points ol { grid-area: 1 / 1; height: 660px; writing-mode: vertical-rl; text-orientation: upright; }
section.points li { display: block; width: 33.33%; padding: 56px 58px 0 0; border-right: 1px solid #a38a9b; font: 27px/2 'BIZ UDPMincho', 'BIZ UDP明朝 Medium', 'Yu Mincho', 'Hiragino Mincho ProN', serif; }
section:is(.points, .summary) ol li br { display: inline; }
section.points li strong { font-size: 38px; line-height: 2; color: #542240; }

section.table { align-content: center; }
section.table table { margin-left: 56px; width: 1000px; line-height: 1.4; }
section.table :is(th, td) { padding: 18px 14px; border-bottom: 1px solid #baaaba; }
section.table :is(th, td):first-child { padding-left: 2px; width: 460px; }
section.table th { padding-top: 2px; border-bottom: 2px solid #542240; font-weight: 400; color: #5d4a5a; }
section.table td:nth-child(4) { font-weight: 700; font-size: 28px; color: #542240; }
section.table tbody tr:last-child td { border-bottom: 2px solid #542240; border-top: 2px solid #542240; }
section.table > p { margin: 22px 52px 0 56px; }

section.chart { align-content: center; }
section.chart .bars { display: grid; grid-template-columns: repeat(6, 1fr); margin: 0 52px 0 56px; height: 470px; padding: 0 0 46px 112px; }
section.chart .bars div { position: relative; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; border-bottom: 2px solid #542240; }
section.chart .bars b { order: 1; z-index: 1; padding: 0 8px; background: #fbf8ee; font: 700 32px/1.4 'BIZ UDPMincho', 'BIZ UDP明朝 Medium', 'Yu Mincho', 'Hiragino Mincho ProN', serif; }
section.chart .bars i { order: 2; width: 46px; height: calc(var(--v) * 15px); background: #a27f92; }
section.chart .bars div:nth-child(6) i { background: #542240; }
section.chart .bars div:nth-child(6) b { font-size: 48px; line-height: 1.3; color: #542240; }
section.chart .bars div span { position: absolute; bottom: -46px; }
section.chart .goal { position: absolute; left: 0; right: 0; bottom: calc(48px + var(--goal) * 15px); height: 0; border-top: 2px dashed #391e37; }
section.chart .goal span { position: absolute; left: 0; top: 4px; font-size: 21px; color: #391e37; }
section.chart > p { margin: 18px 52px 0 56px; }

section.compare { grid-template-rows: 330px 330px; grid-template-columns: 1fr 92px 36px 172px; }
section.compare h2 { grid-area: 1 / 4 / 3 / 5; }
section.compare h3 { grid-column: 2; display: flex; justify-content: center; align-items: center; margin-top: 40px; font-size: 26px; line-height: 40px; text-align: center; border: 1px solid #542240; border-left: 0; background: #fffdf6; }
section.compare h3:nth-of-type(2) { background: #542240; color: #fbf3f0; }
section.compare ul { grid-column: 1; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; margin: 40px 0 0 56px; border: 1px solid #542240; background: #fffdf6; }
section.compare :is(h3, ul):nth-of-type(1) { grid-row: 1; }
section.compare :is(h3, ul):nth-of-type(2) { grid-row: 2; }
section.compare li { display: grid; grid-template-columns: 72px 1fr; align-items: center; padding: 0 26px; line-height: 1.5; }
section.compare li:nth-child(n + 3) { border-top: 1px solid #baaaba; }
section.compare li:nth-child(even) { border-left: 1px solid #baaaba; }
section.compare li strong { color: #542240; }

section.summary { grid-template-columns: 340px 1fr 172px; background: linear-gradient(90deg, transparent, rgba(57, 30, 55, .14)) 1080px 0 / 28px 100% no-repeat, linear-gradient(#e2d4dd, #e2d4dd) 100% 0 / 172px 100% no-repeat, linear-gradient(#eee5e8, #eee5e8) 0 0 / 340px 100% no-repeat, #fbf8ee; }
section.summary h2 { grid-area: 1 / 3; }
section.summary ul { grid-area: 1 / 1; padding: 64px 28px 0 56px; }
section.summary ul li { height: 280px; font-size: 21px; line-height: 1.6; }
section.summary ul strong { display: block; font: 700 72px/1.3 'BIZ UDPMincho', 'BIZ UDP明朝 Medium', 'Yu Mincho', 'Hiragino Mincho ProN', serif; color: #542240; }
section.summary ol { grid-area: 1 / 2; height: 660px; writing-mode: vertical-rl; text-orientation: upright; }
section.summary ol li { display: block; width: 33.33%; padding: 56px 34px 0 0; border-right: 1px solid #a38a9b; font: 27px/2 'BIZ UDPMincho', 'BIZ UDP明朝 Medium', 'Yu Mincho', 'Hiragino Mincho ProN', serif; }
section.summary ol strong { font-size: 36px; line-height: 2; color: #542240; }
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
