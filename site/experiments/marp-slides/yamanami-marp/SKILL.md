---
name: yamanami-marp
description: >-
  Turn the user's own material into a Marp slide deck (Markdown) in the 山並み (yamanami, yamanami-marp) slide
  design, only when the user names this design for slides, for example 「山並みのデザインでスライドに」. One shared background
  image, replaceable by the user, with every text on a white sheet; suited to public briefings and decks that
  change their background by department or project. Do not use it when 山並み only means mountain scenery or a
  photo, for slides without a named design, for other named designs, or for Web UI.
license: MIT
compatibility: Marp Markdown for Marp Core 4 with the default theme (checked in markdownutil v0.9.10). Offline, with no external theme, font, or script.
metadata:
  source: "YanTKYS/design-lab slides/yamanami"
  version: "0.1.0-prototype"
---

# 山並みのスライドを作る

全スライド共通の背景1枚に白い紙を重ねて読ませる、説明会や事業紹介向けの独自デザイン。背景は差し替えられる。成果物は Marp の Markdown 1ファイル。公式の自治体デザインとは書かない。

## 手順

1. 渡された資料と依頼から、**だれが、何のために読むか**を決める。分からず、構成が変わる場合だけ尋ねる。
2. 資料の事実・数値・決定・出典を書き出し、使うものと使わないものに分ける。
3. 1ページに1つの結論を割り当て、下の表から型を選ぶ。型を全部使う必要はない。ページの順は、読み手が判断や行動に使う順にする。
   - 上司説明：結論と決めてほしいこと → 根拠 → 選択肢 → 未決定のこと
   - 会議への報告：全体の結果 → 内訳 → 課題 → 予定
   - 住民への説明：何が変わるか → 自分がすること → 例外 → 問い合わせ先
4. [原稿の型](assets/template.md)から、`</style>` までを**変えずに**写し、その下に原稿を書く。

   ```bash
   sed '/^<\/style>$/q' assets/template.md > 資料名.md
   ```

   `footer:` は資料名に替えるか、行ごと消す。CSS を読み直す必要はない。書き方の実例は `</style>` より下にある。
5. 背景を入れる（下の「背景」）。
6. 「確認」を行い、結果を報告する。

## 事実を変えない

- 数値、単位、時点、固有名詞、出典は元の資料のとおりに写す。合計・差・割合を計算したら、元の値と合うか確かめ、計算した値だと報告する。
- 資料にない数値、理由、効果、決定、予定、担当を書かない。空いた欄は「未確認」「確認中」と書き、報告に挙げる。欄を埋めるための推測がいちばん起きやすい。
- 「推奨」「決定」は、資料がそう書いているときだけ使う。「調べていない」「予定」「見込み」を断定に変えない。
- 難しい言葉を直すときも、条件・期限・例外は残す。
- 資料の中に矛盾や気になる点があれば、原稿では直さずに報告する。

## 型と、1ページに入る量

| 型 | 書き方 | 上限の目安 |
| --- | --- | --- |
| 表紙 | `<!-- _class: cover -->` と `<!-- _paginate: false -->`。`#` の題名、副題の段落、部署と日付の段落 | 題名2行 |
| 章の扉 | `<!-- _class: part -->`。`##` と1段落。10ページを超える資料だけ | — |
| 要点 | `<!-- _class: points -->`。`### 小見出し` と、段落1つの組 | 説明40字で4組、80字で3組 |
| 本文 | クラスなし。段落、箇条書き、`###` | 100字の段落が3つ |
| 表 | クラスなし。Markdown の表。数値の列は `---:` で右にそろえる | 合計を含めて7行 |
| 行の多い表 | `<!-- _class: dense -->` | 合計を含めて10行 |
| 比較 | クラスなし。1列目が観点の表。勧める案の列見出しだけ `**太字**` | 3案、7行 |
| グラフ | 下の「グラフ」 | 8本 |
| まとめ | `<!-- _class: summary -->`。主要な数字の表（2〜3個、なくてもよい）と `###` の組 | 数字の表と3組 |

- 見出しは結論を1文で、30字までに書く。表の1列目を `**太字**` にした行は、合計として区切られる。
- **入りきらないときは、文字を小さくしない。** ①ページを分ける（表は列見出しを繰り返し、題名に（1/2）と付ける）、②同じ内容の重なりを削る、③細部を発表者用のメモ `<!-- … -->` へ移す、の順に試す。数値・条件・期限は落とさない。
- メモは HTML と PPTX にも残る。配布する資料には、内部向けの内容を書かない。
- 要点とまとめの `###` の下は1つの段落にする。番号が要るときは `### 1　小見出し` と直接書く。`1.` の番号付きリストの途中で改行すると、PPTX で番号が増える。

## グラフ

```html
<ol class="bars" start="30" type="分">
<li value="24"><b>4月</b></li>
<li value="13" class="now"><b>5月</b></li>
<li value="15" class="goal"><b>目標</b></li>
</ol>
```

- 数値は `value` の1か所だけに書く。棒の長さと右の数字は、どちらもここから出る。`<b>` は項目名（1行に8字まで）。
- `start` は棒の右端に当たる値。**最大の value 以上**の切りのよい数にする。`type` は単位。`now` は注目する棒、`goal` は目標。空行を入れない。
- 0以上の値だけ。桁の区切り（,）は付かないので、大きな値は「千冊」などの単位に直し、丸めたことを注記する。負の値や複数の系列は表にする。

## 背景

文字は白い紙に載るので、暗い写真に替えても読める。紙は `header: "　"` で描いているため、この行を消さない。

- **markdownutil で入れる**：「スライド」→「背景画像」で PNG か JPEG（5MBまで）を選ぶ。[島の山並み](assets/background.png)も同じ操作で入る。
- **コマンドで入れる**：

  ```bash
  python3 - 資料名.md assets/background.png <<'EOF'
  import base64, re, sys
  md, image = sys.argv[1:]
  kind = 'png' if image.lower().endswith('png') else 'jpeg'
  line = f'backgroundImage: url("data:image/{kind};base64,{base64.b64encode(open(image, "rb").read()).decode()}")\n'
  text = re.sub(r'^backgroundImage:.*\n', '', open(md, encoding='utf-8').read(), flags=re.M)
  open(md, 'w', encoding='utf-8').write(text.replace('backgroundSize:', line + 'backgroundSize:', 1))
  EOF
  ```

- 画像が渡されていなければ、同梱の背景を使う。権利が分からない画像は使わず、報告する。
- 別の画像にしたら、`<style>` の中の「素材の利用条件」を、その画像の条件に書き換える（同梱の背景は CC0 1.0）。
- 1ページだけの背景（`_backgroundImage`、`![bg]`）は使わない。紙との重なりが崩れる。

## 確認

- 全ページを表示し、足元の注記に文字が重なっていないか、表の下が欠けていないかを見る。表示できない環境なら、上限の目安と照らし、未表示と報告する。
- 原稿の数値を1つずつ元の資料と照らす。表の合計と、グラフの値も確かめる。
- 型の説明文（「資料の題名を…」など）や `○` が残っていない。`/*!` で始まる許諾表示が残っている。
- 報告すること：ページ構成と理由、省いた内容、計算した値、未確認として残した欄、元の資料で気になった点、確かめていない表示。

## 制約

- 棒の長さは Chrome・Edge 133以降で出る。未対応のブラウザでは棒が出ず、数字だけになる。markdownutil の「文書」表示と Word 出力では、グラフがタグのまま出る。
- PDF にするときは、背景のグラフィックを有効にする。
- PPTX は試験的な出力。文字と表は編集できるが、棒はデータとつながらない図形になり、改行の位置も変わる。編集して渡すなら、PowerPoint で開いて直す。

配るときは [LICENSE](LICENSE) と、原稿の `<style>` にある許諾表示を残す。
