# Design Lab — デザインの比較・研究・実験

画面や資料のデザインを、同じ内容で見比べたり、自分で選んで試したりできる静的サイトです。ほかのプロジェクトでデザインを検討するときの参考資料として使えます。

**[公開サイトを開く](https://yantkys.github.io/design-lab/)**

| 入口 | できること |
| --- | --- |
| **デザイン比較** | |
| [業務画面の比較](https://yantkys.github.io/design-lab/compare/) | 架空の申請管理システムの3画面を15デザインで操作する |
| [ユーティリティ比較](https://yantkys.github.io/design-lab/utilities/) | PDF変換（模擬）・Markdownエディタ・図形キャンバス・ツール集を5デザインで試す |
| [スライド比較](https://yantkys.github.io/design-lab/slides/) | 同じMarp原稿の資料を7案で見比べる |
| **デザイン実験室** | |
| [沖縄の書体と文様を試す](https://yantkys.github.io/design-lab/experiments/type-playground/) | 試作した装飾書体に文様・背景・アイコンを合わせて題名を作り、PNGで保存する |
| [デザインの好みを探る](https://yantkys.github.io/design-lab/experiments/design-preference/) | 見本の選択から、AIに渡す指示文（Markdown）と選択記録（JSON）を作る |
| [白黒でも読める図表を試す](https://yantkys.github.io/design-lab/experiments/chart-hatching/) | 色と模様の塗り分けを、画面とA4の印刷見本で比べる |
| [花ブロックの光と影](https://yantkys.github.io/design-lab/experiments/block-shadow/) | 那覇の季節と時刻を変え、開口を通って床に落ちる光を壁の厚み別に比べる |

自治体と申請のデータは架空です。

## 比較と実験の内容

### 業務画面の比較

架空の自治体向け「申請管理システム」の **3画面・15デザイン** を比較できます。

| 画面 | 試せること |
| --- | --- |
| 申請一覧 | 検索・絞り込み・並べ替え・詳細表示 |
| 入力フォーム | 入力補助・エラー表示・入力→確認→完了 |
| ダッシュボード | 条件別の指標・グラフ・内訳と、対応する申請一覧への移動 |

対応デザイン：デジタル庁デザインシステム、IBM Carbon、Microsoft Fluent 2、GOV.UK、U.S. Web Design System、Plain（HTML 標準）、Google Material Design 3、Meta Astryx、糸の交点（独自の沖縄テーマ）、折本（独自デザイン・H′案）、二色刷り（独自デザイン・J案）、汀線（独自デザイン・K案）、標示盤（独自デザイン・L案）、御庭（独自デザイン・M案）、型と彩（独自デザイン・N案）。

公開ドキュメントを参照した8案（HTML標準のPlainを含む）は比較用の独自実装です。糸の交点・折本・二色刷り・汀線・標示盤・御庭・型と彩の7案はこのサイトの独自案で、名称は仮称です。比較は公式準拠や優劣を示すものではありません。自治体と申請データは架空で、フォームの入力内容は送信・保存されません。

### ユーティリティ型アプリの比較研究

4題材を5案で試せます。左右を並べたまま操作して、作業領域やツールバー、状態表示の違いを確認できます。[選定理由と比較手順](docs/utilities.md)も参照してください。

### スライドの比較研究

表紙からまとめまでの6場面を、7つの意匠で見比べられます。[各案の用途と限界、編集方法](docs/slides/README.md)も参照してください。

### 沖縄の書体と文様のプレイグラウンド

試作した装飾書体で題名を組み、見え方を確かめられます。[使い方・評価・素材の条件](docs/type-study/playground/README.md)も参照してください。

### デザインの好みを探る（実験）

余白や角丸など5項目を選ぶと、別の画面をAIに依頼するときの指示文ができます。[使い方・限界・検証手順](docs/design-preference.md)も参照してください。

### 白黒でも読める図表（実験）

同じデータを4通りに塗り分け、白黒の印刷で区別できるかを比べられます。[分かったこと・印刷の改善・実機での確認手順](docs/chart-hatching.md)も参照してください。

### 花ブロックの光と影（実験）

円・十字・四角の穴を通る光を、厚みなしと100 mmの壁で見比べます。[単体HTML](site/experiments/block-shadow/index.html)を保存して開くこともできます。[研究記録](docs/block-shadow/README.md)に季節ごとの図、太陽位置と投影の検証、限界をまとめました。

## 業務画面の比較を使う

1. 「画面」で申請一覧・入力フォーム・ダッシュボードを選びます。
2. 単独表示でデザインを切り替えるか、「左右比較」で2つを並べます。「入れ替え」で左右を交換できます。
3. 「表示幅」で狭い枠やデスクトップ幅の見え方を確認します。
4. 「URLをコピー」で比較条件を共有します。フォーム入力は共有されません（一覧の検索語は URL に含まれます）。

以前の共有URL（`https://yantkys.github.io/design-lab/?design=…` など）も、そのまま使えます。

## 詳細ドキュメント

| 目的 | 参照先 |
| --- | --- |
| 画面を操作し、条件を共有する | [使い方・共有URL・集計仕様](docs/usage.md) |
| 同じ画面で15案の違いを見る | [デザイン比較ガイド](docs/comparison-guide.md) |
| 自分の業務に合う候補を絞り、操作を評価する | [デザイン選定ガイド](docs/design-selection.md)・[UI品質レビュー観点](docs/ui-quality-review.md) |
| 独自デザインを別のアプリに適用する | [配布中のAgent Skillと導入方法（design-skills）](https://github.com/YanTKYS/design-skills)・[旧skillsパスの案内](skills/README.md) |
| 原案・独立試作・固定の適用見本・検証記録を探す | [研究資産の索引](docs/research-index.md) |
| 比較サイトを保守・拡張する | [開発・テスト・公開手順](docs/development.md)・[変更履歴](CHANGELOG.md) |
| 利用・再配布の条件 | [ライセンス](#ライセンス)（[LICENSE](LICENSE)） |

## ローカルで動かす

Node.js 20 以上と npm を使い、リポジトリのルートで実行します。

```sh
npm ci
npm start    # 開発用サーバーを起動
npm test     # 別のターミナルでユニットテストを実行
```

ブラウザで `http://localhost:4173/design-lab/` を開きます。

## ライセンス

- このリポジトリの**自作と確認できている部分**は [MIT License](LICENSE)（Copyright (c) 2026 YanTKYS）です。利用・改変・再配布・販売ができます。著作権表示と許諾文（`LICENSE` の全文）を残してください。無保証です。対象は次のとおりです。
  - 比較サイトの実装（`site/`。自作の `site/assets/img/k-shore.svg` と `site/experiments/mn/` の `courtyard.svg`・`flower.svg`、トップページの図版 `site/assets/img/portal/` を含む。下の対象外を除く。図版に写っている CC0 の素材は CC0 のまま）
  - 文書（`README.md`・`CHANGELOG.md`・`docs/` と `examples/` の Markdown）・テスト・設定、`examples/` の HTML・CSS・JavaScript
  - 自作と確認できた画像：`docs/portal/`、`docs/chart-hatching/`、`docs/slides/images/`、`docs/slides/independent/` の3点（`comparison.png`・`background-check.png`・`replacement-background.png`）、`docs/type-study/` の `images/`・`kana/images/`・`kana82/images/`・`kana-plus/images/`・`playground/images/`。design-skills で MIT として配布しているものと同じ4つの SVG（`thread-pattern.svg`・`k-shore.svg`・`courtyard.svg`・`flower.svg`。`site/` と `examples/` にある）。画面に写っている CC0 の素材は CC0 のまま
- **今回の許諾の対象外**（権利の確認がすんでいないもの、または外部の権利者の条件のままのもの）：
  - `site/slides/decks/` に組み込んだ沖縄文様集と沖縄・糸満アイコンの素材（CC0 1.0 のまま。[素材ID](docs/slides/README.md#素材と利用条件)）と、書き出した HTML に入る Marp 由来の CSS とスクリプト（[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)）。
  - 山並みのスライドの背景（沖縄文様集の `ridges`。CC0 1.0 のまま。[参照元](docs/slides/practical.md#利用条件)）：`site/experiments/marp-slides/` の `background.png` と、画像を埋め込んだ山並みの原稿・HTML、`docs/slides/independent/yamanami-marp/` の原稿。同じフォルダーの `templates/` の HTML に入る Marp 由来の CSS とスクリプトも、上と同じ扱いです。
  - `site/experiments/type-playground/assets/` の文様3点とアイコン5点（沖縄文様集・沖縄・糸満アイコン。CC0 1.0 のまま）と、背景2点（沖縄文様集のスライド背景。MIT で、許諾文は[同じ場所の LICENSE.txt](site/experiments/type-playground/assets/backgrounds/LICENSE.txt)）。[素材IDと参照元](docs/type-study/playground/README.md#素材と利用条件)。
  - `docs/type-study/` の試作書体10点（TTF。欧文3点、かな24字を足した3点、かな82字に広げた2点、両方のかなと記号をそろえた2点）と、その文字の原稿（SVG と、字の形を決めるコード）。SIL Open Font License 1.1 です。`site/experiments/type-playground/assets/fonts/` の2点は、その複製です。汎用のコードと文書は MIT です（[対象と条件](docs/type-study/README.md#利用条件)）。
  - `docs/` と `examples/` の、上に挙げたもの以外の**画像**（画面写真・図。`.png`・`.webp`・`.svg`）。自作であることを個別に確認できていないため、確認がすむまで許諾の対象にしません。
  - デジタル庁デザインシステム、IBM Carbon、Microsoft Fluent 2、GOV.UK Design System、U.S. Web Design System、Google Material Design 3、Meta Astryx の**デザインシステムそのもの**（名称・商標・ロゴ・書体・公開しているコード・トークン・資料）。比較サイトの8案は、それらの公開資料を参考にした独自実装で、公式のものではなく、公式への準拠も示しません。この MIT の許諾はそれらに及びません。
  - 外部の資料へのリンク、資料から引用・参照した内容。
  - 外部の書体：CSS に名前を書いているだけで、ファイルは含みません（端末にあるものが使われます）。リポジトリに入っている書体は、上の試作10点とその複製だけです。
  - 開発に使うライブラリ（`package.json` の `@playwright/test` など）。このリポジトリには含まず、`npm ci` で取得します。それぞれの条件に従います。
- 公開値を参照して書いた2つの CSS（デジタル庁デザインシステム、Meta Astryx）の参照元は、どちらも MIT License です。その著作権表示と許諾文は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) に残しています。
- 公開サイト（GitHub Pages）にも、`LICENSE` と `THIRD_PARTY_NOTICES.md` を、サイトのルート（[LICENSE](https://yantkys.github.io/design-lab/LICENSE)・[THIRD_PARTY_NOTICES.md](https://yantkys.github.io/design-lab/THIRD_PARTY_NOTICES.md)）に置きます（公開の手順で追加）。
- 配布用の Agent Skill の正本は [design-skills](https://github.com/YanTKYS/design-skills)（MIT）です。そちらの許諾は変えていません。このリポジトリの `examples/` には、Skill を作ったときの固定の見本があり、同じ自作の素材を含みます。
- 自治体と申請のデータはすべて架空です。
