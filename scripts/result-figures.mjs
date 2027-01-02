// SPDX-License-Identifier: MPL-2.0
// 「操作した後」の図の定義。描くのは `npm run figures:results`（共通テンプレート）。
const run=(key,label)=>[['key',key],['wait',900],['snap',label]],show=['最後の個数','最後の間隔'];
export const results={
 'remix-source':{'practice-0':{expect:{'最後の個数':5},count:5,caption:'Gのかたまりを実行した結果：星が五つ',alt:'Gのかたまりと、実行した後のステージ。五つの星が横に並ぶ。',show,stage:true,
  edit(t){t.mark('key');return [{script:'key'}]},do:run('g','Gを実行した後')},
  'practice-3':{expect:{'最後の個数':3},count:3,caption:'Hは同じ定義に3を渡す：星は三つ',alt:'Hのかたまりの呼び出しの値3が赤い枠で囲まれている。ステージに星が三つ並ぶ。',show,stage:true,
  edit(t){t.mark('hcall');return [{script:'hkey'}]},do:run('h','Hを実行した後')}},
 'remix-transfer':{'practice-1':{expect:{'最後の個数':5},count:[5,0],caption:'コピー先でGを実行した結果：五つ並び、約1.8秒で消える',alt:'Gのかたまりの帽子が赤い枠で囲まれている。実行した直後は星が五つ並び、1.8秒を過ぎると星は一つもない。',show,stage:true,
  edit(t){t.mark('key');return [{script:'key'}]},do:[...run('g','Gを実行した後'),['wait',1600],['snap','1.8秒を過ぎた後']]}},
 'remix-adapt':{'practice-0':{expect:{'最後の個数':5,'最後の間隔':60},count:5,caption:'原案のG：個数5・間隔60',alt:'Gの呼び出しが赤い枠で囲まれている。ステージに星が五つ並び、最後の個数は5、最後の間隔は60。',show,stage:true,
  edit(t){t.mark('call');return [{script:'key'}]},do:run('g','Gを実行した後')},
  'practice-1':{expect:{'最後の個数':3,'最後の間隔':60},count:3,caption:'変更案のH：個数3・間隔60',alt:'Hの呼び出しが赤い枠で囲まれている。ステージに星が三つ並び、最後の個数は3、最後の間隔は60。',show,stage:true,
  edit(t){t.mark('hcall');return [{script:'hkey'}]},do:run('h','Hを実行した後')},
  'practice-3':{expect:{'最後の個数':2},count:[5,2],caption:'H側だけを2に変えた後：Gは5のまま比べられる',alt:'Gの呼び出しは5のまま。Hの呼び出しの一つ目の値が2に変わり、赤い枠で囲まれている。Gでは星が五つ、Hでは二つ並ぶ。',show,stage:true,
  edit(t){t.set('hcall','count',2);return [{script:'key'},{script:'hkey'}]},do:[...run('g','Gを実行した後'),['wait',2000],...run('h','Hを実行した後')]}},
 'remix-credit':{'practice-2':{expect:{'最後の個数':3},count:[5,3],caption:'新しく開いたコピーで確かめる結果：Gは五つ、Hは三つ',alt:'Gを実行した後は星が五つ、Hを実行した後は星が三つ。間隔はどちらも60。',show,stage:true,
  do:[...run('g','Gを実行した後'),['wait',2000],...run('h','星が消えてからHを実行した後')]}},
};
