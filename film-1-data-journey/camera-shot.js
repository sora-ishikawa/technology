// 断面図の上をカメラで寄って、データ（光の点）が進むのを見せる一場面を組み立てる。
// o.cam: カメラのキー [{t,cx,cy,z}]、o.legs: データの進む区間（med: radio 電波 / elec 電気 / light 光 / proc 処理）
// o.photo: 左上の実物写真 {file, ar 縦横比, t0, t1?, k 見出し, c 出典}、o.words: 下の字幕、o.ui: 画面の部品を出す割合 (t)=>0〜1
W.shot = function (kit, o) {
  const { seg, eio, eo, lerp, clamp01 } = kit;
  const photo = o.photo ? '<div class="photo"><p class="photo-k">' + o.photo.k + '</p><div class="photo-img" style="height:' + Math.round(472 * o.photo.ar) + 'px;background-image:url(photos/' + o.photo.file + ')"></div><p class="photo-c">' + o.photo.c + '</p></div>' : '';
  const html = '<div class="ground"><div class="cam"><svg class="art" viewBox="0 0 6400 1080">' + W.world(kit) +
    '<g class="pk"><circle class="pk-ring"/><circle class="pk-ring"/><circle class="pk-ring"/><circle class="pk-trail"/><circle class="pk-trail"/><circle class="pk-trail"/><circle class="pk-trail"/><circle class="pk-glow"/><circle class="pk-dot"/></g></svg></div>' +
    '<div class="vignette"></div><div class="hud"><p class="hud-k">実際の経過時間（目安）</p><p class="hud-ms">0.0 ms</p><div class="leg"><span class="leg-radio">電波</span><span class="leg-elec">電気</span><span class="leg-light">光</span></div></div>' + photo + o.words + '</div>';
  kit.stage.append(kit.h(html));
  const q = (x) => kit.stage.querySelector(x), qa = (x) => Array.from(kit.stage.querySelectorAll(x));
  const me = { ph: q('.photo'), cam: q('.cam'), ms: q('.hud-ms'), pk: q('.pk'), rings: qa('.pk-ring'), trail: qa('.pk-trail'), glow: q('.pk-glow'), dot: q('.pk-dot'), leds: qa('.world-led'), ui: qa('.world-ui rect'),
    leg: { radio: q('.leg-radio'), elec: q('.leg-elec'), light: q('.leg-light') }, line: q('.cap .line'), sub: q('.cap .sub') };
  const wt = o.wt === undefined ? 0.2 : o.wt;
  me.render = (t) => {
    // カメラ
    const K = o.cam; let a = K[0], b = K[0];
    for (let i = 0; i < K.length; i++) if (t >= K[i].t) { a = K[i]; b = K[i + 1] || K[i]; }
    const u = b === a ? 0 : eio(seg(t, a.t, b.t));
    const z = lerp(a.z, b.z, u) * (1 + 0.015 * seg(t, 0, kit.dur)), cx = lerp(a.cx, b.cx, u), cy = lerp(a.cy, b.cy, u);
    me.cam.style.transform = 'translate(' + (960 - cx * z).toFixed(1) + 'px,' + (540 - cy * z).toFixed(1) + 'px) scale(' + z.toFixed(4) + ')';
    // いまの区間と、光の点の位置・経過時間
    let g = o.legs[0];
    for (const l of o.legs) if (t >= l.t0) g = l;
    const lin = seg(t, g.t0, g.t1), pos = W.along(g.pts, eio(lin)), ms = lerp(g.ms0, g.ms1, lin), med = g.med, R = 1 / z;
    me.ms.textContent = (ms < 10 ? ms.toFixed(1) : ms.toFixed(0)) + ' ms';
    me.pk.style.opacity = o.hide ? 0 : 1;
    const col = med === 'light' ? 'var(--second)' : 'var(--accent)';
    const pulse = med === 'proc' ? 0.5 + 0.5 * Math.sin(t * 5) : 0;
    me.dot.setAttribute('cx', pos[0].toFixed(1)); me.dot.setAttribute('cy', pos[1].toFixed(1));
    me.dot.setAttribute('r', ((12 + 5 * pulse) * R).toFixed(1)); me.dot.setAttribute('style', 'fill:' + col);
    me.glow.setAttribute('cx', pos[0].toFixed(1)); me.glow.setAttribute('cy', pos[1].toFixed(1));
    me.glow.setAttribute('r', ((34 + 10 * pulse) * R).toFixed(1));
    me.glow.setAttribute('style', 'fill:' + (med === 'light' ? 'var(--main)' : 'var(--accent)') + ';opacity:' + (0.3 + 0.15 * pulse).toFixed(2));
    me.trail.forEach((e, k) => {
      const pp = W.along(g.pts, eio(seg(t - 0.05 * (k + 1), g.t0, g.t1)));
      e.setAttribute('cx', pp[0].toFixed(1)); e.setAttribute('cy', pp[1].toFixed(1)); e.setAttribute('r', ((10 - 2 * k) * R).toFixed(1));
      e.setAttribute('style', 'fill:' + col + ';opacity:' + (med === 'proc' || lin <= 0 || lin >= 1 ? 0 : 0.5 - 0.1 * k));
    });
    me.rings.forEach((e, k) => {
      const fr = ((t * 0.9 + k / 3) % 1 + 1) % 1;
      e.setAttribute('cx', pos[0].toFixed(1)); e.setAttribute('cy', pos[1].toFixed(1)); e.setAttribute('r', ((16 + 96 * fr) * R).toFixed(1));
      e.setAttribute('style', 'fill:none;stroke:var(--accent);stroke-width:' + (3 * R).toFixed(2) + ';opacity:' + (med === 'radio' ? (1 - fr) * 0.85 : 0).toFixed(2));
    });
    // 右上の札：いま何で運んでいるか
    for (const key in me.leg) {
      const on = !o.hide && (key === med || (med === 'proc' && key === 'elec'));
      me.leg[key].style.opacity = on ? 1 : 0.35;
      me.leg[key].style.background = on ? 'color-mix(in srgb, var(--accent) 30%, transparent)' : 'transparent';
    }
    me.leds.forEach((e, i) => { e.style.opacity = (0.45 + 0.4 * (0.5 + 0.5 * Math.sin(t * 1.6 + i * 1.7))).toFixed(2); });
    const rv = o.ui ? o.ui(t) : 0;
    me.ui.forEach((e, i) => { e.style.opacity = clamp01(rv * me.ui.length - i).toFixed(2); });
    // 写真と字幕
    if (me.ph) { const p = o.photo, a3 = eo(seg(t, p.t0, p.t0 + 0.5)) * (p.t1 ? 1 - seg(t, p.t1 - 0.4, p.t1) : 1); me.ph.style.opacity = a3; me.ph.style.transform = 'translateY(' + ((1 - a3) * -16).toFixed(1) + 'px)'; }
    if (me.line) { const a1 = eo(seg(t, wt, wt + 0.6)); me.line.style.opacity = a1; me.line.style.transform = 'translateY(' + ((1 - a1) * 24).toFixed(1) + 'px)'; }
    if (me.sub) { const a2 = eo(seg(t, wt + 0.5, wt + 1.1)); me.sub.style.opacity = a2; me.sub.style.transform = 'translateY(' + ((1 - a2) * 24).toFixed(1) + 'px)'; }
  };
  return me;
};
