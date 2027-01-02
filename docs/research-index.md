# 研究資産の索引

主要な比較と実験は[公開サイトのトップ](https://yantkys.github.io/design-lab/)から開けます。15デザインを同じデータ・条件で比較するには[業務画面の比較](https://yantkys.github.io/design-lab/compare/)を使います。登録済みの各デザインの操作と画面写真は[デザイン比較ガイド](comparison-guide.md)にあります。

GitHub Pages の公開対象は `site/` です。以下の「試作」はブラウザで操作でき、「設計資料」「画面写真」「検証記録」はGitHubで閲覧できます。資料中の「現行」「未登録」は、それぞれの作成時点での位置づけです。

## ユーティリティ型アプリ

[4題材×5案の比較](https://yantkys.github.io/design-lab/utilities/)で、ファイル変換、文章編集、図形配置、機能の探索を試せます。[研究記録](utilities.md)に、選定した5案の得意・不得意、操作範囲と今後の検討項目をまとめています。

## スライド

[6場面×7案の比較](https://yantkys.github.io/design-lab/slides/)で、同じMarp原稿の見え方を見比べられます。[研究記録](slides/README.md)に、各案の用途、文字量の限界、PPTXに出したときの違い、実用化の候補をまとめています。

候補のうち「議案」「山並み」は、[実用テンプレートと Marp 用 Skill の試作](slides/practical.md)に進めました。

## 書体

[欧文装飾書体3案の試作](type-study/README.md)で、花ブロック・型染め・石垣に着想を得た大文字と数字の書体を作り、読みやすさと書体ファイルとしての品質を確かめました。原稿と TTF は OFL 1.1 です。

続けて[かなの試作](type-study/kana/README.md)で、ひらがな12字とカタカナ12字を3案に足し、意匠との相性と欧文との混植を比べました。

相性のよかった花ブロックのカタカナと琉球ステンシルのひらがなは、[濁音・小書きを含む82字](type-study/kana82/README.md)まで広げ、短い題名を組めるかを確かめました。

[書体と文様のプレイグラウンド](https://yantkys.github.io/design-lab/experiments/type-playground/)では、試作した書体を沖縄の文様・背景・アイコンと組み合わせて題名を作れます。[検証の記録](type-study/playground/README.md)に、用途ごとの評価と素材の条件をまとめました。

試用で分かった不便を受けて、2書体に[両方のかなと基本の記号](type-study/kana-plus/README.md)をそろえ、プレイグラウンドにも反映しました。

## 図表

[白黒でも読める図表の実験](https://yantkys.github.io/design-lab/experiments/chart-hatching/)で、色と模様の塗り分けを比べられます。[研究記録](chart-hatching.md)に、模様が要る図と要らない図、描き方による印刷の違い、ダッシュボードの印刷の改善をまとめています。

## 光と影

[花ブロックの光と影](https://yantkys.github.io/design-lab/experiments/block-shadow/)では、太陽の位置と開口の形・厚みが床の光をどう変えるかを試せます。[研究記録](block-shadow/README.md)に、夏至の西壁を含む観察例と計算の検証をまとめました。

## 探索案と現在の採用状況

| 探索案 | 比較サイトでの扱い | 設計資料・試作 |
| --- | --- | --- |
| 琉球モダンの「静」「彩」 | 両案とも未登録。「彩」は独立した3画面を操作できる | [設計案](ryukyu-modern-concept.md)・[静と彩の画面比較](ryukyu-modern-visuals/README.md)・[彩の試作](https://yantkys.github.io/design-lab/experiments/ryukyu-modern/) |
| 沖縄テーマの案A「庇と通路」・案B「糸の交点」 | Aは未登録。Bを「糸の交点」として登録 | [A・Bの設計と比較](okinawa-ui-study/README.md)・[糸の交点の独立試作](https://yantkys.github.io/design-lab/experiments/okinawa-thread/) |
| C「素地と釉」・D「経路と停留所」 | 未登録。3画面の静的モックと設計資料 | [C・Dの比較](design-exploration/README.md) |
| E「仕次ぎ」・F「透かし」・G「座と裏座」 | 未登録。各案の代表画面とC〜Gの比較 | [E・F・Gの探索](design-exploration-2/README.md) |
| H「縦組みの台帳」・I「色面」・J「二色刷り」 | Hの原案とIは未登録。Hを改良したH′「折本」と、J「二色刷り」を登録 | [H・I・Jの一覧原案](design-exploration-3/README.md)・[H′の設計](h-prime/README.md) |
| K「汀線」・L「標示盤」 | 両案を登録。Lのフォームは手順表示と章の接続を見直した改良案を採用 | [K・Lの一覧原案](design-exploration-4/README.md)・[Lのフォーム再設計](l-form-study/README.md) |
| M「御庭」・N「型と彩」 | 両案を登録。首里城と紅型を着想源に、一覧・新規申請・集計へ展開 | [1件表示の原案](shuri-bingata/README.md)・[発展案の3画面比較](shuri-bingata/three-screens/README.md)・[比較ハブ](https://yantkys.github.io/design-lab/experiments/mn/)・[実装画面と検証結果](shuri-bingata/prototype/README.md) |

## H′・J・K・Lの試作を見比べる

[4案×3画面の比較ハブ](https://yantkys.github.io/design-lab/experiments/hjkl/)から、各案の申請一覧・入力フォーム・ダッシュボードを開けます。12画面は採用前の操作を確かめるための独立試作です。左右比較や条件のURL共有は、冒頭の業務画面の比較で試せます。

- 原案の画面構成を横断して比べるには、[4案×3画面の画像一覧](cross-screen-comparison/README.md)と[ダッシュボードの原案比較](dashboard-comparison/README.md)を参照してください。
- 試作の操作・ソース・画面写真は、[申請一覧](list-prototypes/README.md)・[フォーム](form-comparison/README.md)・[ダッシュボード](dashboard-prototypes/README.md)にまとまっています。

## Skill作成時の適用見本と検証記録

[固定の適用見本](../examples/)には、7つの独自デザインを別の業務に適用した当時のHTML・素材・画面写真が残っています。各見本の `VERIFICATION.md` に確認手順と結果があります。[糸の交点の業務メモ](../examples/okinawa-thread-memo/VERIFICATION.md)・[折本の部屋予約](../examples/h-prime-room-booking/VERIFICATION.md)・[二色刷りの備品貸出](../examples/j-risograph-equipment-lending/VERIFICATION.md)・[汀線の照会進捗](../examples/k-shoreline-inquiry-tracker/VERIFICATION.md)・[標示盤の窓口呼び出し](../examples/l-signage-counter-queue/VERIFICATION.md)・[御庭の公用車点検台帳](../examples/m-courtyard-fleet-inspection/VERIFICATION.md)・[型と彩の市民講座の申込](../examples/n-stencil-workshop-registration/VERIFICATION.md)

現在配布しているSkillの正本・導入手順は [design-skills](https://github.com/YanTKYS/design-skills) にあります。個別の移転先は[旧skillsパスの案内](../skills/README.md)、design-labの変更履歴は[CHANGELOG](../CHANGELOG.md)を参照してください。
