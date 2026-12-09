// 4 本目の並び（基地局 → API サーバー → DB、その先に決済会社とお店）と、カート・注文完了の画面
const ARC_PAY = M.curve([1040, 256], [1285, 170], [1530, 268]);
const ARC_STORE = M.curve([1040, 256], [1410, 130], [1780, 266]);
const REV = (a) => a.slice().reverse();
M.use({
  nodes: { phone: [540, 330], tower: [760, 330], server: [1040, 330], db: [1260, 330], pay: [1530, 330], store: [1780, 330] },
  labels: { tower: '基地局', server: 'API サーバー', db: 'データベース', pay: '決済会社', store: 'お店' },
  dc: [950, 226, 400, 224, 962, 'start'],
  lines: ['M760 330 H1040', 'M1040 330 H1260', 'M1040 256 Q1285 170 1530 268', 'M1040 256 Q1410 130 1780 266'],
});

// 道（点の名前と点の列）
const R = {
  up: ['phone', 'tower', 'server'], down: ['server', 'tower', 'phone'],
  toDb: ['server', 'db'], fromDb: ['db', 'server'],
  toPay: ['server', ARC_PAY, 'pay'], fromPay: ['pay', REV(ARC_PAY), 'server'],
  toStore: ['server', ARC_STORE, 'store'],
};

const CART = (btn, busy) => M.head('カート') + '<div class="scr-body">' +
  '<div class="cart-row"><span>バーガーセット</span><span>¥790</span></div>' +
  '<div class="cart-row"><span>ポテト（M）</span><span>¥300</span></div>' +
  '<div class="cart-row sm"><span>受け取り</span><span>駅前店・カウンター</span></div>' +
  '<div class="cart-row sm"><span>支払い</span><span>登録済みのカード</span></div>' +
  '<div class="cart-row sum"><span>合計</span><span>¥1,090</span></div>' +
  '<div class="cart-btn' + (busy ? ' busy' : '') + '">' + (busy ? '<span class="spin sm"></span>' : '') + btn + '</div></div>' + M.tabs(1);
Object.assign(M.screens, {
  cart: () => CART('注文を確定'),
  sending: () => CART('送信中…', true),
  done: () => M.head('注文完了') + '<div class="scr-body done"><div class="check">✓</div><p>ご注文を受け付けました</p>' +
    '<p class="no-k">注文番号</p><p class="no">312</p><p class="sm">駅前店・カウンターでお受け取り</p></div>' + M.tabs(1),
});
const CART_BTN = [310, 810]; // 「注文を確定」ボタンの中心（舞台の座標）
const A = (s) => '<span class="ann">' + s + '</span>';
const D = (s) => '<span class="dim">' + s + '</span>';
