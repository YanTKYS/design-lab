# デザイン比較ガイド

[README に戻る](../README.md)

各デザインの画面構成や操作表現を比較するときの資料です。[操作の詳細](usage.md)と合わせて使ってください。

## 比較の見方

同じ画面・データ・条件を左右に並べ、情報の探しやすさ、操作の見つけやすさ、入力補助やエラーの伝わり方を見比べます。「設計上の特徴」を開くと、各画面で意図した違いを確認できます。

- 一覧：情報密度、検索条件の配置、行の追いやすさ、詳細への移動と復帰を確認します。
- フォーム：ラベル・必須表示・補足の位置、エラーから修正への移動、確認と完了までの流れを確認します。
- ダッシュボード：主要指標と内訳の階層、集計条件の位置、グラフと文字情報の対応を確認します。

どのデザインから見比べるかは[デザイン選定ガイド](design-selection.md)、見比べるときの観点と記録の形式は [UI 品質レビュー観点](ui-quality-review.md)を参照してください。

8案は公開ドキュメントを参考にした比較用の独自実装、「糸の交点」「折本」（H′案）「二色刷り」（J案）「汀線」（K案）「標示盤」（L案）「御庭」（M案）「型と彩」（N案）の7案はこのサイト独自のデザインです。いずれも公式準拠やデザインシステムの優劣を示すものではありません。**視認性の好みと業務効率の評価は別**です。このサイトでの見比べを業務効率の測定結果や性能ランキングとして扱わず、採用を検討する業務の利用者・操作・端末に即した評価の材料として使ってください。

## デザインごとの特徴

| デザイン | 公式サイト（独自案は設計資料） | 一覧画面の特徴 | 入力フォームの特徴 | ダッシュボードの特徴 |
| --- | --- | --- | --- | --- |
| デジタル庁デザインシステム | <https://design.digital.go.jp/dads/> | 16px・行間1.7の本文、検索条件パネル、罫線つきの表、黄色＋黒のフォーカス。詳細は別ページ | 「※必須」「任意」をラベル横に明示、補足はラベル直下、エラーは欄の直下に「＊」付き＋通知バナー、ステップ表示 | 見出し付きセクションを 1 列で積み、数値は 48px の太字。縦棒は値を棒の上に直接表示し、積み上げ棒は模様＋ラベル＋数値＋割合で区別、すべてのグラフに表 |
| IBM Carbon Design System | <https://carbondesignsystem.com/> | 黒い UI シェル＋サイドナビ、ツールバー一体型のデータテーブル、行の展開で詳細 | 2 カラム、入力例は欄の中・補足は欄の下、任意のみ明示、欄内の警告アイコン、インライン通知、隙間なく並ぶボタンセット | 薄いタイルを 1px の隙間で敷き詰めた高密度。ツールバーにフィルター、ドーナツ＋凡例テーブル、小さな縦棒・横棒 |
| Microsoft Fluent 2 | <https://fluent2.microsoft.design/> | ブランド色ヘッダー＋ナビドロワー、カード面、コマンドバーとタブで絞り込み、右のドロワーで詳細 | カード内の 2 カラム、赤い「＊」、欄の下にアイコン付き検証メッセージ、MessageBar の「最初の項目へ」 | コマンドバー（フィルター・主要操作）＋指標カード。月別は折れ線、状態はアイコン付きの積み上げバー、定義は折りたたみ |
| GOV.UK Design System | <https://design-system.service.gov.uk/> | 19px の大きな文字、左側の絞り込み列、行の操作は「表示」リンク | 1 列、ラベル→ヒント→エラー→入力欄、任意のみ明示、エラーサマリーへフォーカス、「変更」リンク付きの回答確認 | 先頭の文章で要点を伝え、数値と説明を優先。グラフは月別の表内の棒だけ、ほかは見出し付きの表。左に絞り込み、末尾に「この数字の見方」 |
| U.S. Web Design System | <https://designsystem.digital.gov/> | 正当性バナー、セリフ体の見出し、ボタン一体型の検索欄、狭い幅では縦積みの表、モーダルで詳細 | 「＊は必須項目です」の注記、エラー項目の左の赤い帯、赤いアラート、分割式のステップインジケーター | 見出し＋説明の明確な階層、4 つのサマリーボックス、番号つきの横棒、「データを表で表示」のアコーディオン、出典と基準日 |
| Google Material Design 3 | <https://m3.material.io/> | 淡いトップバーとナビゲーションレール、検索バー・チェック付きフィルターチップ、密度を保った横スクロール表。詳細は中央ダイアログ | 手順・補足を分けた入力面、常時ラベル付きの Filled 型フィールド、赤い下線と理由、Filled / Outlined / Text の操作階層 | 条件を独立したパネルにまとめ、受付件数を大きいサーフェスで強調。月別の縦棒、状態のドーナツ＋文字の凡例、種別の横棒 |
| Meta Astryx | <https://astryx.atmeta.com/> | 上部バーのない左サイドナビ、表示件数・処理状態・並び順の事実の帯、罫線のない表、絞り込み中の警告バナーと表の下の内訳。詳細は右側のシート | 上部の横向きの進行表示、必須を標準にして「任意」だけを表示、項目名の下に補足、欄の下の赤い枠でエラーと理由 | 固定の条件帯の下に4つの同じ大きさの指標タイル。月別は無彩色の縦棒、種別は横棒、状態は積み上げ棒と内訳の表 |
| 糸の交点（独自の沖縄テーマ・仮称） | [設計と着想](okinawa-ui-study/README.md) | 濃藍の地に本文左の格子帯。受付番号→処理状態を先頭に固定し、その右に縦軸。詳細は選んだ行の直下に「項目名｜値」の軸で差し込む。狭い枠では行ごとにラベル付きで縦に読む | 「章｜項目名｜入力欄」の3本の軸、明朝の章見出しと二重罫、「必須」「任意」を縦線で添える。エラーサマリーへフォーカス | 「指標名→値→定義→一覧へ」の行型の指標、月を縦にたどる横棒、状態・種別の件数と割合の表 |
| 折本（独自デザイン・H′案・仮称） | [設計と着想](h-prime/README.md) | 生成りの地に葡萄色、明朝の表題。申請を縦組みの面として右から左へ8面ずつ並べ、「← 次の8件」「前の8件 →」で見開きを送る。選んだ面の葡萄色が下段の詳細へ続く。狭い枠では横組みの帯を上から積む | 見開きの右頁に申請者情報、左頁に手続きの内容（Tab も右頁→左頁）、章名は縦組み。確認事項は葡萄色の帯。エラーの一覧へフォーカス | 受付件数を右端の起点に左へ読む4面の指標、左から右への月別の縦棒、状態・種別の件数と割合と同じ尺度の細い棒。各指標から一覧へ |
| 二色刷り（独自デザイン・J案・仮称） | [設計と着想](design-exploration-3/README.md) | 生成りの紙に青の版。版ずれの大見出しと件数、点線罫の表。選んだ行は網点の地・左の青い帯・「表示中」の札で示し、詳細はその行の直下。狭い枠では行ごとに縦へ積み、列見出しが並べ替えの札になる | 左に章名（網点の下線）、右に2列の入力欄。ピンクの地の「必須」、エラーは青の反転札「エラー」と二重罫の太枠（ピンクは使わない）。エラーの一覧へフォーカス | 上下の青い罫の間に4指標（最初の指標の右上に網点）、青の縦棒にピンクの版ずれ、状態・種別の件数と割合と同じ尺度の細い棒。各指標から一覧へ |
| 汀線（独自デザイン・K案・仮称） | [設計と着想](design-exploration-4/README.md) | 淡い緑の面と曲線、表題の右に等高線の装飾。広い枠では選んだ行の淡い緑が右の詳細の面へ続き、詳細の左端を汀線の曲線で受ける。狭い枠では行ごとに縦へ積み、詳細はその行の直後 | 章ごとに淡い緑の章名の面と入力欄を汀線の曲線で分ける（曲線は章の高さに合わせて伸びる）。入力欄は2列、エラーの一覧へフォーカス | 淡い緑の帯の4指標、月別は点・縦の線・件数が実測で、滑らかな線と面は目安（単調な補間、0件は基準線）。状態・種別の件数と割合と同じ尺度の細い棒。各指標から一覧へ（0件はリンクにしない） |
| 標示盤（独自デザイン・L案・仮称） | [設計と着想](design-exploration-4/README.md) | 暗い緑黒の盤面。処理状態の6区画が件数をドット文字で点灯し、選んだ区画は琥珀・✓。選んだ行も琥珀で、詳細はその直下に左の琥珀の帯で開く。狭い枠では行ごとに縦へ積み、列見出しは並べ替えの札の列になる | 左の列に現在の手順（琥珀の地にドット文字）と、琥珀の縦の罫から枝分かれした章名。右に2列の入力欄。下段で「次の手順」と操作を点線でつなぐ。エラーの一覧へフォーカス | 4指標をドット文字の盤面で点灯（処理待ちは琥珀）。月別・申請種別は「1目盛り＝1件」の点灯と件数、処理状況は処理待ち／処理完了の区分で束ねる。各指標から一覧へ（0件はリンクにしない） |
| 御庭（独自デザイン・M案） | [設計と着想](shuri-bingata/three-screens/README.md) | 薄い罫の台帳。朱の柱で囲んだ一件の詳細に番号・申請者・期限を並べる | 左の章名と右の入力欄。確認操作を中央に配置 | 中央の処理待ちを受付・完了で挟む。完了件数の下に完了率 |
| 型と彩（独自デザイン・N案） | [設計と着想](shuri-bingata/three-screens/README.md) | 黄地の条件欄、花枝のある藍の詳細を選択位置で展開。狭幅では条件を折りたためる | 藍の進行欄と章ごとの色面、対角二隅を丸めた入力欄 | 4指標と待ち・完了の区分を色と文言で内訳へつなぐ |
| Plain | （HTML 標準） | ブラウザ標準の部品と最小限の CSS だけの基準線 | fieldset と label だけ。「（必須）」と「エラー：…」を文字で示す | グラフ・カードなし。見出しと表と文章だけで数値を示す |

各デザインの「設計上の特徴」は、画面上部の見出し部分から確認できます。一覧では情報密度やナビゲーション、フォームではラベルやエラー、ダッシュボードでは指標や集計条件の配置などを説明しています。

各デザインの書体が端末にない場合は、OS の日本語フォントで表示されます。書体の違いも含め、利用する端末で確認してください。

## Material 3 の比較実装

`material3` はデスクトップの業務画面を想定した独自実装です。公開ドキュメントの色の役割（Primary / Container / Surface）、選択インジケーター、Filled 型フィールド、ボタンの優先度を参考にしています。`@material/web`、Google Fonts、実行時 CDN は使いません。書体はローカルの Roboto・日本語フォントへフォールバックします。

一覧の表は狭い枠でもカード化せず、表の領域だけを横スクロールします。600px 未満ではナビゲーションをメニューで展開し、フォームは1列、ダッシュボードの条件は先頭へ移動します。詳細は Esc / Tab に対応したダイアログで、背後の操作を無効にし、閉じると元の行へ戻ります。

Material 3 を開く共有 URL の例は[使い方の URL 仕様](usage.md#url-で共有と復元)を参照してください。

参考にした公式公開ドキュメントと関連ガイド：

- [Material 3](https://m3.material.io/)（[Navigation rail](https://m3.material.io/components/navigation-rail/overview)、[Search](https://m3.material.io/components/search/overview)、[Dialogs](https://m3.material.io/components/dialogs/overview)）
- [Material Web の色の役割](https://github.com/material-components/material-web/blob/main/docs/theming/color.md)、[テキストフィールド](https://github.com/material-components/material-web/blob/main/docs/components/text-field.md)（実装の依存にはしていません）

## Astryx の比較実装

`astryx` も他のデザインと同じ**公開資料を参考にした HTML/CSS/JavaScript の独自実装**です。Astryx 公式の React コンポーネント（`@astryxdesign/core`）を導入・埋め込みするものではありません。

**この画面で、Astryx 公式コンポーネントの操作性・性能・アクセシビリティは評価できません。** Astryx は React 19 以上を前提とし、実際のコンポーネントは StyleX と専用の挙動（テーブルの列フィルターなど）を持ちます。ここで比較できるのは、公開資料から読み取れる画面構成と操作の階層（サイドナビだけのシェル、表を中心にしたページ、必須を標準とするフォーム、条件帯と指標タイルのダッシュボード）の違いだけです。公式の部品が必要になった場合は、同じリポジトリ内の独立した検証領域で扱い、この比較サイトの実装とは切り分けます。

参考にした要素と、実装で選んだ表現：

| 参照元 | この比較実装での表現 |
| --- | --- |
| Neutral テーマ（無彩色の面、黒の accent、淡い罫線、角丸 6 / 10 / 12px、基準 14px、`--color-*` の状態色） | 白の面と薄いグレーの背景、黒の主操作、選択項目の淡いグレー。状態は文字・アイコン付きの淡いバッジ |
| Table ページ（`table-page`）：事実は表の上、罫線なしの行＋ホバー、等幅数字、絞り込み中は警告バナー、空の結果とクリア | 表示件数などの事実の帯、罫線のない表、「条件をクリア」付きの警告バナーと空の結果、表の下の内訳 |
| シェル（`shell-side-nav`）：上部バーのない左サイドナビ | グループ見出し付きの左サイドナビのみ。狭い枠ではメニューで展開 |
| フォームウィザード（`form-wizard`）：上部の横向きの進行表示、1段階ずつ全幅 | 3段階の進行表示と、全幅の面に1段階ずつ表示 |
| フォームの必須表示（`FormLayout` の `defaultOptionality`）：標準でない項目にだけ表示 | 必須を標準にして「任意」だけを表示し、先頭で規則を明示。チェックボックスだけは個別に「必須」と表示 |
| ダッシュボード（`dashboard`）：全体で1つのフィルター帯、指標タイル→グラフ→表 | 固定の条件帯、4つの指標タイル、グラフ、処理状況の表 |

独自の判断として、入力欄の境界は非テキストのコントラスト 3:1 を確保するため、Neutral テーマの淡い境界ではなく濃いグレー（`#848484`）にしています。書体は Figtree を指定していますが読み込まず、端末にない場合はローカルの日本語フォントで表示します。`@astryxdesign/*`、Google Fonts、実行時 CDN は使いません。

参考にした公式の公開資料（GitHub の `main` ブランチ）：

- [Astryx 公式サイト](https://astryx.atmeta.com/)、[Storybook](https://astryx.atmeta.com/storybook/)、[リポジトリ](https://github.com/meta/astryx)（[README](https://github.com/meta/astryx/blob/main/README.md)、[`@astryxdesign/core`](https://github.com/meta/astryx/tree/main/packages/core)）
- Neutral テーマ：[`packages/themes/neutral`](https://github.com/meta/astryx/tree/main/packages/themes/neutral)（`neutralTheme.ts`、`neutral.spec.md`、`neutralPalettes.generated.ts`）
- テンプレート：[`table-page`](https://github.com/meta/astryx/tree/main/packages/cli/assets/templates/pages/table-page)、[`form-wizard`](https://github.com/meta/astryx/tree/main/packages/cli/assets/templates/pages/form-wizard)、[`dashboard`](https://github.com/meta/astryx/tree/main/packages/cli/assets/templates/pages/dashboard)、[`shell-side-nav`](https://github.com/meta/astryx/tree/main/packages/cli/assets/templates/pages/shell-side-nav)
- 部品の説明：[`Field`](https://github.com/meta/astryx/tree/main/packages/core/src/Field)、[`FormLayout`](https://github.com/meta/astryx/tree/main/packages/core/src/FormLayout)、[`Stepper`](https://github.com/meta/astryx/tree/main/packages/core/src/Stepper)、[`Banner`](https://github.com/meta/astryx/tree/main/packages/core/src/Banner)

## 糸の交点（独自の沖縄テーマ）

宮古上布の経糸・緯糸・十字絣に着想した独自案です（`okinawa-thread`）。格子帯と章の二重罫で画面を区切り、項目名と値の位置をそろえます。一覧では選択行の直下に詳細が開き、ボタンで閉じると元の行に戻ります。ダッシュボードは行型の指標と横棒で値を比べられます。明朝体が端末にない場合は章見出しもゴシックで表示されます。宮古上布の公式デザインや伝統工芸の再現、沖縄全域を代表する様式ではありません。文化的な着想と画面写真は[沖縄テーマの設計資料](okinawa-ui-study/README.md)にあります。

## 折本（独自デザイン・H′案）

「折本」（`h-prime`）は、一覧を8件ずつの見開きに区切り、右端から左へ読み進めます。並べ替えは項目のボタンで行い、同じボタンを押すと昇順と降順が切り替わります。検索・処理状態・並び順・引き継ぎ条件を変えると先頭の見開きに戻ります。見開き番号はペインごとの一時状態です。詳細を共有URLから開くと対象の申請を含む見開きが表示されます。

フォームは右頁の申請者情報から左頁の手続きへ進みます。ダッシュボードは右端の受付件数から左へ指標を読み、月別グラフは左から右へ月を追います。

比較サイトの画面写真　[申請一覧と詳細](h-prime/images/site-list-1280.png)・[新規申請](h-prime/images/site-form-1280.png)・[ダッシュボード](h-prime/images/site-dashboard-1280.png)・[左右比較（折本とデジタル庁）](h-prime/images/site-compare-1280.png)・[375px の3画面](h-prime/images/site-375.png)。

## 二色刷り（独自デザイン・J案）

「二色刷り」（`j-risograph`）は青と蛍光ピンクの版ずれと網点を使います。一覧では処理状態を記号と文字で、選択行を青い帯と「表示中」の札で示します。狭い枠では列見出しが並べ替えの札になります。フォームのエラーは青の反転札と二重罫で識別できます。

ダッシュボードの網点は先頭の指標内に収め、中間の幅では指標を2列2段にします。件数のある指標・内訳から、同じ条件の一覧へ移れます。

比較サイトの画面写真　[申請一覧と詳細](design-exploration-3/images/site-j-list-1280.png)・[新規申請](design-exploration-3/images/site-j-form-1280.png)・[ダッシュボード](design-exploration-3/images/site-j-dashboard-1280.png)・[左右比較（二色刷りとデジタル庁）](design-exploration-3/images/site-j-compare-1280.png)・[375px の3画面](design-exploration-3/images/site-j-375.png)。

## 汀線（独自デザイン・K案）

「汀線」（`k-shoreline`）は、選択した申請と詳細を淡緑の面で結びます。1000px以上のペインでは詳細の列を右に確保し、長い詳細は欄内でスクロールできます。760〜999pxでは表の選択行の直下、759px以下では縦積みの行の直後に詳細が開きます。

フォームでは章名と入力欄を曲線で区切ります。ダッシュボードの月別グラフでは点と件数が各月の実測値で、0件の点は基準線上にあります。淡い曲線と面は月ごとの推移を見やすくするためのものです。

比較サイトの画面写真　[申請一覧と詳細](design-exploration-4/images/site-k-list-1280.png)・[新規申請](design-exploration-4/images/site-k-form-1280.png)・[ダッシュボード](design-exploration-4/images/site-k-dashboard-1280.png)・[左右比較（汀線とデジタル庁）](design-exploration-4/images/site-k-compare-1280.png)・[375px の3画面](design-exploration-4/images/site-k-375.png)。

## 標示盤（独自デザイン・L案）

「標示盤」（`l-signage`）は、暗い盤面に5×7のドット数字で件数を表示します。一覧では処理状態の区画を選んで絞り込みます。選択中の区画は琥珀色・チェック・太字で示し、1桁の件数は左の桁を消灯します。フォームでは左側の手順数字と琥珀色の縦罫が、現在の手順と入力する章を示します。

ダッシュボードの月別・種別は1目盛りが1件で、実数を文字でも確認できます。処理待ちと処理完了の区分は指標・内訳表で共通です。0件の指標や状態には一覧へのリンクを表示しません。

比較サイトの画面写真　[申請一覧と詳細](design-exploration-4/images/site-l-list-1280.png)・[新規申請](design-exploration-4/images/site-l-form-1280.png)・[ダッシュボード](design-exploration-4/images/site-l-dashboard-1280.png)・[左右比較（標示盤とデジタル庁）](design-exploration-4/images/site-l-compare-1280.png)・[375px の3画面](design-exploration-4/images/site-l-375.png)。

## 御庭と型と彩の統合版

御庭と型と彩はどちらも4件ずつ一覧を表示します。共有URLで詳細を開くと該当ページが表示されます。ページを送ると詳細が閉じ、共有URLから詳細の指定も外れます。御庭は広いペインで台帳の下に、狭いペインで選択行の直後に詳細を表示します。型と彩はペイン幅を問わず選んだ位置で展開し、狭いペインでは検索条件を折りたためます。

| 比較画面 | 御庭 | 型と彩 |
| --- | --- | --- |
| 申請一覧 | [1280px](shuri-bingata/comparison/m-courtyard-list-1280.png) | [1280px](shuri-bingata/comparison/n-stencil-list-1280.png) |
| 新規申請 | [1280px](shuri-bingata/comparison/m-courtyard-form-1280.png) | [1280px](shuri-bingata/comparison/n-stencil-form-1280.png) |
| ダッシュボード | [1280px](shuri-bingata/comparison/m-courtyard-dashboard-1280.png) | [1280px](shuri-bingata/comparison/n-stencil-dashboard-1280.png) |

[御庭の375px一覧](shuri-bingata/comparison/m-courtyard-list-375.png)・[型と彩の375px一覧](shuri-bingata/comparison/n-stencil-list-375.png)・[御庭と型と彩の左右比較](shuri-bingata/comparison/mn-compare.png)・[型と彩とデジタル庁の左右比較](shuri-bingata/comparison/n-dads-compare.png)

原案・独立試作・適用見本は[研究資産の索引](research-index.md)、デザインを追加・変更する手順は[開発資料](development.md#デザインを追加する)を参照してください。
