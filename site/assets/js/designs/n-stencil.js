import { shell } from './mn-shell.js';
import { listPage } from './mn-list.js';
import { formPage } from './mn-form.js';
import { dashboardPage } from './mn-dashboard.js';

const id = 'n-stencil';

export default {
  id,
  name: '型と彩（独自デザイン・N案）',
  shortName: '型と彩',
  summary: '紅型の型と染め残しに着想。藍と黄の面、対角二隅の丸み、生成りの境界で情報をまとめる。',
  url: 'https://github.com/YanTKYS/design-lab/blob/main/docs/shuri-bingata/three-screens/README.md',
  urlLabel: '設計と着想',
  traits: {
    density: '4件ずつ表示し、選んだ一件だけをその位置で展開する。',
    navigation: '上部の画面リンクを下線で示し、狭い枠ではメニューに収める。',
    table: '案件名、状態、期限を選択中の色面に集め、ほかの案件は短い行にする。',
    input: '黄地で検索条件をまとめ、狭い枠では開閉できる。状態ラベルに件数を併記する。',
    actions: '藍地の主操作と輪郭付きの副操作。選択した案件に表示中の札を置く。',
    hierarchy: '藍の案件見出しに花枝を添え、生成りの隙間で状態・日付と明細を区切る。',
  },
  formTraits: {
    layout: '藍の面に手順を置き、申請者情報・手続き・同意を対角二隅の丸い面で区切る。',
    label: '各ラベルに必須・任意を付け、入力欄の下に補足を置く。',
    errors: 'エラー一覧から項目へ移れる。欄ごとに太い枠と「要修正」、修正方法を示す。',
    confirm: '章の順を保って確認でき、該当欄へ値を保ったまま戻れる。',
  },
  dashboardTraits: {
    kpi: '4指標を色面で分け、待ち・完了の色と文言を内訳でも使う。',
    density: '月別と状態別を独立した面に置き、狭い枠では縦に並べる。',
    chart: '月別は実数を載せた縦棒。処理状態と種別は件数・割合を表で比較する。',
    filter: '黄地の見出しに期間・担当課・リセットをまとめる。',
    hierarchy: '指標から同じ区分の内訳をたどり、該当一覧を開ける。',
  },
  errorFocus: 'summary',
  render(model, ctx) {
    return shell(model, ctx, id, 'n', heading => model.screen === 'form'
      ? formPage(model, ctx, 'n', heading)
      : model.screen === 'dashboard' ? dashboardPage(model.dashboard, ctx, 'n', heading) : listPage(model, ctx, true, heading));
  },
};
