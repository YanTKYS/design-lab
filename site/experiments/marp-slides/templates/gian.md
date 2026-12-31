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

/* 骨組み（議案・山並み共通）。Marp標準テーマの余白と罫を外し、上から順に積む */
section { display: flex; flex-direction: column; justify-content: flex-start; box-sizing: border-box; overflow: hidden; word-break: auto-phrase; overflow-wrap: anywhere; line-break: strict; }
section :is(h1, h2, h3, p, ul, ol, li, table, thead, tbody, tr, th, td) { box-sizing: border-box; margin: 0; padding: 0; border: 0; background: none; color: inherit; font-size: inherit; line-height: inherit; letter-spacing: inherit; }
section > :not(header, footer) { position: relative; flex: none; }
section > ul { padding-left: 1.3em; }
section > ol { padding-left: 1.6em; }
section :is(ul, ol) :is(ul, ol) { padding-left: 1.2em; }
section li + li { margin-top: 8px; }
section > :is(p, ul, ol) + :is(p, ul, ol) { margin-top: 16px; }
section table :is(tr, th, td), section table tr:nth-child(2n) { border: 0; background: none; }
section table { display: table; width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
section th { font-weight: 700; text-align: left; }
section td[style*="right"] { white-space: nowrap; }
section footer, section::after { position: absolute; margin: 0; padding: 0; width: auto; height: auto; font-size: 16px; line-height: 1.4; background: none; }
/* 要点・まとめ：小見出しと説明の組を、上から並べる */
section:is(.points, .summary) { display: grid; align-content: start; }
section:is(.points, .summary) > :not(h3, h3 + *, header, footer) { grid-column: 1 / -1; }
/* 棒グラフ：棒の長さも右の数字も value の1か所から出す。start は右端の値、type は単位 */
section .bars { --max: attr(start type(<number>)); --unit: attr(type); padding: 0; list-style: none; font-variant-numeric: tabular-nums; }
section .bars li { position: relative; display: grid; align-items: center; margin: 0; }
section .bars b { width: 210px; font-weight: 400; line-height: 1.3; }
section .bars li::before { content: ''; position: absolute; box-sizing: border-box; left: 230px; }
section .bars li::after { content: attr(value) var(--unit); position: absolute; left: 230px; white-space: nowrap; font-weight: 700; line-height: 1.4; }
@supports (width: attr(value type(<length>))) {
  section .bars li::before { width: calc(attr(value type(<number>)) / var(--max) * 740px); }
  section .bars li::after { left: calc(244px + attr(value type(<number>)) / var(--max) * 740px); }
}

/* 意匠「議案」：罫線で項目をそろえ、紙で読み返せる密度にする */
section { padding: 40px 64px 64px; background: #fff; color: #1d2633; font: 24px/1.65 'BIZ UDPGothic', 'BIZ UDPゴシック', 'Yu Gothic', Meiryo, 'Hiragino Sans', sans-serif; }
section h2 { margin-bottom: 22px; padding-bottom: 12px; border-bottom: 3px solid #1f3a5f; font-size: 33px; line-height: 1.35; color: #1f3a5f; }
section h3 { margin-top: 20px; font-size: 25px; color: #1f3a5f; }
section h2 + h3 { margin-top: 0; }
section h3 + * { margin-top: 6px; }
section footer { left: 64px; bottom: 22px; color: #4a5666; }
section::after { right: 64px; bottom: 22px; color: #1f3a5f; font-weight: 700; }

section.cover { justify-content: center; padding: 0 96px 40px; }
section.cover h1 { padding: 40px 0 16px; border-top: 6px solid #1f3a5f; font-size: 54px; line-height: 1.35; color: #1f3a5f; }
section.cover h1 + p { padding-bottom: 36px; border-bottom: 2px solid #1f3a5f; font-size: 28px; }
section.cover p + p { margin-top: 36px; font-size: 24px; text-align: right; }
section.cover footer { left: 96px; }

section.part { justify-content: center; padding: 0 96px; }
section.part h2 { font-size: 44px; }

section > * + table, section > * + .bars { margin-top: 18px; }
section h2 + :is(table, .bars) { margin-top: 0; }
section:not(.summary) :is(table, .bars) ~ p { margin-top: 14px; font-size: 19px; color: #4a5666; }
section table { border-top: 2px solid #1f3a5f; border-bottom: 2px solid #1f3a5f; font-size: 22px; line-height: 1.45; }
section table :is(th, td) { padding: 13px 16px; border: 1px solid #b6c1ce; vertical-align: middle; }
section table th { background: #e6edf4; color: #1f3a5f; }
section table td { background: #fff; }
section table td:first-child { background: #f6f8fa; }
section table tr:has(td:first-child strong) td { border-top: 2px solid #1f3a5f; background: #e6edf4; }
section table:has(th:nth-child(2) strong) tr > :nth-child(2), section table:has(th:nth-child(3) strong) tr > :nth-child(3), section table:has(th:nth-child(4) strong) tr > :nth-child(4) { background: #eef3f8; }
section table th:has(strong) { background: #1f3a5f !important; color: #fff; }
section.dense table { font-size: 19px; line-height: 1.4; }
section.dense table :is(th, td) { padding: 6px 14px; }

section:is(.points, .summary) { grid-template-columns: 330px 1fr; }
section:is(.points, .summary) > h3 { margin: 0; padding: 20px 20px 20px 0; border-top: 1px solid #8796a8; font-size: 24px; line-height: 1.55; }
section:is(.points, .summary) > h3 + * { margin: 0; padding: 20px 0; border-top: 1px solid #8796a8; }
section:is(.points, .summary) > h2 + p { margin-bottom: 18px; }
section.summary table { margin-bottom: 26px; }
/* セルの余白は2px以上。0にすると PPTX で表が壊れる */
section.summary table th { padding: 12px 24px 2px; border-bottom: 0; font-size: 44px; line-height: 1.3; }
section.summary table td, section.summary table td:first-child { padding: 2px 24px 14px; border-top: 0; background: #e6edf4; font-size: 20px; }

section .bars { border-bottom: 1px solid #b6c1ce; }
section .bars li { height: 56px; border-top: 1px solid #b6c1ce; }
section .bars li::before { top: 12px; height: 32px; background: #7f93a9; }
section .bars li::after { top: 11px; }
section .bars .now::before { background: #1f3a5f; }
section .bars .goal::before { border: 2px solid #a63a1e; background: #fff; }
section .bars .goal::after { color: #a63a1e; }
</style>

<!-- _class: cover -->
<!-- _paginate: false -->

# 資料の題名を1〜2行で書く

副題（何の、いつの、どの段階の資料か）

作成した部署
令和○年○月○日

---

<!-- _class: points -->

## 見出しには、この1枚で伝える結論を書く

前置きが要るときだけ、見出しの下に1文で置く。

### 1　小見出しは短く

説明を1〜2文で書く。小見出しと説明の組は2〜4つ。番号は、順序や参照に使うときだけ付ける。

### 2　数字には単位と時点を付ける

何と比べた値かも書く。出典は、その数字を載せたページの注記に置く。

### 3　組は増減できる

不要な組は消し、必要なら同じ形で足す。4つを超えたらページを分ける。

---

## 文章で説明するページは、クラスを付けずに書く

経緯や条件のように、文のつながりで読ませたい内容に使う。段落は3つまでを目安にする。

- 箇条書きは、並列の事項を並べるときに使う
- 1項目は2行までにする。**強調**は1ページに1〜2か所

### 小見出しで区切る

話題が2つあるときは小見出しで分ける。3つ以上あるなら、ページを分ける。

---

## 表は、読み取ってほしいことを見出しに書く

| 区分 | 件数 | 前年度 | 増減 |
| --- | ---: | ---: | ---: |
| 区分A | 1,200件 | 1,000件 | 200件 |
| 区分B | 800件 | 850件 | −50件 |
| 区分C | 400件 | 400件 | 0件 |
| **合計** | **2,400件** | **2,250件** | **150件** |

集計の期間、対象、出典を書く。1列目を太字にした行は、合計の行として区切られる。行は合計を含めて7行まで。

---

<!-- _class: dense -->

## 行の多い表には dense を付け、10行を超えたらページを分ける

| 区分 | 4月 | 5月 | 6月 | 7月 | 8月 | 9月 | 計 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 項目1 | 10 | 11 | 12 | 13 | 14 | 15 | 75 |
| 項目2 | 20 | 21 | 22 | 23 | 24 | 25 | 135 |
| 項目3 | 30 | 31 | 32 | 33 | 34 | 35 | 195 |
| 項目4 | 10 | 10 | 10 | 10 | 10 | 10 | 60 |
| 項目5 | 20 | 20 | 20 | 20 | 20 | 20 | 120 |
| 項目6 | 30 | 30 | 30 | 30 | 30 | 30 | 180 |
| 項目7 | 5 | 5 | 5 | 5 | 5 | 5 | 30 |
| 項目8 | 6 | 6 | 6 | 6 | 6 | 6 | 36 |
| 項目9 | 7 | 7 | 7 | 7 | 7 | 7 | 42 |
| **計** | **138** | **141** | **144** | **147** | **150** | **153** | **873** |

分けた2枚目以降にも列の見出しを書き、題名の末尾に（1/2）（2/2）と付ける。

---

## グラフは、数字を1か所直せば棒の長さも変わる

<ol class="bars" start="30" type="分">
<li value="24"><b>4月</b></li>
<li value="19.5"><b>5月</b></li>
<li value="16"><b>6月</b></li>
<li value="13" class="now"><b>7月</b></li>
<li value="15" class="goal"><b>目標</b></li>
</ol>

value が値、start が棒の右端に当たる値、type が単位。now は注目する棒、goal は目標の棒。8本まで。

---

## 比べるときは表にし、勧める案の列見出しだけ太字にする

| | A案　一斉に行う | **B案　段階的に行う（推奨）** |
| --- | --- | --- |
| 時期 | 開始の時期 | 開始の時期 |
| 費用 | 金額と、含む範囲 | 金額と、含む範囲 |
| 利点 | 相手から見た利点 | 相手から見た利点 |
| 懸念 | 起こりうる問題 | 起こりうる問題 |

推奨と書くのは、資料の作成者がそう判断しているときだけにする。

---

<!-- _class: summary -->

## まとめには、決めてほしいことと次の予定を書く

| 13分 | 2,400件 |
| --- | --- |
| 主要な数字の意味と比較の相手 | 数字は2〜3個。なければこの表ごと消す |

### 決めてほしいこと

判断する人と、判断する内容を書く。元の資料にない決定は書かない。

### 次の予定

時期と、だれが何をするか。
