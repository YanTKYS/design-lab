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

/* 意匠「山並み」：全スライド共通の背景画像1枚の上に、白い紙を置いて読ませる
   背景は沖縄文様集 v0.4.0 の ridges（淡色・16:9）を 1280×720 の PNG にしたもの。CC0 1.0 */
/*!
素材の利用条件: 次の図案は CC0 1.0 です（上の MIT License の対象外）。 https://creativecommons.org/publicdomain/zero/1.0/
- ridges（島の山並み）: 沖縄文様集 v0.4.0 https://github.com/YanTKYS/okinawa-patterns/tree/v0.4.0
*/
section { padding: 44px 64px 60px; background-color: #fffaf1; color: #20382f; font: 24px/1.6 'BIZ UDPGothic', 'BIZ UDPゴシック', 'Yu Gothic', Meiryo, 'Hiragino Sans', sans-serif; }
section h2 { font-size: 37px; line-height: 1.35; color: #1d4a3a; }
section > p { font-size: 20px; color: #20382f; }
section footer { left: 64px; bottom: 22px; color: #20382f; }
section::after { right: 64px; bottom: 22px; color: #1d4a3a; font-weight: 700; }

section.cover { display: block; padding: 116px 88px 0; }
section.cover h1 { font-size: 72px; line-height: 1.3; color: #1d4a3a; }
section.cover h1 + p { margin-top: 14px; font-size: 32px; color: #20382f; }
section.cover p:last-of-type { margin-top: 34px; font-size: 24px; line-height: 1.7; }
section.cover footer { left: 88px; }

section.points { row-gap: 14px; }
section.points > p { font-size: 24px; }
section.points ol { margin-top: 10px; padding: 0 36px; border-radius: 20px; background: #fff; }
section.points li { grid-template-columns: 88px 1fr; height: 142px; padding: 26px 0 0; border-top: 2px solid #dcebdf; line-height: 1.7; }
section.points li:first-child { border-top: 0; }
section.points li::before { content: var(--n); grid-row: 1 / 3; margin-top: 14px; width: 60px; height: 60px; border-radius: 30px; background: #2f6b54; color: #fff; font-size: 30px; font-weight: 700; line-height: 60px; text-align: center; }
section.points li strong { font-size: 29px; color: #1d4a3a; }

section.table { row-gap: 20px; }
section.table table { background: #fff; border-radius: 20px; line-height: 1.4; }
section.table :is(th, td) { padding: 15px 18px; border-top: 2px solid #dcebdf; }
section.table :is(th, td):first-child { width: 540px; padding-left: 32px; }
section.table :is(th, td):last-child { padding-right: 32px; }
section.table th { border-top: 0; color: #1d4a3a; }
section.table td:nth-child(5) { font-size: 27px; font-weight: 700; color: #1d4a3a; }
section.table tbody tr:last-child td { border-top: 3px solid #2f6b54; }

section.chart { row-gap: 20px; }
section.chart .bars { display: grid; grid-template-rows: repeat(6, 1fr); height: 450px; padding: 50px 36px 14px; border-radius: 20px; background: #fff; }
section.chart .bars div { position: relative; display: grid; grid-template-columns: 84px 1fr; align-items: center; }
section.chart .bars i { width: calc(var(--v) * 36px); height: 38px; border-radius: 0 19px 19px 0; background: #689b7c; }
section.chart .bars b { position: absolute; z-index: 1; padding: 4px 8px 4px 0; background: #fff; left: calc(98px + var(--v) * 36px); font-size: 29px; line-height: 1.2; }
section.chart .bars div:nth-child(6) i { background: #2f6b54; }
section.chart .bars div:nth-child(6) b { font-size: 36px; color: #1d4a3a; }
section.chart .goal { position: absolute; left: calc(120px + var(--goal) * 36px); top: 18px; bottom: 14px; width: 0; border-left: 3px dashed #a4472a; }
section.chart .goal span { position: absolute; left: 12px; top: -8px; white-space: nowrap; font-size: 21px; font-weight: 700; color: #a4472a; }

section.compare { grid-template: auto auto 1fr / 1fr 1fr; column-gap: 28px; }
section.compare h2 { grid-area: 1 / 1 / 2 / 3; margin-bottom: 26px; }
section.compare h3 { padding: 18px 32px 10px; border-radius: 20px 20px 0 0; background: #fff; font-size: 29px; line-height: 1.5; color: #1d4a3a; }
section.compare h3:nth-of-type(1) { grid-area: 2 / 1; }
section.compare h3:nth-of-type(2) { grid-area: 2 / 2; background: #2f6b54; color: #fff; padding: 14px 32px; }
section.compare ul { height: 408px; padding: 4px 32px; border-radius: 0 0 20px 20px; background: #fff; }
section.compare ul:nth-of-type(1) { grid-area: 3 / 1; }
section.compare ul:nth-of-type(2) { grid-area: 3 / 2; }
section.compare li { display: grid; grid-template-columns: 78px 1fr; align-items: center; height: 100px; border-top: 2px solid #dcebdf; line-height: 1.45; }
section.compare ul:nth-of-type(2) li:first-child { border-top-color: #fff; }
section.compare li strong { color: #1d4a3a; }

section.summary { grid-template: auto 1fr / 1fr 400px; column-gap: 28px; }
section.summary h2 { grid-area: 1 / 1 / 2 / 3; margin-bottom: 26px; }
section.summary ul { grid-area: 2 / 2; }
section.summary ul li { height: 222px; padding: 24px 32px 0; border-radius: 20px; background: #2f6b54; color: #fff; font-size: 21px; line-height: 1.5; }
section.summary ul li + li { margin-top: 24px; }
section.summary ul strong { display: block; font-size: 64px; line-height: 1.3; }
section.summary ol { grid-area: 2 / 1; height: 468px; padding: 0 36px; border-radius: 20px; background: #fff; }
section.summary ol li { height: 156px; padding: 28px 0 0; border-top: 2px solid #dcebdf; line-height: 1.7; }
section.summary ol li:first-child { border-top: 0; }
section.summary ol strong { font-size: 28px; color: #1d4a3a; }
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
