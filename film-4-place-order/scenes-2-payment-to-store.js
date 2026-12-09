// 後半：支払い → 受付済みに書きかえ → お店に通知 → スマホに返す → 注文番号 → 合計（125 → 560 ms）
FILM.scene('pay', Object.assign({ name: '支払い', dur: 13 }, M.SC(() => ({
  cap: ['⑥ 決済会社に支払いを頼む', 'サーバーも、ほかの会社の API を使う'],
  screens: SENDING,
  legs: [
    { path: R.toPay, t0: 1, t1: 3.5, ms0: 125, ms1: 160 },
    { path: ['pay'], t0: 3.5, t1: 8, ms0: 160, ms1: 420 },
    { path: R.fromPay, t0: 8, t1: 10.5, ms0: 420, ms1: 450 },
  ],
  hot: [{ node: 'pay', t0: 3.5, t1: 8 }],
  card: { k: 'リクエスト（API サーバー → 決済会社）', rows: [
    { h: 'POST https://api.pay.example/v1/charges', at: 1 },
    { h: '{ "amount": 1090, "card": "card_8Kd2…" }  ' + A('登録済みカードの番号札'), at: 2.5 },
    { h: ' ', at: 0 },
    { h: '← 200 OK  { "status": "succeeded" }  ' + A('支払い OK'), at: 9 },
  ] },
}))));

FILM.scene('update', Object.assign({ name: '受付済みに', dur: 9 }, M.SC(() => ({
  cap: ['⑦「受付済み」に書きかえる'],
  screens: SENDING,
  legs: [
    { path: R.toDb, t0: 1, t1: 2.5, ms0: 450, ms1: 451 },
    { path: ['db'], t0: 2.5, t1: 6, ms0: 451, ms1: 457 },
    { path: R.fromDb, t0: 6, t1: 7.5, ms0: 457, ms1: 458 },
  ],
  hot: [{ node: 'db', t0: 2.5, t1: 6 }],
  card: { k: 'SQL', rows: [
    { h: "UPDATE orders SET status = '受付済み'", at: 1 },
    { h: 'WHERE no = 312', at: 1.8 },
  ] },
}))));

const TABLET = '<div class="tablet"><div class="tb"><p class="tb-head" style="margin:0">駅前店　注文</p>' +
  '<div class="tb-row tb-new"><span class="tb-badge">新しい注文</span><p class="tb-no">312</p><p class="tb-i">バーガーセット・ポテト（M）</p><p class="tb-p">カウンター</p></div>' +
  '<div class="tb-row"><p class="tb-no">311</p><p class="tb-i">ドリンク（M）</p><p class="tb-p">店内</p></div></div></div>';
FILM.scene('notify', Object.assign({ name: 'お店に通知', dur: 12 }, M.SC(() => ({
  cap: ['⑧ お店に通知', 'お店のタブレットはサーバーとつなぎっぱなし'],
  screens: SENDING,
  legs: [{ path: ['server'], t0: 0, t1: 1.5, ms0: 458, ms1: 459 }, { path: R.toStore, t0: 1.5, t1: 5, ms0: 459, ms1: 485 }, { path: ['store'], t0: 5, t1: 12, ms0: 485, ms1: 485 }],
  hot: [{ node: 'store', t0: 5, t1: 12 }],
  card: { k: 'サーバー → お店のタブレット', w: 780, rows: [
    { h: '{ "type": "new_order",', at: 1.5 },
    { h: '  "no": 312,', at: 2 },
    { h: '  "items": ["バーガーセット",', at: 2.5 },
    { h: '            "ポテト（M）"],', at: 3 },
    { h: '  "pickup": "カウンター" }', at: 3.5 },
  ] },
  extra: TABLET,
  hook(t, me) {
    const { seg, eo } = FILM.kit, a = eo(seg(t, 5.2, 5.9));
    const row = me.q('.tb-new'); row.style.opacity = a; row.style.transform = 'translateY(' + ((1 - a) * -30).toFixed(1) + 'px)';
    me.q('.tb-badge').style.opacity = t < 5.2 ? 0 : 0.55 + 0.45 * Math.cos((t - 5.2) * 6);
    me.q('.tablet').style.opacity = eo(seg(t, 0.3, 1));
  },
}))));

FILM.scene('respond', Object.assign({ name: 'スマホに返す', dur: 10 }, M.SC(() => ({
  cap: ['⑨ スマホに「受付完了」を返す'],
  screens: SENDING,
  legs: [{ path: ['server'], t0: 0, t1: 1, ms0: 485, ms1: 487 }, { path: R.down, t0: 1, t1: 9, ms0: 487, ms1: 540 }],
  card: { k: 'レスポンス', rows: [
    { h: '201 Created  ' + A('新しく作れた'), at: 0.8 },
    { h: '{ "order_no": 312,', at: 1.8 },
    { h: '  "status": "受付済み" }', at: 2.4 },
  ] },
}))));

FILM.scene('done', Object.assign({ name: '注文番号', dur: 8 }, M.SC(() => ({
  cap: ['⑩ 注文番号が出る'],
  screens: [{ t: 0, kind: 'sending' }, { t: 1, kind: 'done' }],
  legs: [{ path: ['phone'], t0: 0.5, t1: 7, ms0: 540, ms1: 560 }], hideDot: true,
}))));

FILM.scene('end', Object.assign({ name: '合計', dur: 10 }, M.SC(() => ({
  cap: ['合計 約 0.56 秒', '一番長いのは支払い（約 0.3 秒）'],
  screens: [{ t: 0, kind: 'done' }], ms: 560,
  card: { k: 'この注文でサーバーがしたこと', rows: [
    { h: '<span class="sum-k">DB を読む</span>  営業中か・売り切れか・値段', at: 1.5 },
    { h: '<span class="sum-k">DB に書く</span>  注文と中身を足す → 受付済みに', at: 2.5 },
    { h: '<span class="sum-k">ほかの API</span>  決済会社に支払いを頼む', at: 3.5 },
    { h: '<span class="sum-k">通知</span>  お店のタブレットへ', at: 4.5 },
  ] },
}))));
