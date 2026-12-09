// 3 本目の舞台を組み立てる：スマホ（左）、通る道（右上）、中身のカード（右下）、経過時間（右上）。
// 例のアプリ・ドメイン・IP アドレスは架空（example ドメインと説明用のアドレス）。
window.M = (() => {
  // 通る道の点（舞台の座標）
  const N = { phone: [540, 330], tower: [790, 330], carrier: [1080, 330], server: [1440, 330], db: [1720, 330] };
  const LABEL = { tower: '基地局', carrier: '通信会社', server: 'API サーバー', db: 'データベース' };
  // 例の注文（画面と JSON で同じもの）
  const ORDERS = [
    { id: 'A-0312', date: '12/08 12:31', store: '駅前店', items: 'バーガーセット', total: 890 },
    { id: 'A-0298', date: '12/05 08:10', store: '駅前店', items: '朝のセット', total: 450 },
    { id: 'A-0255', date: '11/30 19:02', store: '国道店', items: 'バーガー 2 個・ポテト', total: 1240 },
  ];
  const yen = (n) => '¥' + n.toLocaleString('ja-JP');

  function net() {
    const st = (c, w) => 'style="fill:none;stroke:' + c + ';stroke-width:' + w + ';stroke-linecap:round;stroke-linejoin:round"';
    return '<rect x="1320" y="226" width="520" height="224" rx="18" ' + st('var(--steel)', 3) + ' stroke-dasharray="14 10"/>' +
      '<text x="1580" y="214" text-anchor="middle" style="fill:var(--second);font-size:24px;opacity:.8">データセンター</text>' +
      '<path d="M790 330 H1440" ' + st('var(--main)', 6) + '/><path d="M1440 330 H1720" ' + st('var(--main)', 6) + '/>' +
      '<path d="M552 330 H770" ' + st('var(--steel)', 3) + ' stroke-dasharray="6 12"/>' +
      // 基地局
      '<path d="M770 400 L790 262 L810 400 M776 360 H804 M782 312 H798 M778 262 V240 M802 262 V240" ' + st('var(--steel)', 6) + '/>' +
      // 通信会社の建物
      '<rect x="1020" y="268" width="120" height="130" style="fill:var(--wall)"/><rect x="1020" y="268" width="120" height="16" style="fill:var(--main)"/>' +
      '<rect x="1036" y="350" width="88" height="30" rx="4" style="fill:var(--ground)"/>' +
      // API サーバー（ラック）
      '<rect x="1400" y="254" width="80" height="150" rx="6" style="fill:var(--ground);stroke:var(--accent);stroke-width:4"/>' +
      [0, 1, 2, 3].map((k) => '<rect x="1412" y="' + (270 + k * 32) + '" width="56" height="16" style="fill:color-mix(in srgb, var(--second) 18%, var(--ground))"/><circle cx="1460" cy="' + (278 + k * 32) + '" r="4" class="led" style="fill:var(--main)"/>').join('') +
      // データベース（円柱）
      '<path d="M1670 270 V390 A50 16 0 0 0 1770 390 V270" style="fill:var(--wall)"/><ellipse cx="1720" cy="270" rx="50" ry="16" style="fill:color-mix(in srgb, var(--second) 40%, var(--ground))"/>' +
      '<path d="M1670 310 A50 16 0 0 0 1770 310 M1670 350 A50 16 0 0 0 1770 350" ' + st('var(--ground)', 3) + '/>';
  }

  function screen(kind) {
    const tabs = (on) => '<div class="scr-tabs">' + ['ホーム', 'メニュー', '注文履歴', 'その他'].map((x, i) => '<span' + (i === on ? ' class="on"' : '') + '>' + x + '</span>').join('') + '</div>';
    const head = (x) => '<p class="scr-bar">9:41</p><div class="scr-head">' + x + '</div>';
    if (kind === 'home') return '<div class="scr" data-scr="home">' + head('バーガー店') + '<div class="scr-body"><div class="banner">モバイルオーダー</div>' +
      '<span class="tile">バーガー</span><span class="tile b">セット</span><span class="tile b">ドリンク</span><span class="tile">ポテト</span></div>' + tabs(0) + '</div>';
    if (kind === 'loading') return '<div class="scr" data-scr="loading">' + head('注文履歴') + '<div class="scr-body"><div class="spin"></div></div>' + tabs(2) + '</div>';
    return '<div class="scr" data-scr="list">' + head('注文履歴') + '<div class="scr-body">' + ORDERS.map((o, i) =>
      '<div class="ord" data-row="' + i + '"><p class="ord-m"><span data-f="date">' + o.date + '</span>　<span data-f="store">' + o.store + '</span></p>' +
      '<p class="ord-i"><span data-f="items">' + o.items + '</span></p><p class="ord-t"><span data-f="total">' + yen(o.total) + '</span></p></div>').join('') + '</div>' + tabs(2) + '</div>';
  }

  // o.cap [見出し, 補足]、o.screens [{t, kind}]、o.tap 秒、o.rows [t0, t1]（一覧の行が順に出る）
  // o.legs [{path:[点の名前…], t0, t1, ms0, ms1}]、o.ms（区間なしのときの経過時間）、o.hot [{node, t0, t1}]
  // o.card {k, rows:[{h, at}]}、o.marks [{sel, t0, t1}]（その間 .hl を付ける）、o.hook(t, me)
  function build(kit, o) {
    const { seg, eo, eio, lerp } = kit;
    const tags = Object.keys(LABEL).map((k) => '<div class="tag" data-node="' + k + '" style="left:' + N[k][0] + 'px;top:438px">' + LABEL[k] + '</div>').join('');
    const card = o.card ? '<div class="card"><p class="card-k">' + o.card.k + '</p><pre class="code">' + o.card.rows.map((r) => '<span class="row" data-at="' + (r.at || 0) + '">' + r.h + '</span>').join('') + '</pre></div>' : '';
    const kinds = (o.screens || [{ t: 0, kind: 'home' }]).map((s) => s.kind);
    kit.stage.append(kit.h('<div class="ground"><svg class="art" viewBox="0 0 1920 1080">' + net() +
      '<g class="pk"><circle class="pk-ring"/><circle class="pk-ring"/><circle class="pk-ring"/><circle class="pk-glow" r="30"/><circle class="pk-dot" r="13"/></g></svg>' + tags +
      '<div class="phone">' + Array.from(new Set(kinds)).map(screen).join('') + '</div><div class="tap"></div>' +
      '<div class="hud"><p class="hud-k">実際の経過時間（目安）</p><p class="hud-ms">0 ms</p></div>' + card +
      '<div class="cap3"><h2 class="line">' + o.cap[0] + '</h2>' + (o.cap[1] ? '<p class="sub">' + o.cap[1] + '</p>' : '') + '</div></div>'));
    const q = (x) => kit.stage.querySelector(x), qa = (x) => Array.from(kit.stage.querySelectorAll(x));
    const me = { q, qa, ms: q('.hud-ms'), dot: q('.pk-dot'), glow: q('.pk-glow'), rings: qa('.pk-ring'), tap: q('.tap'), spin: q('.spin'),
      scr: qa('[data-scr]'), rows: qa('.card .row').map((e) => ({ e, at: +e.dataset.at })), ords: qa('.ord'), tags: qa('.tag'), leds: qa('.led'),
      line: q('.cap3 .line'), sub: q('.cap3 .sub'), marks: (o.marks || []).map((m) => ({ m, els: qa(m.sel) })) };
    me.render = (t) => {
      // 画面の切り替えと、一覧の行
      let kind = kinds[0];
      for (const s of o.screens || []) if (t >= s.t) kind = s.kind;
      me.scr.forEach((e) => { e.style.display = e.dataset.scr === kind ? 'block' : 'none'; });
      if (me.spin) me.spin.style.transform = 'rotate(' + (t * 300).toFixed(0) + 'deg)';
      me.ords.forEach((e, i) => { const a = o.rows ? eo(seg(t, lerp(o.rows[0], o.rows[1], i / 3), lerp(o.rows[0], o.rows[1], (i + 1) / 3))) : 1; e.style.opacity = a; e.style.transform = 'translateY(' + ((1 - a) * 20).toFixed(1) + 'px)'; });
      // タップの輪（「注文履歴」タブの上）
      const tp = o.tap === undefined ? 0 : seg(t, o.tap, o.tap + 0.9);
      me.tap.style.left = '360px'; me.tap.style.top = '920px';
      me.tap.style.opacity = tp > 0 && tp < 1 ? (1 - tp).toFixed(2) : 0; me.tap.style.transform = 'scale(' + (0.5 + tp).toFixed(2) + ')';
      // データの点と経過時間
      const L = o.legs || [];
      let g = L[0];
      for (const l of L) if (t >= l.t0) g = l;
      let ms = o.ms || 0, pos = null;
      if (g) {
        const lin = seg(t, g.t0, g.t1);
        ms = lerp(g.ms0, g.ms1, lin);
        pos = M.along(g.path.map((k) => N[k]), eio(lin));
      }
      me.ms.textContent = ms.toFixed(0) + ' ms';
      const show = pos && !(o.hideDot);
      const proc = g && g.path.length === 1, pulse = proc ? 0.5 + 0.5 * Math.sin(t * 5) : 0;
      [me.dot, me.glow].forEach((e) => { e.style.opacity = show ? 1 : 0; if (pos) { e.setAttribute('cx', pos[0]); e.setAttribute('cy', pos[1]); } });
      me.dot.setAttribute('style', 'fill:var(--accent);opacity:' + (show ? 1 : 0)); me.dot.setAttribute('r', 13 + 5 * pulse);
      me.glow.setAttribute('style', 'fill:var(--accent);opacity:' + (show ? 0.3 + 0.15 * pulse : 0));
      const radio = show && pos[0] < 780;
      me.rings.forEach((e, k) => {
        const fr = ((t * 0.9 + k / 3) % 1 + 1) % 1;
        if (pos) { e.setAttribute('cx', pos[0]); e.setAttribute('cy', pos[1]); }
        e.setAttribute('r', 16 + 80 * fr); e.setAttribute('style', 'fill:none;stroke:var(--accent);stroke-width:3;opacity:' + (radio ? (1 - fr) * 0.85 : 0).toFixed(2));
      });
      // 光っている場所
      me.tags.forEach((e) => { e.classList.toggle('on', (o.hot || []).some((h) => h.node === e.dataset.node && t >= h.t0 && t < h.t1)); });
      me.leds.forEach((e, i) => { e.style.opacity = (0.4 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2 + i * 1.9))).toFixed(2); });
      // カードの行・印・字幕
      me.rows.forEach((r) => { r.e.style.opacity = eo(seg(t, r.at, r.at + 0.5)).toFixed(3); });
      me.marks.forEach(({ m, els }) => els.forEach((e) => e.classList.toggle('hl', t >= m.t0 && t < m.t1)));
      if (me.line) { const a = eo(seg(t, 0.2, 0.8)); me.line.style.opacity = a; me.line.style.transform = 'translateY(' + ((1 - a) * 20).toFixed(1) + 'px)'; }
      if (me.sub) { const a = eo(seg(t, 0.7, 1.3)); me.sub.style.opacity = a; }
      if (o.hook) o.hook(t, me);
    };
    return me;
  }

  // 折れ線の上の位置（p は 0〜1）
  function along(pts, p) {
    if (pts.length === 1) return pts[0];
    const ds = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); ds.push(d); L += d; }
    let g = Math.max(0, Math.min(1, p)) * L;
    for (let i = 0; i < ds.length; i++) {
      if (g <= ds[i] || i === ds.length - 1) { const k = ds[i] ? Math.min(1, g / ds[i]) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; }
      g -= ds[i];
    }
    return pts[pts.length - 1];
  }

  const SC = (def) => ({ init(kit) { this.s = build(kit, def(kit)); }, render(t) { this.s.render(t); } });
  return { N, ORDERS, yen, build, along, SC };
})();
