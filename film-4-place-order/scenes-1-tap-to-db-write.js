// 前半：タップ → リクエスト → 送る → 中身を確かめる（DB を読む）→ 注文を DB に書く（0 → 125 ms）
const SENDING = [{ t: 0, kind: 'sending' }];

FILM.scene('title', Object.assign({ name: 'はじめに', dur: 5 }, M.SC(() => ({
  cap: ['スマホで注文する', '注文を送ってから、お店に届くまで'], screens: [{ t: 0, kind: 'cart' }],
}))));

FILM.scene('tap', Object.assign({ name: 'タップ', dur: 8 }, M.SC(() => ({
  cap: ['①「注文を確定」をタップ'],
  screens: [{ t: 0, kind: 'cart' }, { t: 5.2, kind: 'sending' }], tap: 4.2, tapAt: CART_BTN,
}))));

FILM.scene('request', Object.assign({ name: 'リクエスト', dur: 14 }, M.SC(() => ({
  cap: ['② 注文のリクエストを作る'],
  screens: SENDING, legs: [{ path: ['phone'], t0: 0, t1: 13, ms0: 0, ms1: 3 }], hideDot: true,
  card: { k: 'リクエスト', rows: [
    { h: 'POST /v1/orders  ' + A('新しい注文を作る'), at: 1 },
    { h: 'Authorization: Bearer eyJhb…  ' + A('ログイン済みの証明'), at: 2.5 },
    { h: 'Idempotency-Key: 7f3a…  ' + A('2 回押しても注文は 1 つ'), at: 4 },
    { h: '{ "store_id": 12,  ' + A('駅前店'), at: 6 },
    { h: '  "items": [{ "menu_id": 101, "qty": 1 },', at: 7.5 },
    { h: '            { "menu_id": 305, "qty": 1 }],', at: 8 },
    { h: '  "pickup": "counter" }  ' + A('カウンターで受け取る'), at: 9.5 },
  ] },
}))));

FILM.scene('send', Object.assign({ name: '送る', dur: 8 }, M.SC(() => ({
  cap: ['③ 暗号にして送る（HTTPS）'],
  screens: SENDING, legs: [{ path: R.up, t0: 1, t1: 7, ms0: 3, ms1: 100 }],
}))));

FILM.scene('check', Object.assign({ name: '確かめる', dur: 14 }, M.SC(() => ({
  cap: ['④ 中身を確かめる', 'データベースを読む'],
  screens: SENDING,
  legs: [
    { path: ['server'], t0: 0, t1: 2, ms0: 100, ms1: 101 },
    { path: R.toDb, t0: 2, t1: 3.5, ms0: 101, ms1: 102 },
    { path: ['db'], t0: 3.5, t1: 9, ms0: 102, ms1: 110 },
    { path: R.fromDb, t0: 9, t1: 10.5, ms0: 110, ms1: 111 },
    { path: ['server'], t0: 10.5, t1: 14, ms0: 111, ms1: 112 },
  ],
  hot: [{ node: 'server', t0: 0, t1: 2 }, { node: 'db', t0: 3.5, t1: 9 }, { node: 'server', t0: 10.5, t1: 14 }],
  card: { k: 'API サーバーの確認', rows: [
    { h: '証明を確かめる → 会員 1234', at: 0.8 },
    { h: 'SELECT … FROM stores WHERE id = 12  ' + A('営業中か'), at: 3 },
    { h: 'SELECT … FROM menu WHERE id IN (101, 305)  ' + A('売り切れ・値段'), at: 4.5 },
    { h: ' ', at: 0 },
    { h: '→ 営業中・売り切れなし', at: 9.5 },
    { h: '→ 790 + 300 = ¥1,090  ' + A('値段はサーバーで計算'), at: 11 },
  ] },
}))));

FILM.scene('write', Object.assign({ name: 'DB に書く', dur: 12 }, M.SC(() => ({
  cap: ['⑤ 注文をデータベースに書く'],
  screens: SENDING,
  legs: [
    { path: R.toDb, t0: 1, t1: 2, ms0: 112, ms1: 113 },
    { path: ['db'], t0: 2, t1: 9.5, ms0: 113, ms1: 124 },
    { path: R.fromDb, t0: 9.5, t1: 11, ms0: 124, ms1: 125 },
  ],
  hot: [{ node: 'db', t0: 2, t1: 9.5 }],
  card: { k: 'SQL', rows: [
    { h: 'BEGIN  ' + A('ここからまとめて書く'), at: 0.8 },
    { h: 'INSERT INTO orders  ' + A('注文を 1 行足す'), at: 2 },
    { h: D('  312・会員 1234・駅前店・¥1,090・支払い待ち'), at: 3 },
    { h: 'INSERT INTO order_items  ' + A('中身を 2 行足す'), at: 4.5 },
    { h: D('  312・バーガーセット ／ 312・ポテト（M）'), at: 5.5 },
    { h: 'COMMIT  ' + A('確定。途中で失敗したら全部取り消し'), at: 7.5 },
  ] },
}))));
