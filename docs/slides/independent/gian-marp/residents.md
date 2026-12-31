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

# ぽかぽか窓断熱助成

対象と申し込みの手順

みなほ市 環境支援窓口（架空の制度案内）

---

<!-- _class: points -->

## 窓1か所から申請できます

### 対象の世帯

申請時にみなほ市内の住宅に住む世帯。年度内に1世帯につき1回。

### 対象の工事

既存の窓への内窓の取り付け、または断熱ガラスへの交換。網戸の張り替え、カーテン、新築に伴う工事は対象外。

### 賃貸・管理組合のある住宅

賃貸では貸主の書面同意が必要。管理組合の承認が必要な住宅では、その承認も得てください。

---

<!-- _class: points -->

## 対象工事費の3分の1を助成

### 助成額

1,000円未満を切り捨て、1世帯あたり上限4万円。同じ工事に他の市の助成を重ねて使うことはできません。

### 工事を依頼する事業者

市の業者指定はありません。見積書と領収書を出せる事業者に依頼してください。

---

<!-- _class: points -->

## 申請は5月10日〜8月31日

### 2027年8月31日必着

市役所の環境支援窓口（平日9〜17時）または郵送。最終日の窓口は17時必着。郵送は到着日で判定します。

### 申請時に用意する書類

申請書、見積書の写し、工事前の窓の写真。賃貸の場合は貸主同意書も添えます。

### 受付の順序

不備のない書類が到着した順。予算に達した場合は早期終了します。受付は助成の確約ではありません。

---

<!-- _class: points -->

## 交付決定通知を受け取ってから着工

### 対象外になる着工

申請前、または申請後でも通知を受け取る前に着工した工事は対象外。

### 通知前にできること

見積の取得と、着工を伴わない現地調査は可能です。

### 工事の完了期限

2027年11月30日までに完了してください。

---

<!-- _class: points -->

## 工事後は早い方の期限までに報告

### 完了報告の期限

完了日から30日以内と2027年12月10日のうち早い方。窓口は平日9〜17時。郵送は期限日必着。

### 報告に必要な書類

完了報告書、領収書の写し、工事後の写真。

### 助成金の振込

提出書類を審査し、対象と確認した後に振り込みます。

---

<!-- _class: summary -->

## 問い合わせは環境支援窓口へ

### 窓口

みなほ市 環境支援窓口（平日9〜17時）

### 案内用の連絡先

mado@minaho.example は架空の問い合わせ先です。この資料の制度に実際に申し込むことはできません。
