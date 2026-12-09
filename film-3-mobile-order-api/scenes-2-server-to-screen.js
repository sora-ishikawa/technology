// 後半：API サーバー → データベース → JSON の返事 → 戻る → 画面に並べる → 合計（135 → 260 ms）
// 返事の JSON（1 件目だけ中身を見せる）。data-f は画面の同じ項目と一緒に光らせるため
const F = (f, v) => '<span data-f="' + f + '">' + v + '</span>';
const o0 = M.ORDERS[0];
const JSON_ROWS = [
  '{ "orders": [',
  '    { "date":  "' + F('date', o0.date) + '",',
  '      "store": "' + F('store', o0.store) + '",',
  '      "items": "' + F('items', o0.items) + '",',
  '      "total": ' + F('total', o0.total) + ' },',
  '<span class="dim">    { … 12/05 の注文 … },</span>',
  '<span class="dim">    { … 11/30 の注文 … }</span>',
  '] }',
];

FILM.scene('server', Object.assign({ name: 'API サーバー', dur: 12 }, M.SC(() => ({
  cap: ['⑤ API サーバーが受け取る'],
  screens: LOADING, legs: [{ path: ['server'], t0: 0.5, t1: 11.5, ms0: 135, ms1: 140 }],
  hot: [{ node: 'server', t0: 0, t1: 12 }],
  card: { k: 'API サーバーの中', rows: [
    { h: 'GET /v1/orders  ' + A('注文履歴の窓口へ'), at: 1 },
    { h: 'Authorization: Bearer eyJhb…  ' + A('証明を確かめる'), at: 3.5 },
    { h: '<span class="m-user">→ 会員番号 1234 の人</span>', at: 6 },
  ] },
  marks: [{ sel: '.m-user', t0: 7, t1: 12 }],
}))));

FILM.scene('db', Object.assign({ name: 'データベース', dur: 13 }, M.SC(() => ({
  cap: ['⑥ データベースから取り出す'],
  screens: LOADING,
  legs: [
    { path: ['server'], t0: 0, t1: 4, ms0: 140, ms1: 140 },
    { path: ['server', 'db'], t0: 4, t1: 5.5, ms0: 140, ms1: 141 },
    { path: ['db'], t0: 5.5, t1: 8.5, ms0: 141, ms1: 152 },
    { path: ['db', 'server'], t0: 8.5, t1: 10, ms0: 152, ms1: 153 },
  ],
  hot: [{ node: 'db', t0: 5.5, t1: 8.5 }],
  card: { k: 'データベースへの問い合わせ（SQL）', rows: [
    { h: 'SELECT * FROM orders', at: 0.8 },
    { h: 'WHERE user_id = 1234  ' + A('会員 1234 の注文を'), at: 1.6 },
    { h: 'ORDER BY ordered_at DESC  ' + A('新しい順に'), at: 2.4 },
    { h: 'LIMIT 20  ' + A('20 件まで'), at: 3.2 },
    { h: ' ', at: 0 },
    { h: '→ 3 件', at: 9.5 },
  ] },
}))));

FILM.scene('json', Object.assign({ name: 'JSON の返事', dur: 14 }, M.SC(() => ({
  cap: ['⑦ 返事を JSON で作る'],
  screens: LOADING, legs: [{ path: ['server'], t0: 0.5, t1: 13, ms0: 153, ms1: 158 }],
  hot: [{ node: 'server', t0: 0, t1: 14 }],
  card: { k: 'レスポンス', rows: [{ h: '200 OK  ' + A('うまくいった'), at: 1 }].concat(JSON_ROWS.map((h, i) => ({ h, at: 3 + i * 0.8 }))) },
}))));

FILM.scene('back', Object.assign({ name: '戻る', dur: 9 }, M.SC(() => ({
  cap: ['⑧ 同じ道を戻る'],
  screens: LOADING, legs: [{ path: ['server', 'carrier', 'tower', 'phone'], t0: 0.5, t1: 8.5, ms0: 158, ms1: 210 }],
}))));

FILM.scene('draw', Object.assign({ name: '画面に並べる', dur: 12 }, M.SC(() => ({
  cap: ['⑨ アプリが画面に並べる'],
  screens: [{ t: 0, kind: 'loading' }, { t: 1, kind: 'list' }], rows: [1, 2.5],
  legs: [{ path: ['phone'], t0: 0.5, t1: 11.5, ms0: 210, ms1: 260 }], hideDot: true,
  card: { k: 'レスポンス', rows: JSON_ROWS.map((h) => ({ h, at: 0 })) },
  marks: [
    { sel: '[data-f=date]', t0: 3.5, t1: 5.5 }, { sel: '[data-f=store]', t0: 5.5, t1: 7.5 },
    { sel: '[data-f=items]', t0: 7.5, t1: 9.5 }, { sel: '[data-f=total]', t0: 9.5, t1: 11.5 },
  ],
}))));

FILM.scene('end', Object.assign({ name: '合計', dur: 6 }, M.SC(() => ({
  cap: ['合計 約 260 ms', '数字は目安。電波の状態で変わる'],
  screens: [{ t: 0, kind: 'list' }], ms: 260,
}))));
