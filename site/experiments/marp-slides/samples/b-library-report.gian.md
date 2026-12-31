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

# 市立図書館の上半期の実績

令和8年度（4月から9月）　教育委員会 報告資料

さくら野市立図書館
令和8年10月28日

---

<!-- _class: summary -->

## 貸出は143,000冊で、目標と前年度をどちらも上回った

| 143,000冊 | 140,000冊 | 136,500冊 |
| --- | --- | --- |
| 上半期の貸出 | 上半期の目標 | 前年度の同じ時期 |

### 増えたもの

児童書が前年度より4,550冊増えた。全体の増加6,500冊の7割に当たる。

### 減ったもの

文学が580冊減った。産業と総記も少し減った。

### 続いている課題

返却の遅れは月平均410件で、前年度の395件より多い。

---

## 貸出は7月と8月に増え、8月が29.3千冊で最も多い

<ol class="bars" start="30" type="千冊">
<li value="21.3"><b>4月</b></li>
<li value="22.2"><b>5月</b></li>
<li value="21.0"><b>6月</b></li>
<li value="26.5"><b>7月</b></li>
<li value="29.3" class="now"><b>8月</b></li>
<li value="22.7"><b>9月</b></li>
</ol>

月別の貸出冊数（令和8年度）。百冊未満を四捨五入した。

---

## 分類別の貸出（1/2）　自然科学が570冊増えた

| 分類 | 今年度 | 前年度 | 増減 |
| --- | ---: | ---: | ---: |
| 総記 | 2,860冊 | 2,910冊 | −50冊 |
| 哲学 | 4,290冊 | 4,150冊 | 140冊 |
| 歴史 | 9,870冊 | 9,540冊 | 330冊 |
| 社会科学 | 11,440冊 | 11,200冊 | 240冊 |
| 自然科学 | 8,580冊 | 8,010冊 | 570冊 |
| 技術 | 12,870冊 | 12,630冊 | 240冊 |

いずれも4月から9月の冊数。

---

## 分類別の貸出（2/2）　児童書が4,550冊増えた

| 分類 | 今年度 | 前年度 | 増減 |
| --- | ---: | ---: | ---: |
| 産業 | 4,290冊 | 4,380冊 | −90冊 |
| 芸術 | 10,010冊 | 9,860冊 | 150冊 |
| 言語 | 2,860冊 | 2,720冊 | 140冊 |
| 文学 | 34,320冊 | 34,900冊 | −580冊 |
| 児童書 | 35,750冊 | 31,200冊 | 4,550冊 |
| 雑誌・視聴覚 | 5,860冊 | 5,000冊 | 860冊 |
| **全12分類の合計** | **143,000冊** | **136,500冊** | **6,500冊** |

いずれも4月から9月の冊数。合計は（1/2）の6分類を含む。

---

## 夏の行事は4種類、26回で750人が参加した

| 行事 | 回数 | 参加者 |
| --- | ---: | ---: |
| 読み聞かせ | 12回 | 384人 |
| 工作教室 | 4回 | 96人 |
| 調べ学習の相談 | 8回 | 152人 |
| 夜の図書館 | 2回 | 118人 |
| **合計** | **26回** | **750人** |

---

## 児童書の増加と「夏の100冊」の棚の関係は、確かめていない

児童書の貸出が増えた7月と8月は、「夏の100冊」の棚を置いた時期と重なる。

ただし、**棚の効果かどうかは調べていない**。

---

<!-- _class: points -->

## 下半期は、蔵書点検の休館と受取場所の追加を予定している

### 11月

蔵書点検のため、5日間休館する。

### 1月

予約した本の受取を、2か所の公民館でも始める予定。
