// 寄り道の場面（時間を止めて図で説明する）の部品と組み立て。
// 図は 1920×1080 の座標でそのまま描き、data-at の秒で順に現れる。
Object.assign(W, {
  ic: {
    house(x, y, at) { return '<g' + (at !== undefined ? ' data-at="' + at + '"' : '') + ' transform="translate(' + x + ' ' + y + ')"><path d="M-44 0 L0 -36 L44 0 Z" style="fill:color-mix(in srgb, var(--accent) 30%, var(--ground))"/><rect x="-34" y="0" width="68" height="50" style="fill:var(--wall)"/><rect x="-10" y="20" width="20" height="30" style="fill:var(--lit)"/></g>'; },
    pole(x, top, bot) { return '<rect x="' + (x - 6) + '" y="' + top + '" width="12" height="' + (bot - top) + '" style="fill:var(--steel)"/><rect x="' + (x - 34) + '" y="' + (top + 14) + '" width="68" height="8" style="fill:var(--steel)"/>'; },
    // 通信会社の建物：窓が少ない、屋上にアンテナ、会社の色の帯とマーク、中の機器のランプ（普通の建物と見分けるため）
    carrier(x, y, w, h, col) {
      col = col || 'var(--main)';
      const L = x - w / 2, T = y - h, m = x + w / 2 - 30;
      let s = '<path d="M' + (m - 14) + ' ' + T + ' L' + m + ' ' + (T - 66) + ' L' + (m + 14) + ' ' + T + ' M' + (m - 9) + ' ' + (T - 22) + ' H' + (m + 9) + ' M' + (m - 5) + ' ' + (T - 44) + ' H' + (m + 5) + '" style="fill:none;stroke:var(--steel);stroke-width:5;stroke-linejoin:round"/>' +
        '<rect x="' + (m - 20) + '" y="' + (T - 62) + '" width="8" height="20" style="fill:var(--steel)"/><rect x="' + (m + 12) + '" y="' + (T - 62) + '" width="8" height="20" style="fill:var(--steel)"/>' +
        '<rect x="' + L + '" y="' + T + '" width="' + w + '" height="' + h + '" style="fill:color-mix(in srgb, var(--second) 30%, var(--ground))"/>' +
        '<rect x="' + L + '" y="' + T + '" width="' + w + '" height="20" style="fill:' + col + '"/>' +
        '<circle cx="' + (L + 40) + '" cy="' + (T + 58) + '" r="17" style="fill:none;stroke:' + col + ';stroke-width:6"/>' +
        '<rect x="' + (L + 14) + '" y="' + (y - 64) + '" width="' + (w - 28) + '" height="40" rx="4" style="fill:var(--ground)"/>';
      for (let i = 0; i < Math.floor((w - 40) / 22); i++) s += '<circle cx="' + (L + 28 + i * 22) + '" cy="' + (y - 44) + '" r="5" style="fill:' + (i % 3 === 1 ? 'var(--accent)' : col) + '"/>';
      return s;
    },
    bldg(x, y, w, h, col) {
      let s = '<rect x="' + (x - w / 2) + '" y="' + (y - h) + '" width="' + w + '" height="' + h + '" style="fill:var(--wall);stroke:' + (col || 'none') + ';stroke-width:4"/>';
      for (let r = 0; r < Math.floor((h - 30) / 46); r++) for (let c = 0; c < Math.floor((w - 20) / 44); c++) s += '<rect x="' + (x - w / 2 + 16 + c * 44) + '" y="' + (y - h + 18 + r * 46) + '" width="26" height="24" style="fill:var(--lit)"/>';
      return s;
    },
    lab(x, y, t, at, col) {
      let w = 44; for (const ch of t) w += ch.charCodeAt(0) > 255 ? 30 : 17;
      return '<g data-at="' + at + '"><rect x="' + (x - w / 2).toFixed(0) + '" y="' + (y - 28) + '" width="' + w + '" height="56" rx="28" style="fill:var(--ground);stroke:' + (col || 'var(--steel)') + ';stroke-width:3"/><text x="' + x + '" y="' + (y + 11) + '" text-anchor="middle" style="fill:var(--second);font-size:30px;font-weight:700">' + t + '</text></g>';
    },
    wire(d, at, col, w, dash) { return '<path data-at="' + at + '" d="' + d + '" style="fill:none;stroke:' + (col || 'var(--main)') + ';stroke-width:' + (w || 6) + ';stroke-linecap:round;stroke-linejoin:round' + (dash ? ';stroke-dasharray:' + dash : '') + '"/>'; },
    flow(d, at, dur) { return '<path class="flow" data-at="' + at + '" data-dur="' + (dur || 1.6) + '" d="' + d + '" style="fill:none;stroke:var(--second);stroke-width:10;stroke-linecap:round;stroke-linejoin:round"/>'; },
    rings(x, y, at) { let s = ''; for (let k = 0; k < 3; k++) s += '<circle class="ring" data-at="' + at + '" data-k="' + k + '" cx="' + x + '" cy="' + y + '" r="20" style="fill:none;stroke:var(--accent);stroke-width:4"/>'; return s; },
  },
  // 寄り道の場面：時間（ms）は止め、図を順に見せる
  board(kit, o) {
    const { seg, eo } = kit;
    kit.stage.append(kit.h('<div class="ground"><svg class="art" viewBox="0 0 1920 1080">' + o.svg + '</svg><div class="vignette"></div><div class="aside-tag">寄り道：時間を止めて説明</div>' + o.words + '</div>'));
    const all = (x) => Array.from(kit.stage.querySelectorAll(x));
    const items = all('[data-at]').map((e) => ({ e, at: +e.getAttribute('data-at') }));
    const flows = all('.flow').map((e) => ({ e, L: 0, at: +e.getAttribute('data-at'), dur: +e.getAttribute('data-dur') }));
    const rings = all('.ring').map((e) => ({ e, at: +e.getAttribute('data-at'), k: +e.getAttribute('data-k') }));
    const line = kit.stage.querySelector('.cap .line'), sub = kit.stage.querySelector('.cap .sub');
    return {
      render(t) {
        for (const i of items) i.e.style.opacity = eo(seg(t, i.at, i.at + 0.5)).toFixed(3);
        for (const f of flows) {
          // 線の長さは場面が見えてから測る（隠れている間は測れないブラウザがある）
          if (!f.L) { f.L = f.e.getTotalLength(); f.e.style.strokeDasharray = '80 ' + (f.L + 80).toFixed(0); }
          const p = t < f.at ? 0 : ((t - f.at) / f.dur) % 1;
          f.e.style.strokeDashoffset = (80 - p * (f.L + 80)).toFixed(1);
        }
        for (const r of rings) { const fr = ((t * 0.9 + r.k / 3) % 1 + 1) % 1; r.e.setAttribute('r', (20 + 80 * fr).toFixed(1)); r.e.style.opacity = t < r.at ? 0 : ((1 - fr) * 0.9).toFixed(2); }
        if (line) { const a = eo(seg(t, 0.1, 0.7)); line.style.opacity = a; line.style.transform = 'translateY(' + ((1 - a) * 24).toFixed(1) + 'px)'; }
        if (sub) { const a = eo(seg(t, 0.6, 1.2)); sub.style.opacity = a; sub.style.transform = 'translateY(' + ((1 - a) * 24).toFixed(1) + 'px)'; }
      },
    };
  },
});
