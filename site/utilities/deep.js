// 「深掘り」条件の共通データと、DOMに依存しない判定。標準条件の題材はここを使わない。

// 比較用の架空の項目。処理は持たず、開くと概要だけを表示する。
const samples = [
  ['pdf-merge', 'PDF結合', 'PDF', '複数のPDFを1つにまとめる'],
  ['pdf-split', 'PDF分割', 'PDF', '指定したページで切り分ける'],
  ['pdf-order', 'ページ並べ替え', 'PDF', 'ページの順番を入れ替える'],
  ['pdf-rotate', 'ページ回転', 'PDF', '横向きのページを起こす'],
  ['pdf-number', 'ページ番号の追加', 'PDF', '下端に通し番号を入れる'],
  ['text-diff', '文章の差分', '文章', '2つの原稿の違いを並べる'],
  ['text-kana', 'ふりがな付与', '文章', '漢字に読みを添える'],
  ['diagram-flow', '流れ図', '図形', '手順を矢印でつなぐ'],
  ['diagram-map', '案内図', '図形', '入口から窓口までの道順を描く'],
  ['diagram-seat', '座席表', '図形', '机と席の並びを決める'],
  ['diagram-label', '番号札', '図形', '通し番号の札を並べる'],
  ['diagram-qr', '二次元コード', '図形', 'URLから印刷用の図柄を作る'],
  ['table-sort', '表の並べ替え', '表', '列を選んで行の順番を変える'],
  ['table-merge', '表の結合', '表', '同じ見出しの表を1つにまとめる'],
  ['table-split', '列の分割', '表', '氏名や住所を区切りで分ける'],
  ['table-blank', '空欄の確認', '表', '未入力のセルを探す'],
  ['table-total', '区分別の集計', '表', '区分ごとの件数と合計を出す'],
  ['table-csv', '文字コード変換', '表', 'CSVの文字化けを直す'],
  ['image-resize', '画像の縮小', '画像', '長辺の長さを指定してそろえる'],
  ['image-crop', '画像の切り抜き', '画像', '必要な範囲だけを残す'],
  ['image-mask', '画像の墨消し', '画像', '見せない範囲を塗りつぶす'],
  ['image-join', '画像の連結', '画像', '複数の画像を縦か横に並べる'],
  ['image-type', '画像形式の変換', '画像', 'PNGとJPEGを切り替える'],
  ['image-light', '明るさの調整', '画像', '暗い写真を見やすくする'],
  ['date-era', '西暦・和暦変換', '日付', '年号と西暦を相互に変える'],
  ['date-count', '日数計算', '日付', '2つの日付の間を数える'],
  ['date-due', '期限の計算', '日付', '開庁日だけを数えて締切を出す'],
  ['date-age', '年齢計算', '日付', '基準日時点の満年齢を出す'],
  ['date-week', '曜日の確認', '日付', '日付から曜日を調べる'],
  ['date-slot', '時間割の作成', '日付', '開始時刻と間隔から枠を並べる'],
];
export const groups = ['PDF', '文章', '図形', '表', '画像', '日付'];

/** 実際に動く6件に架空の項目を足し、分類順に並べる。 */
export const withSamples = (tools) =>
  groups.flatMap((group) => [...tools, ...samples].filter((tool) => tool[2] === group));
export const isSample = (id) => samples.some(([key]) => key === id);

/** 絞り込みの条件を1つずつ外したとき、何件見つかるか。0件になる外し方は出さない。 */
export function relaxations(state, filter) {
  return [
    ['category', state.category !== 'すべて', { ...state, category: 'すべて' }],
    ['query', state.query.trim() !== '', { ...state, query: '' }],
  ].filter(([, active]) => active)
    .map(([key, , next]) => [key, filter(next).length])
    .filter(([, count]) => count);
}

export const deepFiles = [
  { name: '海辺の観察ノート.pdf', pages: 3, size: '2.4 MB' },
  { name: '散策マップ.pdf', pages: 2, size: '1.8 MB', large: 2 },
];

/** 模擬の失敗条件。大判ページを高精細で処理したときだけ失敗し、結果は1枚も残さない。 */
export function failure({ file, range, quality }) {
  const { large } = deepFiles[file];
  if (quality !== '高精細' || !large || (range === '先頭のみ' && large > 1)) return null;
  return {
    short: `${large}ページ目が上限を超えました`,
    reason: `${large}ページ目（A0判）は「高精細」で扱える大きさの上限を超えています。`,
    remedy: '画質を「標準」にするか、対象ページを「先頭のみ」にしてください。',
  };
}

const summary = ({ file, format, range, quality }) =>
  `${deepFiles[file].name} / ${format} / ${range} / ${quality}`;

/** 試行の結果を記録する。条件は変えない。 */
export function finish(state, outcome) {
  state.stage = outcome;
  state.log.push({
    no: state.log.length + 1,
    outcome,
    summary: summary(state),
    cause: [state.file, state.range, state.quality].join(),
    failure: outcome === 'failed' ? failure(state) : null,
  });
}

/** 直前の失敗と、その原因になった条件が今も同じかどうか。 */
export function lastFailure(state) {
  const last = state.log.at(-1);
  if (!last?.failure) return null;
  return { ...last.failure, unchanged: last.cause === [state.file, state.range, state.quality].join() };
}

/** 見出しの行番号（0始まり）・階層・文言。 */
export function outline(text) {
  return text.split('\n').flatMap((line, index) => {
    const [, marks, title] = line.match(/^(##?) (.*)$/) ?? [];
    return marks ? [{ line: index, level: marks.length, title }] : [];
  });
}

export const headingAt = (headings, line) => headings.findLast((heading) => heading.line <= line);
export const lineAt = (text, offset) => text.slice(0, offset).split('\n').length - 1;
export const offsetOf = (text, line) =>
  text.split('\n').slice(0, line).reduce((sum, part) => sum + part.length + 1, 0);

export const longText = `# 海辺の観察会 運営手引き

この手引きは、半日の観察会を**初めて担当する人**が、準備から片付けまでを順に進めるためのものです。地名と団体は架空です。

# 準備

## 開催日を決める
潮がよく引く日の午前を選びます。干潮の時刻を中心に、前後1時間ずつを観察にあてます。
- 干潮の時刻
- 日の出と日の入り
- 近くの行事との重なり

候補は2日用意し、**予備日も同時に知らせます**。後から決めると、参加者の予定を合わせ直すことになります。

## 下見をする
開催日と同じ潮位の日に、集合場所から観察場所まで歩きます。大人の足で10分の道も、子どもと一緒なら20分かかります。
- すべりやすい岩
- 日陰と水道
- 手洗いまでの道順
- 携帯電話がつながる場所

危ない場所は写真に撮り、地図に印を付けます。写真には向きと時刻も書き添えます。

## 持ちものをそろえる
参加者が用意するものと、運営が用意するものを分けて書きます。
- 参加者：帽子、飲みもの、ぬれてもよい靴
- 運営：方眼ノート、鉛筆、メジャー、救急箱

鉛筆は人数より5本多く用意します。ぬれた紙にも書けるよう、**やわらかい芯**を選びます。

# 当日

## 受付
開始の30分前に受付を始めます。名簿で名前を確かめ、名札を渡します。
- 名札は首から下げず、胸に留める
- 体調がすぐれない人は無理をさせない
- 遅れる人の連絡先を控える

受付の終わりに人数を数え、班ごとの担当へ伝えます。

## はじめの説明
話は5分以内にまとめます。長い説明は、海を前にすると耳に入りません。
- 今日の流れ
- 入ってはいけない場所
- 集合の合図

合図は笛を**長く1回**。聞こえたらその場で手を挙げ、担当のところへ戻ります。

## 観察する
波が引いたあと、砂に残る模様を描きとめます。上手に描くことより、気づいたことを言葉で添えることを大切にします。
- 模様の向き
- 粒の大きさ
- 前に見た場所との違い

生きものを見つけたら、触る前に担当へ知らせます。石を動かしたときは、元の向きに戻します。

## 記録を見せ合う
班ごとに1枚を選び、ほかの班へ紹介します。同じ場所でも、見ているものが違うことに気づけます。

時間が足りないときは、紹介を省かず**観察を早めに切り上げます**。

# 困ったとき

## 天気が変わった
雷の音が聞こえたら、すぐに中止します。予報が良くても、現地の様子を優先します。
- 高い木から離れる
- 屋根のある建物へ移る
- 人数を数え直す

中止を決めるのは責任者1人です。迷ったら中止を選びます。

## けがをした
担当が1人付き添い、もう1人が班を引き受けます。手当てをした時刻と内容を記録します。

小さな切り傷でも、海水で洗わず、**持ってきた真水**で流します。

## はぐれた
合図の笛を鳴らし、その場で全員を止めます。最後に見た場所と時刻を確かめ、2人1組で探します。

10分たっても見つからないときは、責任者が関係先へ連絡します。

# 片付け

## 忘れものとごみ
来たときと同じ姿に戻します。ごみは分けて持ち帰り、海には何も残しません。
- 観察場所をひと回りする
- 名札の数を合わせる
- 借りたものを拭いて返す

## 振り返り
その日のうちに15分だけ集まり、良かった点と直す点を1つずつ出します。

次の担当者が読む記録は、**事実と感想を分けて**書きます。写真は3枚に絞り、地図の印と番号をそろえます。`;
