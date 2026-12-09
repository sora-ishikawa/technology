// 前半：タップ → API → リクエストを作る → DNS → 暗号にして送る（0 → 135 ms）
const A = (s) => '<span class="ann">' + s + '</span>';
const LOADING = [{ t: 0, kind: 'loading' }];

FILM.scene('title', Object.assign({ name: 'はじめに', dur: 5 }, M.SC(() => ({
  cap: ['スマホで注文履歴を開く', '実際は約 0.3 秒。それを 2 分で'],
}))));

FILM.scene('tap', Object.assign({ name: 'タップ', dur: 8 }, M.SC(() => ({
  cap: ['①「注文履歴」をタップ'],
  screens: [{ t: 0, kind: 'home' }, { t: 5.2, kind: 'loading' }], tap: 4.2,
}))));

FILM.scene('api', Object.assign({ name: 'API', dur: 12 }, M.SC(() => ({
  cap: ['API：アプリとサーバーの窓口', 'この URL にこの形で頼むと、この形で返る'],
  screens: LOADING, ms: 1,
  card: { k: 'バーガー店のアプリが使う API（例）', rows: [
    { h: 'GET  /v1/menu    ' + A('メニュー'), at: 1.5 },
    { h: 'GET  /v1/stores  ' + A('店舗'), at: 2.5 },
    { h: 'POST /v1/orders  ' + A('注文する'), at: 3.5 },
    { h: '<span class="m-hist">GET  /v1/orders</span>  ' + A('注文履歴 ← 今回'), at: 4.5 },
    { h: ' ', at: 0 },
    { h: '<span class="dim">GET＝取り出す　POST＝新しく作る</span>', at: 7 },
  ] },
  marks: [{ sel: '.m-hist', t0: 5.5, t1: 12 }],
}))));

FILM.scene('request', Object.assign({ name: 'リクエスト', dur: 14 }, M.SC(() => ({
  cap: ['② アプリが依頼を作る'],
  screens: LOADING, legs: [{ path: ['phone'], t0: 0, t1: 13, ms0: 1, ms1: 5 }], hideDot: true,
  card: { k: 'リクエスト', rows: [
    { h: 'GET /v1/orders  ' + A('注文履歴を取り出したい'), at: 1 },
    { h: 'Host: api.burger.example  ' + A('宛先'), at: 3.5 },
    { h: 'Authorization: Bearer eyJhb…  ' + A('ログイン済みの証明'), at: 6 },
    { h: 'Accept: application/json  ' + A('JSON の形で返して'), at: 8.5 },
  ] },
}))));

FILM.scene('dns', Object.assign({ name: 'DNS', dur: 9 }, M.SC(() => ({
  cap: ['③ 宛先の番号を調べる（DNS）'],
  screens: LOADING,
  legs: [
    { path: ['phone', 'tower', 'carrier'], t0: 1, t1: 4, ms0: 5, ms1: 20 },
    { path: ['carrier'], t0: 4, t1: 5, ms0: 20, ms1: 22 },
    { path: ['carrier', 'tower', 'phone'], t0: 5, t1: 8, ms0: 22, ms1: 35 },
  ],
  hot: [{ node: 'carrier', t0: 4, t1: 5 }],
  card: { k: 'DNS への問い合わせ', rows: [
    { h: 'api.burger.example は？', at: 1 },
    { h: '→ 203.0.113.20  ' + A('宛先の番号（IP アドレス）'), at: 5 },
    { h: ' ', at: 0 },
    { h: '<span class="dim">※ 2 回目からはスマホが覚えている</span>', at: 6.5 },
  ] },
}))));

const REQ = ['GET /v1/orders', 'Host: api.burger.example', 'Authorization: Bearer eyJhb…', 'Accept: application/json'];
FILM.scene('send', Object.assign({ name: '暗号にして送る', dur: 12 }, M.SC(() => ({
  cap: ['④ 暗号にして送る（HTTPS）', '電波 → 基地局 → 光ファイバー'],
  screens: LOADING,
  legs: [{ path: ['phone', 'tower', 'carrier', 'server'], t0: 3.5, t1: 11, ms0: 35, ms1: 135 }],
  card: { k: 'リクエスト（暗号にしたもの）', rows: REQ.map((h) => ({ h: '<span class="enc">' + h + '</span>', at: 0 })).concat([
    { h: ' ', at: 0 }, { h: '<span class="dim">※ 送る前に、暗号の鍵を決めるやりとりもする</span>', at: 4 }]) },
  hook(t, me) {
    // 文字を少しずつ読めない記号に変える（同じ時刻なら同じ記号）
    const p = Math.max(0, Math.min(1, (t - 1) / 2)), C = '#%&*+=?@$~^<>/|';
    me.qa('.enc').forEach((e, i) => {
      const src = REQ[i];
      e.textContent = Array.from(src).map((ch, k) => (ch !== ' ' && (k * 7 + i * 13) % 100 < p * 100 ? C[(k * 31 + i * 17) % C.length] : ch)).join('');
    });
  },
}))));
