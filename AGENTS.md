# 作業の規則

## 公開ページ（`site/` の HTML）

- 新しいページには、共通の favicon `site/assets/favicon.svg` をそのページからの相対パスで設定する。1ファイルで完結させるページには、同じ SVG を `data:image/svg+xml` で埋め込む。
- HTML を追加・変更したら、PR を作る前に `npm test` を実行する。favicon の設定漏れや参照切れはここで見つかる。CI だけに頼らない。
- 書き出した生成物などを例外にするときは、対象を狭く指定し、理由をテスト（`tests/unit/favicon.test.mjs`）と[開発資料](docs/development.md#公開ページの-favicon)に書く。
- favicon のために、共通の JavaScript・ビルド工程・Workflow を追加しない。
