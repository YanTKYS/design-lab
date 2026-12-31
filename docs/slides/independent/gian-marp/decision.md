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

<!-- _class: points -->

## B案の試行準備に進むか

### 判断してほしいこと

事務局はB案を提案。2027年6月18日までに情報管理担当の確認と、圏外2か所での紙運用テストを終えることが条件。

### 試すこと

点検写真と記録を同じ施設番号で引く手順を、雨水貯留施設8か所・点検担当4名で試す。期間の候補は2027年7〜9月。

### 予算枠

試行枠は税込30万円。B案の3か月分の税込見積は24万円。

---

## AとBが試行枠に収まる

| 観点 | A　紙＋共有フォルダー | **B　既存タブレット＋フォーム** | C　専用アプリ |
| --- | --- | --- | --- |
| 初期／月額 | 4万円／1万円 | 12万円／4万円 | 24万円／5万円 |
| 総額 | 7万円 | 24万円 | 39万円 |
| 現地の記録 | 紙に記録 | 通信可なら写真と記録を同時登録 | 圏外入力可との事業者説明 |
| 帰庁後 | 既存端末で転記。写真整理・転記を評価 | 圏外2か所の紙を転記。自動同期なし | 帰庁後に同期可との説明。自治体端末は未検証 |

税込。3か月の総額は初期費用＋月額×3。出典：架空のみなほ市 環境施設担当の説明用資料。

---

<!-- _class: summary -->

## 条件がそろわなければAを再検討

### 6月18日までの確認

情報管理担当の確認と圏外2か所での紙運用テスト。片方でも完了しなければAを再検討する。Cは比較に残す。

### 今回の判断の範囲

契約・全施設への展開・年間予算は未決定で、今回の判断には含めない。

### 試行した場合の報告

転記・整理の時間、記録の漏れ、現場の入力可否を記録し、2027年10月に報告。現時点で時間短縮・漏れの減少は未確認。
