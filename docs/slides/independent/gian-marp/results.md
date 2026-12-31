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

# 雨水ます巡回の実績

2027年度上期　定例巡回の2期比較

みなほ市 道路管理担当（架空）

---

## 要清掃率は5.0ポイント低下

| 指標 | 4〜6月 | 7〜9月 | 差（後期 − 前期） |
| --- | ---: | ---: | ---: |
| 点検 | 246箇所 | 260箇所 | +14箇所 |
| 要清掃 | 53箇所 | 43箇所 | −10箇所 |
| 要清掃率 | 21.5% | 16.5% | −5.0ポイント |

要清掃率は各期の要清掃箇所数÷点検完了箇所数。割合・ポイント差は小数第1位に四捨五入。差は丸める前の率から計算。

---

## 要清掃率は21.5%から16.5%へ

<ol class="bars" start="25" type="%">
<li value="21.5"><b>4〜6月</b></li>
<li value="16.5" class="now"><b>7〜9月</b></li>
</ol>

2027年度上期。同じ12区画を比較。棒は小数第1位に丸めた各期の要清掃率。

---

<!-- _class: dense -->

## 区画別の点検と要清掃（1/2）

| 区画 | 4〜6月 点検 | 4〜6月 要清掃 | 7〜9月 点検 | 7〜9月 要清掃 |
| --- | ---: | ---: | ---: | ---: |
| A01 | 24 | 6 | 26 | 5 |
| A02 | 20 | 4 | 21 | 3 |
| A03 | 18 | 3 | 19 | 3 |
| A04 | 22 | 5 | 23 | 4 |
| A05 | 17 | 4 | 18 | 3 |
| A06 | 21 | 4 | 22 | 4 |

単位は箇所。要清掃は点検時の判定。2027年度、架空のみなほ市の定例巡回。

---

<!-- _class: dense -->

## 区画別の点検と要清掃（2/2）

| 区画 | 4〜6月 点検 | 4〜6月 要清掃 | 7〜9月 点検 | 7〜9月 要清掃 |
| --- | ---: | ---: | ---: | ---: |
| B01 | 26 | 7 | 27 | 5 |
| B02 | 16 | 3 | 18 | 2 |
| B03 | 19 | 4 | 20 | 3 |
| B04 | 23 | 5 | 24 | 4 |
| B05 | 15 | 2 | 16 | 2 |
| B06 | 25 | 6 | 26 | 5 |
| **全12区画計** | 246 | 53 | 260 | 43 |

単位は箇所。要清掃は清掃の完了数と別。両期に同じ箇所が含まれることがある。

---

<!-- _class: summary -->

## 巡回順変更の効果は未確認

### 変更したこと

2027年7月に巡回順を変更した。

### 比較できていないこと

両期で降雨と落ち葉の量を比較していない。要清掃率の低下を巡回順変更の効果とは判断できない。

### 今後の検討

次回は降雨量と落ち葉の量も記録する案を検討中。実施は未決定。
