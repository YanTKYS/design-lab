import { shell } from './mn-shell.js';
import { listPage } from './mn-list.js';
import { formPage } from './mn-form.js';
import { dashboardPage } from './mn-dashboard.js';

const id = 'm-courtyard';

export default {
  id,
  name: '御庭（独自デザイン・M案）',
  shortName: '御庭',
  summary: '首里城の敷き瓦と浮道に着想した中央軸。台帳の下に開いた案件を番号と期限で挟む。',
  url: 'https://github.com/YanTKYS/design-lab/blob/main/docs/shuri-bingata/three-screens/README.md',
  urlLabel: '設計と着想',
  traits: {
    density: '4件ずつ薄い罫で整列。開いた一件だけを朱の柱と金の細罫で囲う。',
    navigation: '墨色の上部に画面リンクを揃え、狭い枠ではメニューに収める。',
    table: '受付番号・申請者・種別・受付日・状態を列に揃える。狭い枠では縦に読み、詳細を該当行の直後に開く。',
    input: 'キーワードと件数付きの状態を同じ条件面に置き、並べ替えの方向を矢印と文字で記す。',
    actions: '墨色の検索ボタンと枠付きの副操作。選択行は「表示中」を添える。',
    hierarchy: '中央の申請者を左の受付番号と右の期限で挟み、下段の罫で明細を区切る。',
  },
  formTraits: {
    layout: '朱の柱で囲う入力面の左に章名、右に入力欄。狭幅では章名の下に読み進める。',
    label: '項目名に必須・任意を付け、補足を欄の下に置く。',
    errors: 'エラー一覧へフォーカスし、項目名から該当欄に移れる。欄には枠と「要修正」を示す。',
    confirm: '確認操作を中央に置く。確認画面では各章の値から該当欄の修正に戻れる。',
  },
  dashboardTraits: {
    kpi: '中央の処理待ちを受付と完了で挟む。完了率は完了件数の下に置く。',
    density: '指標を柱と細罫でまとめ、月別と処理状況は別の面にする。',
    chart: '月別の縦棒に件数を表示し、状態と種別の件数・割合は表で読む。',
    filter: '対象期間と担当課を石色の帯に置く。基準日と定義を集計の下で確認できる。',
    hierarchy: '中央の処理待ち件数から、月別の推移と内訳へ読み進める。',
  },
  errorFocus: 'summary',
  render(model, ctx) {
    return shell(model, ctx, id, 'm', () => model.screen === 'form'
      ? formPage(model, ctx, 'm')
      : model.screen === 'dashboard' ? dashboardPage(model.dashboard, ctx, 'm') : listPage(model, ctx, false));
  },
};
