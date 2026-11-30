import type {Figure} from '../scripts/visual.ts';

export const figures = {
  "source": {title: "持っていくものを選ぶ", type: "compare",
    cards: [["アイデア", "動きだけ参考にする"], ["素材", "絵や音の条件を確認"], ["コード", "処理と依存するものを見る"]]},
  "permission": {title: "出典の調べ方", type: "flow",
    cards: [["作者と作品", "作品ページを記録"], ["利用条件", "コード・絵・音を確認"], ["自分の説明", "出典と変更箇所を書く"]]},
  "dependencies": {title: "つながる処理も調べる", type: "flow",
    cards: [["呼び出し元", "星を並べる"], ["定義で使うもの", "個数と間隔"], ["周辺の処理", "クローンの表示と削除"]]},
  "transfer": {title: "移した後の確認", type: "flow",
    cards: [["元の作品", "スクリプトを選ぶ"], ["移し先", "対象と依存を確認"], ["動作確認", "G と H で個数・間隔を比較"]]},
  "adapt": {title: "最初に一つだけ変える", type: "flow",
    cards: [["元の呼び出し", "個数 5・間隔 60"], ["自分の版", "個数 3・間隔 60"], ["動かして確認", "G で 5 個、H で 3 個か確認"]]},
  "credit": {title: "次の人がたどれる記録", type: "compare",
    cards: [["元の作品", "作者・題名・リンク"], ["受け継いだもの", "星を並べる処理"], ["自分の変更", "H キーで 3 個を出すと記録"]]},
} satisfies Record<string, Figure>;
