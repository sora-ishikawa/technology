// 3・4 本目の舞台を組み立てる：スマホ（左）、通る道（右上）、中身のカード（右下）、経過時間（右上）。
// 例のアプリ・ドメイン・IP アドレスは架空（example ドメインと説明用のアドレス）。
window.M = (() => {
  const st = (c, w) => 'style="fill:none;stroke:' + c + ';stroke-width:' + w + ';stroke-linecap:round;stroke-linejoin:round"';
  // 通る道の絵（(x, y) が中心）
  const ICON = {
    tower: (x, y) => '<path d="M' + (x - 20) + ' ' + (y + 70) + ' L' + x + ' ' + (y - 68) + ' L' + (x + 20) + ' ' + (y + 70) + ' M' + (x - 14) + ' ' + (y + 30) + ' H' + (x + 14) + ' M' + (x - 8) + ' ' + (y - 18) + ' H' + (x + 8) + ' M' + (x - 12) + ' ' + (y - 68) + ' V' + (y - 90) + ' M' + (x + 12) + ' ' + (y - 68) + ' V' + (y - 90) + '" ' + st('var(--steel)', 6) + '/>',
    carrier: (x, y) => '<rect x="' + (x - 60) + '" y="' + (y - 62) + '" width="120" height="130" style="fill:var(--wall)"/><rect x="' + (x - 60) + '" y="' + (y - 62) + '" width="120" height="16" style="fill:var(--main)"/><rect x="' + (x - 44) + '" y="' + (y + 20) + '" width="88" height="30" rx="4" style="fill:var(--ground)"/>',
    server: (x, y) => '<rect x="' + (x - 40) + '" y="' + (y - 76) + '" width="80" height="150" rx="6" style="fill:var(--ground);stroke:var(--accent);stroke-width:4"/>' +
      [0, 1, 2, 3].map((k) => '<rect x="' + (x - 28) + '" y="' + (y - 60 + k * 32) + '" width="56" height="16" style="fill:color-mix(in srgb, var(--second) 18%, var(--ground))"/><circle class="led" cx="' + (x + 20) + '" cy="' + (y - 52 + k * 32) + '" r="4" style="fill:var(--main)"/>').join(''),
    db: (x, y) => '<path d="M' + (x - 50) + ' ' + (y - 60) + ' V' + (y + 60) + ' A50 16 0 0 0 ' + (x + 50) + ' ' + (y + 60) + ' V' + (y - 60) + '" style="fill:var(--wall)"/><ellipse cx="' + x + '" cy="' + (y - 60) + '" rx="50" ry="16" style="fill:color-mix(in srgb, var(--second) 40%, var(--ground))"/>' +
      '<path d="M' + (x - 50) + ' ' + (y - 20) + ' A50 16 0 0 0 ' + (x + 50) + ' ' + (y - 20) + ' M' + (x - 50) + ' ' + (y + 20) + ' A50 16 0 0 0 ' + (x + 50) + ' ' + (y + 20) + '" ' + st('var(--ground)', 3) + '/>',
    pay: (x, y) => '<rect x="' + (x - 55) + '" y="' + (y - 62) + '" width="110" height="128" style="fill:var(--wall)"/><rect x="' + (x - 38) + '" y="' + (y - 24) + '" width="76" height="50" rx="7" style="fill:var(--accent)"/><rect x="' + (x - 38) + '" y="' + (y - 12) + '" width="76" height="9" style="fill:var(--ground)"/>',
    store: (x, y) => '<rect x="' + (x - 58) + '" y="' + (y - 30) + '" width="116" height="96" style="fill:var(--wall)"/><path d="M' + (x - 68) + ' ' + (y - 30) + ' L' + (x - 56) + ' ' + (y - 64) + ' H' + (x + 56) + ' L' + (x + 68) + ' ' + (y - 30) + ' Z" style="fill:#C8402F"/>' +
      '<rect x="' + (x - 16) + '" y="' + (y + 10) + '" width="32" height="56" style="fill:var(--ground)"/><rect x="' + (x + 24) + '" y="' + (y - 14) + '" width="26" height="20" rx="3" style="fill:var(--lit)"/>',
  };
  // 3 本目の並び。4 本目は M.use() で別の並びに替える
  let L = {
    nodes: { phone: [540, 330], tower: [790, 330], carrier: [1080, 330], server: [1440, 330], db: [1720, 330] },
    labels: { tower: '基地局', carrier: '通信会社', server: 'API サーバー', db: 'データベース' },
    dc: [1320, 226, 520, 224, 1580, 'middle'], lines: ['M790 330 H1440', 'M1440 330 H1720'],
  };
  const use = (layout) => { L = layout; };
  const tagY = (k) => L.nodes[k][1] + 108;

  function net() {
    const [x, y, w, h, lx, la] = L.dc;
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" ' + st('var(--steel)', 3) + ' stroke-dasharray="14 10"/>' +
      '<text x="' + lx + '" y="' + (y - 12) + '" text-anchor="' + la + '" style="fill:var(--second);font-size:24px;opacity:.8">データセンター</text>' +
      L.lines.map((d) => '<path d="' + d + '" ' + st('var(--main)', 6) + '/>').join('') +
      '<path d="M552 ' + L.nodes.tower[1] + ' H' + (L.nodes.tower[0] - 20) + '" ' + st('var(--steel)', 3) + ' stroke-dasharray="6 12"/>' +
      Object.keys(L.labels).map((k) => ICON[k](L.nodes[k][0], L.nodes[k][1])).join('');
  }

  // スマホの画面。種類ごとに HTML を返す（4 本目は M.screens に足す）
  const tabs = (on) => '<div class="scr-tabs">' + ['ホーム', 'メニュー', '注文履歴', 'その他'].map((x, i) => '<span' + (i === on ? ' class="on"' : '') + '>' + x + '</span>').join('') + '</div>';
  const head = (x) => '<p class="scr-bar">9:41</p><div class="scr-head">' + x + '</div>';
  const ORDERS = [
    { date: '12/08 12:31', store: '駅前店', items: 'バーガーセット', total: 890 },
    { date: '12/05 08:10', store: '駅前店', items: '朝のセット', total: 450 },
    { date: '11/30 19:02', store: '国道店', items: 'バーガー 2 個・ポテト', total: 1240 },
  ];
  const yen = (n) => '¥' + n.toLocaleString('ja-JP');
  const screens = {
    home: () => head('バーガー店') + '<div class="scr-body"><div class="banner">モバイルオーダー</div><span class="tile">バーガー</span><span class="tile b">セット</span><span class="tile b">ドリンク</span><span class="tile">ポテト</span></div>' + tabs(0),
    loading: () => head('注文履歴') + '<div class="scr-body"><div class="spin"></div></div>' + tabs(2),
    list: () => head('注文履歴') + '<div class="scr-body">' + ORDERS.map((o, i) =>
      '<div class="ord" data-row="' + i + '"><p class="ord-m"><span data-f="date">' + o.date + '</span>　<span data-f="store">' + o.store + '</span></p>' +
      '<p class="ord-i"><span data-f="items">' + o.items + '</span></p><p class="ord-t"><span data-f="total">' + yen(o.total) + '</span></p></div>').join('') + '</div>' + tabs(2),
  };

  // 折れ線の上の位置（p は 0〜1）
  function along(pts, p) {
    if (pts.length === 1) return pts[0];
    const ds = []; let len = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); ds.push(d); len += d; }
    let g = Math.max(0, Math.min(1, p)) * len;
    for (let i = 0; i < ds.length; i++) {
      if (g <= ds[i] || i === ds.length - 1) { const k = ds[i] ? Math.min(1, g / ds[i]) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; }
      g -= ds[i];
    }
    return pts[pts.length - 1];
  }
  // 2 次ベジェ曲線を点の列にする（弧の道を光の点が進むため）
  const curve = (a, c, b, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n, v = 1 - u; return [v * v * a[0] + 2 * v * u * c[0] + u * u * b[0], v * v * a[1] + 2 * v * u * c[1] + u * u * b[1]]; });
  // 区間の道：点の名前か、点の列
  const pts = (path) => path.reduce((a, k) => a.concat(typeof k === 'string' ? [L.nodes[k]] : k), []);

  // o.cap [見出し, 補足]、o.screens [{t, kind}]、o.tap 秒・o.tapAt [x, y]、o.rows [t0, t1]（一覧の行が順に出る）
  // o.legs [{path, t0, t1, ms0, ms1}]、o.ms（区間なしのときの経過時間）、o.hideDot、o.hot [{node, t0, t1}]
  // o.card {k, rows:[{h, at}], w}、o.marks [{sel, t0, t1}]（その間 .hl を付ける）、o.extra（追加の HTML）、o.hook(t, me)
  function build(kit, o) {
    const { seg, eo, eio, lerp } = kit;
    const tags = Object.keys(L.labels).map((k) => '<div class="tag" data-node="' + k + '" style="left:' + L.nodes[k][0] + 'px;top:' + tagY(k) + 'px">' + L.labels[k] + '</div>').join('');
    const card = o.card ? '<div class="card"' + (o.card.w ? ' style="width:' + o.card.w + 'px"' : '') + '><p class="card-k">' + o.card.k + '</p><pre class="code">' + o.card.rows.map((r) => '<span class="row" data-at="' + (r.at || 0) + '">' + r.h + '</span>').join('') + '</pre></div>' : '';
    const kinds = Array.from(new Set((o.screens || [{ t: 0, kind: 'home' }]).map((s) => s.kind)));
    kit.stage.append(kit.h('<div class="ground"><svg class="art" viewBox="0 0 1920 1080">' + net() +
      '<g class="pk"><circle class="pk-ring"/><circle class="pk-ring"/><circle class="pk-ring"/><circle class="pk-glow" r="30"/><circle class="pk-dot" r="13"/></g></svg>' + tags +
      '<div class="phone">' + kinds.map((k) => '<div class="scr" data-scr="' + k + '">' + screens[k]() + '</div>').join('') + '</div><div class="tap"></div>' +
      '<div class="hud"><p class="hud-k">実際の経過時間（目安）</p><p class="hud-ms">0 ms</p></div>' + card + (o.extra || '') +
      '<div class="cap3"><h2 class="line">' + o.cap[0] + '</h2>' + (o.cap[1] ? '<p class="sub">' + o.cap[1] + '</p>' : '') + '</div></div>'));
    const q = (x) => kit.stage.querySelector(x), qa = (x) => Array.from(kit.stage.querySelectorAll(x));
    const me = { q, qa, ms: q('.hud-ms'), dot: q('.pk-dot'), glow: q('.pk-glow'), rings: qa('.pk-ring'), tap: q('.tap'), spins: qa('.spin'),
      scr: qa('[data-scr]'), rows: qa('.card .row').map((e) => ({ e, at: +e.dataset.at })), ords: qa('.ord'), tags: qa('.tag'), leds: qa('.led'),
      line: q('.cap3 .line'), sub: q('.cap3 .sub'), marks: (o.marks || []).map((m) => ({ m, els: qa(m.sel) })) };
    const legs = (o.legs || []).map((l) => Object.assign({ pts: pts(l.path) }, l));
    const tapAt = o.tapAt || [360, 920];
    me.tap.style.left = tapAt[0] + 'px'; me.tap.style.top = tapAt[1] + 'px';
    me.render = (t) => {
      // 画面の切り替えと、一覧の行
      let kind = kinds[0];
      for (const s of o.screens || []) if (t >= s.t) kind = s.kind;
      me.scr.forEach((e) => { e.style.display = e.dataset.scr === kind ? 'block' : 'none'; });
      me.spins.forEach((e) => { e.style.transform = 'rotate(' + (t * 300).toFixed(0) + 'deg)'; });
      me.ords.forEach((e, i) => { const a = o.rows ? eo(seg(t, lerp(o.rows[0], o.rows[1], i / 3), lerp(o.rows[0], o.rows[1], (i + 1) / 3))) : 1; e.style.opacity = a; e.style.transform = 'translateY(' + ((1 - a) * 20).toFixed(1) + 'px)'; });
      // タップの輪
      const tp = o.tap === undefined ? 0 : seg(t, o.tap, o.tap + 0.9);
      me.tap.style.opacity = tp > 0 && tp < 1 ? (1 - tp).toFixed(2) : 0; me.tap.style.transform = 'scale(' + (0.5 + tp).toFixed(2) + ')';
      // データの点と経過時間
      let g = legs[0];
      for (const l of legs) if (t >= l.t0) g = l;
      let ms = o.ms || 0, pos = null;
      if (g) { const lin = seg(t, g.t0, g.t1); ms = lerp(g.ms0, g.ms1, lin); pos = along(g.pts, eio(lin)); }
      me.ms.textContent = ms.toFixed(0) + ' ms';
      const show = !!pos && !o.hideDot;
      const pulse = g && g.pts.length === 1 ? 0.5 + 0.5 * Math.sin(t * 5) : 0;
      if (pos) [me.dot, me.glow].concat(me.rings).forEach((e) => { e.setAttribute('cx', pos[0]); e.setAttribute('cy', pos[1]); });
      me.dot.setAttribute('style', 'fill:var(--accent);opacity:' + (show ? 1 : 0)); me.dot.setAttribute('r', 13 + 5 * pulse);
      me.glow.setAttribute('style', 'fill:var(--accent);opacity:' + (show ? 0.3 + 0.15 * pulse : 0));
      const radio = show && pos[0] < L.nodes.tower[0] - 10;
      me.rings.forEach((e, k) => {
        const fr = ((t * 0.9 + k / 3) % 1 + 1) % 1;
        e.setAttribute('r', 16 + 80 * fr); e.setAttribute('style', 'fill:none;stroke:var(--accent);stroke-width:3;opacity:' + (radio ? (1 - fr) * 0.85 : 0).toFixed(2));
      });
      // 光っている場所
      me.tags.forEach((e) => { e.classList.toggle('on', (o.hot || []).some((h) => h.node === e.dataset.node && t >= h.t0 && t < h.t1)); });
      me.leds.forEach((e, i) => { e.style.opacity = (0.4 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2 + i * 1.9))).toFixed(2); });
      // カードの行・印・字幕
      me.rows.forEach((r) => { r.e.style.opacity = eo(seg(t, r.at, r.at + 0.5)).toFixed(3); });
      me.marks.forEach(({ m, els }) => els.forEach((e) => e.classList.toggle('hl', t >= m.t0 && t < m.t1)));
      if (me.line) { const a = eo(seg(t, 0.2, 0.8)); me.line.style.opacity = a; me.line.style.transform = 'translateY(' + ((1 - a) * 20).toFixed(1) + 'px)'; }
      if (me.sub) me.sub.style.opacity = eo(seg(t, 0.7, 1.3));
      if (o.hook) o.hook(t, me);
    };
    return me;
  }

  const SC = (def) => ({ init(kit) { this.s = build(kit, def(kit)); }, render(t) { this.s.render(t); } });
  return { ORDERS, yen, head, tabs, screens, use, curve, build, along, SC };
})();
