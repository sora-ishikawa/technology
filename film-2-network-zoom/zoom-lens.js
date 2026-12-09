// 全景の上をカメラで寄り、その場所の「拡大の窓」を開く仕組みと、小さな部品。
Object.assign(W, {
  // 1 場面を組み立てる。
  // o.cam: [{t, cx, cy, z}] 画面の真ん中に来る世界の点と倍率 / o.spot: 拡大する場所（世界の座標、または t を受ける関数）
  // o.panel: {x, y, w, h, title, at, out} 拡大の窓（h は見出しを除いた中身の高さ）/ o.svg・o.html: 窓の中身（窓の座標）
  // o.wsvg: 世界に重ねる絵（動く点など）/ o.shtml: 画面に重ねる HTML / o.map: false で左上の全体図を出さない / o.words: 字幕
  lens(k, o) {
    const { seg, eo, eio, lerp } = k, P = o.panel;
    let html = '<div class="ground"><div class="cam"><svg class="art" viewBox="0 0 6400 1080">' + W.world(k) + '<g>' + (o.wsvg || '') + '</g></svg></div><div class="vignette"></div>';
    if (P) html += '<svg class="art lead" viewBox="0 0 1920 1080"><path class="lead-line" style="fill:none;stroke:var(--accent);stroke-width:4;stroke-dasharray:12 9"/><circle class="lead-ring" r="44" style="fill:none;stroke:var(--accent);stroke-width:5"/></svg>';
    html += o.shtml || '';
    if (P) html += '<div class="lens" style="left:' + P.x + 'px;top:' + P.y + 'px;width:' + P.w + 'px"><p class="lens-k">' + P.title + '</p><div class="lens-body" style="height:' + P.h + 'px"><svg viewBox="0 0 ' + P.w + ' ' + P.h + '">' + (o.svg || '') + '</svg>' + (o.html || '') + '</div></div>';
    if (o.map !== false) html += '<div class="map-back"></div><div class="map"><svg viewBox="0 0 6400 1080" preserveAspectRatio="none">' + W.world(k) + '</svg><div class="map-view"></div></div><p class="map-k">全体の中の位置</p>';
    html += (o.words || '') + '</div>';
    k.stage.append(k.h(html));
    const q = (s) => k.stage.querySelector(s), qa = (s) => Array.from(k.stage.querySelectorAll(s));
    const items = qa('[data-at]').filter((e) => !e.classList.contains('flow')).map((e) => ({ e, at: +e.dataset.at, out: e.dataset.out ? +e.dataset.out : 0 }));
    const flows = qa('.flow').map((e) => { const L = e.getTotalLength(); e.style.strokeDasharray = '90 ' + (L + 200).toFixed(0); return { e, L, at: +e.dataset.at, dur: +e.dataset.dur }; });
    const leds = qa('.world-led, .led'), cam = q('.cam'), lens = q('.lens'), line = q('.lead-line'), ring = q('.lead-ring'), view = q('.map-view');
    const cap = [q('.cap .line'), q('.cap .sub')];
    const me = { z: 1, tx: 0, ty: 0, q, qa };
    me.scr = (p) => [p[0] * me.z + me.tx, p[1] * me.z + me.ty];
    // 世界に重ねた点などを、画面の上で同じ大きさに見えるように置く
    me.put = (g, p, on, dy) => { g.setAttribute('transform', 'translate(' + p[0].toFixed(1) + ' ' + (p[1] + (dy || 0) / me.z).toFixed(1) + ') scale(' + (1 / me.z).toFixed(4) + ')'); g.style.opacity = on; };
    me.render = (t) => {
      const C = o.cam; let a = C[0], b = C[0];
      for (let i = 0; i < C.length; i++) if (t >= C[i].t) { a = C[i]; b = C[i + 1] || C[i]; }
      const u = b === a ? 0 : eio(seg(t, a.t, b.t));
      me.z = lerp(a.z, b.z, u) * (1 + 0.012 * seg(t, 0, k.dur));
      me.tx = 960 - lerp(a.cx, b.cx, u) * me.z; me.ty = 540 - lerp(a.cy, b.cy, u) * me.z;
      cam.style.transform = 'translate(' + me.tx.toFixed(1) + 'px,' + me.ty.toFixed(1) + 'px) scale(' + me.z.toFixed(4) + ')';
      for (const i of items) i.e.style.opacity = (eo(seg(t, i.at, i.at + 0.45)) * (i.out ? 1 - seg(t, i.out, i.out + 0.35) : 1)).toFixed(3);
      for (const f of flows) { const p = seg(t, f.at, f.at + f.dur); f.e.style.strokeDashoffset = (90 - p * (f.L + 90)).toFixed(1); f.e.style.opacity = p > 0 && p < 1 ? 1 : 0; }
      leds.forEach((e, i) => { e.style.opacity = (0.5 + 0.4 * Math.sin(t * 1.8 + i * 1.7)).toFixed(2); });
      if (P) {
        const op = eo(seg(t, P.at, P.at + 0.5)) * (P.out ? 1 - seg(t, P.out, P.out + 0.4) : 1);
        lens.style.opacity = op.toFixed(3); lens.style.transform = 'scale(' + (0.96 + 0.04 * op).toFixed(4) + ')';
        const s = me.scr(typeof o.spot === 'function' ? o.spot(t) : o.spot), bottom = P.y + 56 + P.h;
        const cl = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
        const e = P.x > s[0] + 60 ? [P.x, cl(s[1], P.y + 40, bottom - 40)] : [cl(s[0], P.x + 40, P.x + P.w - 40), bottom];
        const d = Math.hypot(e[0] - s[0], e[1] - s[1]) || 1, rr = 44 + 3 * Math.sin(t * 3);
        ring.setAttribute('cx', s[0].toFixed(1)); ring.setAttribute('cy', s[1].toFixed(1)); ring.setAttribute('r', rr.toFixed(1));
        line.setAttribute('d', 'M' + (s[0] + (e[0] - s[0]) * rr / d).toFixed(1) + ' ' + (s[1] + (e[1] - s[1]) * rr / d).toFixed(1) + ' L' + e[0].toFixed(1) + ' ' + e[1].toFixed(1));
        q('.lead').style.opacity = op.toFixed(3);
      }
      if (view) {
        const m = 480 / 6400;
        view.style.left = (-me.tx / me.z * m).toFixed(1) + 'px'; view.style.top = (-me.ty / me.z * m).toFixed(1) + 'px';
        view.style.width = (1920 / me.z * m).toFixed(1) + 'px'; view.style.height = (1080 / me.z * m).toFixed(1) + 'px';
      }
      cap.forEach((e, i) => { if (!e) return; const a2 = eo(seg(t, 0.2 + i * 0.5, 0.8 + i * 0.5)); e.style.opacity = a2; e.style.transform = 'translateY(' + ((1 - a2) * 24).toFixed(1) + 'px)'; });
    };
    return me;
  },
  // 全景の 5 か所の札（全体とまとめの場面）。[札の x, 札の y, 文字, 世界の x, 世界の y, 出る秒]
  marks(list) {
    let svg = '<svg class="art" viewBox="0 0 1920 1080">', html = '';
    list.forEach(([x, y, txt, wx, wy, at]) => {
      const sx = wx * 0.3, sy = wy * 0.3 + 372; // 全景のカメラ（cx 3200, cy 560, z 0.3）での位置
      svg += '<g data-at="' + at + '"><path d="M' + x + ' ' + (y + 30) + ' L' + sx + ' ' + sy + '" style="fill:none;stroke:var(--accent);stroke-width:3;stroke-dasharray:8 6"/><circle cx="' + sx + '" cy="' + sy + '" r="9" style="fill:var(--accent)"/></g>';
      html += W.tag(x, y, txt, at, 'hi');
    });
    return svg + '</svg>' + html;
  },
  // 線が建物の看板を横切らないように、⑤ と ⑦ は札をずらし、建物の中（機器・サーバー）を指す
  MARKS: [[200, 250, '①〜③ 名前を番号に', 450, 425], [430, 320, '④ 小分けにする', 1400, 322], [1000, 250, '⑤ 道を選ぶ', 2440, 450], [1155, 320, '⑥ 暗号化する', 3850, 820], [1450, 250, '⑦ 組み立て直す', 5457, 450]],
  // 動くデータの点（世界に重ねる）
  pk(cls) { return '<g class="' + cls + '" style="opacity:0"><circle r="30" style="fill:var(--main);opacity:.45"/><circle r="12" style="fill:var(--second)"/></g>'; },
  // 鍵（閉じた形）。.lk-sh が掛け金で、上にずらすと開く
  lock(cls) { return '<g class="' + cls + '"><path class="lk-sh" d="M-11 -2 V-13 a11 11 0 0 1 22 0 V-2" style="fill:none;stroke:var(--accent);stroke-width:5"/><rect x="-17" y="-3" width="34" height="26" rx="5" style="fill:var(--accent)"/><circle cx="0" cy="9" r="4" style="fill:var(--ground)"/></g>'; },
  // サーバーの絵：y が底
  server(x, y, cls, o) {
    o = o || {}; const w = o.w || 140, h = o.h || 190, col = o.col || 'var(--main)', L = x - w / 2, T = y - h;
    let s = '<g class="' + cls + '"><rect x="' + (L + 10) + '" y="' + (y - 4) + '" width="' + w + '" height="12" rx="6" style="fill:var(--shade)"/>' +
      '<rect x="' + L + '" y="' + T + '" width="' + w + '" height="' + h + '" rx="10" style="fill:var(--case)"/>' +
      '<rect x="' + (L + w - 18) + '" y="' + (T + 8) + '" width="12" height="' + (h - 16) + '" rx="5" style="fill:var(--case-dark)"/>' +
      '<rect x="' + L + '" y="' + T + '" width="' + w + '" height="12" rx="6" style="fill:' + col + '"/>';
    for (let i = 0; i < Math.floor((h - 30) / 40); i++) {
      const yy = T + 24 + i * 40;
      s += '<rect x="' + (L + 12) + '" y="' + yy + '" width="' + (w - 38) + '" height="30" rx="4" style="fill:var(--slot)"/>' +
        '<circle class="led" cx="' + (L + 26) + '" cy="' + (yy + 15) + '" r="5" style="fill:' + (i % 2 ? 'var(--accent)' : col) + '"/>' +
        '<path d="M' + (L + 42) + ' ' + (yy + 10) + ' h' + (w - 80) + ' M' + (L + 42) + ' ' + (yy + 20) + ' h' + (w - 96) + '" style="stroke:var(--case-dark);stroke-width:3"/>';
    }
    return s + '</g>';
  },
  wire(d, at, col) { return '<path data-at="' + at + '" d="' + d + '" style="fill:none;stroke:' + (col || 'var(--wire)') + ';stroke-width:6;stroke-linecap:round;stroke-linejoin:round"/>'; },
  flow(d, at, dur, col) { return '<path class="flow" data-at="' + at + '" data-dur="' + (dur || 0.8) + '" d="' + d + '" style="fill:none;stroke:' + (col || 'var(--second)') + ';stroke-width:12;stroke-linecap:round;stroke-linejoin:round"/>'; },
  // 札：中心が (x, y)。kind は mn（青緑）/ hi（黄）/ sm（小）を空白で並べる
  tag(x, y, text, at, kind, cls) { return '<div class="tag ' + (kind || '') + ' ' + (cls || '') + '"' + (at === null ? '' : ' data-at="' + at + '"') + ' style="left:' + x + 'px;top:' + y + 'px">' + text + '</div>'; },
  // 3 次ベジェの上の点
  bz(a, b, c, d, u) { const v = 1 - u; return [0, 1].map((i) => v * v * v * a[i] + 3 * v * v * u * b[i] + 3 * v * u * u * c[i] + u * u * u * d[i]); },
});
