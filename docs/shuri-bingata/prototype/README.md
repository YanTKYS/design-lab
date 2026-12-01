# 御庭・型と彩の独立試作

[6画面の比較ハブ](https://yantkys.github.io/design-lab/experiments/mn/)から、同じ架空のさくら野市の申請を2案で操作できる。各画像は幅1280pxの実装画面。フォームは「入力例を入れる」を選んだ状態で撮影した。

| 画面 | M　御庭 | N　型と彩 |
| --- | --- | --- |
| 申請一覧 | [![御庭の申請一覧、幅1280px](images/m-list-1280.png)](images/m-list-1280.png)<br>[御庭の申請一覧を開く](https://yantkys.github.io/design-lab/experiments/mn/m-list.html) | [![型と彩の申請一覧、幅1280px](images/n-list-1280.png)](images/n-list-1280.png)<br>[型と彩の申請一覧を開く](https://yantkys.github.io/design-lab/experiments/mn/n-list.html) |
| 新規申請 | [![御庭の新規申請、幅1280px](images/m-form-1280.png)](images/m-form-1280.png)<br>[御庭の新規申請を開く](https://yantkys.github.io/design-lab/experiments/mn/m-form.html) | [![型と彩の新規申請、幅1280px](images/n-form-1280.png)](images/n-form-1280.png)<br>[型と彩の新規申請を開く](https://yantkys.github.io/design-lab/experiments/mn/n-form.html) |
| ダッシュボード | [![御庭のダッシュボード、幅1280px](images/m-dashboard-1280.png)](images/m-dashboard-1280.png)<br>[御庭のダッシュボードを開く](https://yantkys.github.io/design-lab/experiments/mn/m-dashboard.html) | [![型と彩のダッシュボード、幅1280px](images/n-dashboard-1280.png)](images/n-dashboard-1280.png)<br>[型と彩のダッシュボードを開く](https://yantkys.github.io/design-lab/experiments/mn/n-dashboard.html) |

## 静止画から操作に移した部分

- **一覧**　初期表示は「審査中」8件の先頭4件。開いている株式会社さくら野建設の処理期限は2026/10/29。Mは台帳の下で詳細を照合し、狭幅では該当位置に展開する。Nはソート順の位置でその一件を開く。詳細を閉じると同じ案件のボタンへ戻る。「条件を解除」で全71件を4件ずつたどれる。[375pxの御庭](images/m-list-375.png)・[375pxの型と彩](images/n-list-375.png)
- **新規申請**　空欄から始め、例を入れる操作を加えた。電話番号の任意表示、項目ごとの補足とエラーを読む余白を取り、確認画面の「修正」から該当項目へ戻れる。送信操作はメモリ上で完了表示までを試す。
- **集計**　期間・担当課の選択に合わせて指標、月別の棒、状態別・種別別の表を更新する。受付総数や内訳のリンクには期間・担当課と選んだグループ／状態／種別を渡す。0件の項目は件数のみを示す。Mは処理待ちを中央に置き、Nは処理待ちと完了の区分を指標と内訳で繰り返す。

色・形の由来と元の構図は[1件表示の原案](../README.md)と[3画面の静的モック](../three-screens/README.md)にある。

## 確認結果

Pagesと同じサブパスで配信し、Chromiumで両案の1280px幅・375px幅を操作した。

| 対象 | 確認できた結果 |
| --- | --- |
| 一覧 | 項目・方向の並べ替え、検索結果0件からの解除、全18ページの異なる受付番号71件を確認。2ページ目の途中の案件を開き、Escapeで閉じると元の行のボタンにフォーカスが戻った。 |
| 入力 | 空欄で確認へ進むと7項目のエラー。入力例に直して確認し、メールの「修正」で値を保った入力欄に戻って完了した。 |
| 集計 | 既定で71件／待ち19件／完了52件／73.2%。第2四半期・道路管理課は受付5件。両案で既定16リンク・変更後7リンクの移動先と件数が一致し、既定に戻す操作も確認した。0件の状態行を確認。共通データの選択肢には受付総数が0件になる組み合わせがないため、その画面は操作で再現していない。 |
| 表示 | 6画面とも両幅で横にはみ出さず、選択中・処理状態を文字で識別できた。フォームのエラー一覧から該当欄へのフォーカス移動を確認した。 |

既存ユニットテスト440件と、期間・担当課の引継ぎと詳細を閉じた後のフォーカスを確認する追加E2E 2件が成功。公開先の応答はマージ後のPages配信で確認する。
