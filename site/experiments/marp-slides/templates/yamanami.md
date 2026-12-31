---
marp: true
theme: default
size: 16:9
paginate: true
footer: 架空の自治体・架空のデータによる見本
header: "　"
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

/* 意匠「山並み」：共通の背景1枚の上に、白い紙を置いて読ませる。
   紙は header（全角空白1字）で描く。背景を替えても、文字は必ず紙の上に載る */
/*!
素材の利用条件: 次の図案は CC0 1.0 です（上の MIT License の対象外）。 https://creativecommons.org/publicdomain/zero/1.0/
- ridges（島の山並み）: 沖縄文様集 v0.4.0 https://github.com/YanTKYS/okinawa-patterns/tree/v0.4.0
*/
section { padding: 46px 80px 92px; background-color: #fffaf1; color: #20382f; font: 26px/1.6 'BIZ UDPGothic', 'BIZ UDPゴシック', 'Yu Gothic', Meiryo, 'Hiragino Sans', sans-serif; }
section header { position: absolute; margin: 0; padding: 0; left: 36px; top: 28px; right: 36px; bottom: 40px; width: auto; height: auto; border-radius: 20px; background: rgba(255, 255, 255, .94); }
section h2 { margin-bottom: 18px; font-size: 34px; line-height: 1.35; color: #1d4a3a; }
section h3 { margin-top: 20px; font-size: 28px; color: #1d4a3a; }
section h2 + h3 { margin-top: 0; }
section h3 + * { margin-top: 4px; }
section footer, section::after { bottom: 52px; color: #20382f; }
section footer { left: 80px; }
section::after { right: 80px; font-weight: 700; }

section.cover { justify-content: flex-end; padding: 0 0 116px 84px; }
section.cover header { top: 280px; right: 300px; }
section.cover > :not(header, footer) { width: 840px; }
section.cover h1 { font-size: 50px; line-height: 1.35; color: #1d4a3a; }
section.cover h1 + p { margin-top: 8px; font-size: 26px; }
section.cover p + p { margin-top: 24px; font-size: 22px; }

section.part { justify-content: flex-end; padding: 0 0 116px 84px; }
section.part header { top: 400px; right: 300px; }
section.part > :not(header, footer) { width: 840px; }
section:is(.cover, .part)::after { right: 340px; }
section.part h2 { margin: 0; font-size: 42px; }
section.part h2 + p { margin-top: 10px; }

section > * + table, section > * + .bars { margin-top: 14px; }
section h2 + :is(table, .bars) { margin-top: 0; }
section:not(.summary) :is(table, .bars) ~ p { margin-top: 14px; font-size: 20px; }
section table { font-size: 24px; line-height: 1.45; }
section table :is(th, td) { padding: 11px 16px; border-top: 2px solid #dcebdf; vertical-align: middle; }
section table th { border-top: 0; background: #dcebdf; color: #1d4a3a; }
section table tr:has(td:first-child strong) td { border-top: 3px solid #2f6b54; }
section table:has(th:nth-child(2) strong) tr > :nth-child(2), section table:has(th:nth-child(3) strong) tr > :nth-child(3), section table:has(th:nth-child(4) strong) tr > :nth-child(4) { background: #eef6f0; }
section table th:has(strong) { background: #2f6b54 !important; color: #fff; }
section.dense table { font-size: 20px; line-height: 1.4; }
section.dense table :is(th, td) { padding: 6px 14px; }

section:is(.points, .summary) { grid-template-columns: 1fr; }
section:is(.points, .summary) > h3 { margin: 0; padding-top: 18px; border-top: 2px solid #dcebdf; line-height: 1.5; }
section:is(.points, .summary) > h3 + * { margin: 0; padding-bottom: 18px; }
section:is(.points, .summary) > h2 + p { margin-bottom: 14px; }
section.summary table { margin-bottom: 18px; }
section.summary table :is(th, td) { border: 0; background: #2f6b54; color: #fff; }
/* セルの余白は2px以上。0にすると PPTX で表が壊れる */
section.summary table th { padding: 12px 28px 2px; font-size: 46px; line-height: 1.3; }
section.summary table td { padding: 2px 28px 14px; font-size: 20px; }

section .bars li { height: 56px; }
section .bars li::before { top: 10px; height: 36px; border-radius: 6px; background: #689b7c; }
section .bars li::after { top: 10px; }
section .bars .now::before { background: #2f6b54; }
section .bars .goal::before { border: 2px solid #a4472a; background: #fff; }
section .bars .goal::after { color: #a4472a; }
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
