// 前半：全体 → ① URL → ② DNS → ③ 覚えておく（家のパソコンと通信会社の建物）
const WIDE = [{ t: 0, cx: 3200, cy: 560, z: 0.3 }];
const CAP = (line, sub, note) => '<div class="words cap"><h2 class="line">' + line + '</h2><p class="sub">' + sub + (note ? '<span class="note">' + note + '</span>' : '') + '</p></div>';

FILM.scene('whole', {
  name: '全体', dur: 6,
  init(k) {
    this.v = W.lens(k, {
      cam: WIDE, map: false, wsvg: W.pk('whole-pk'),
      shtml: W.marks(W.MARKS.map((m, i) => m.concat(1.0 + i * 0.35))),
      words: CAP('通る道の上で、何が起きているか', '1 本目と同じ道を、場所ごとに拡大して見る'),
    });
    this.pk = this.v.q('.whole-pk');
  },
  render(t) {
    const { seg, eio } = FILM.kit;
    this.v.render(t);
    this.v.put(this.pk, W.along(W.R.all, eio(seg(t, 0.6, 5.6))), seg(t, 0.4, 0.8));
  },
});

FILM.scene('url', {
  name: 'URL', dur: 8,
  init(k) {
    k.css('.url-bar{position:absolute;left:30px;top:36px;width:840px;box-sizing:border-box;padding:22px 26px;border-radius:14px;background:var(--screen);color:var(--ground);font-size:40px;white-space:nowrap}' +
      '.url-p{position:relative}.url-p::after{content:"";position:absolute;left:0;right:0;bottom:-10px;height:6px;border-radius:3px;background:var(--accent);transform:scaleX(var(--m,0));transform-origin:0 50%}' +
      '.url-rows{position:absolute;left:30px;top:186px;display:flex;flex-direction:column;gap:26px}.url-row{display:flex;align-items:center;gap:18px;font-size:30px;font-weight:700}' +
      '.chip{padding:4px 14px;border-radius:10px;border:3px solid var(--main);font-size:28px;font-weight:700}');
    const parts = [['https://', 'やりとりの決まり（暗号化して送る）'], ['app.example.com', 'サーバーの名前（ドメイン）'], ['/orders', 'サーバーの中の場所']];
    const html = '<div class="url-bar num">' + parts.map((p, i) => '<span class="url-p url-p' + i + '">' + p[0] + '</span>').join('') + '</div>' +
      '<div class="url-rows">' + parts.map((p, i) => '<div class="url-row" data-at="' + (2.2 + i * 1.3) + '"><span class="chip num">' + p[0] + '</span><span>' + p[1] + '</span></div>').join('') + '</div>';
    this.v = W.lens(k, {
      cam: [{ t: 0, cx: 900, cy: 500, z: 0.55 }, { t: 1.4, cx: 621, cy: 447, z: 2.8 }],
      spot: [450, 422], panel: { x: 960, y: 70, w: 900, h: 440, title: '拡大：パソコンの画面（アドレス欄）', at: 1.3 },
      html, words: CAP('① URL：人が読むための行き先', '3 つの部分に分かれる'),
    });
    this.parts = this.v.qa('.url-p');
  },
  render(t) {
    const { seg, eo } = FILM.kit;
    this.v.render(t);
    this.parts.forEach((e, i) => {
      const a = 2.0 + i * 1.3;
      e.style.setProperty('--m', eo(seg(t, a, a + 0.5)).toFixed(3));
      e.style.color = t >= a && t < a + 1.3 ? 'var(--main)' : 'var(--ground)';
    });
  },
});

FILM.scene('dns', {
  name: 'DNS', dur: 13,
  init(k) {
    // 窓の中：左に問い合わせ先、右に名前の担当のサーバー 3 台（一番上 → .com → example.com）
    const S = [{ y: 140, name: '一番上の担当', go: 4.6 }, { y: 290, name: '.com の担当', go: 5.9 }, { y: 440, name: 'example.com の担当', go: 7.2, hi: true }];
    let svg = W.server(150, 430, 'dns-res', { h: 200 }), html = W.tag(150, 466, '問い合わせ先', 0, 'mn sm');
    S.forEach((s, i) => {
      const yc = s.y - 50, d = 'M222 330 L418 ' + yc, bk = 'M418 ' + yc + ' L222 330';
      svg += W.wire(d, 0) + W.server(470, s.y, 'dns-s' + i, { w: 100, h: 100, col: s.hi ? 'var(--accent)' : 'var(--main)' }) + W.flow(d, s.go, 0.5) + W.flow(bk, s.go + 0.6, 0.5, 'var(--accent)');
      html += W.tag(700, yc, s.name, 0, (s.hi ? 'hi' : 'mn') + ' sm');
    });
    html += W.tag(220, 46, '<span class="num">app.example.com</span> は何番？', null, 'sm', 'dns-q') + W.tag(220, 46, '→ 203.0.113.10', null, 'hi sm num', 'dns-a');
    this.v = W.lens(k, {
      cam: [{ t: 0, cx: 1500, cy: 430, z: 0.72 }, { t: 3.2, cx: 1500, cy: 430, z: 0.72 }, { t: 4.0, cx: 2840, cy: 488, z: 1.2 }, { t: 9.2, cx: 2840, cy: 488, z: 1.2 }, { t: 10.0, cx: 1500, cy: 430, z: 0.72 }],
      spot: [2380, 440], panel: { x: 960, y: 70, w: 900, h: 500, title: '拡大：通信会社の建物の中（問い合わせ先）', at: 4.0, out: 9.2 },
      svg, html, wsvg: W.pk('dns-pk'),
      shtml: W.tag(0, 0, '<span class="num">app.example.com</span> は何番？', null, '', 'dns-tq') + W.tag(0, 0, '203.0.113.10', null, 'hi num', 'dns-ta'),
      words: CAP('② DNS：名前から番号を調べる', '番号＝IP アドレス（つながる機器ごとの番号）', '※ 問い合わせ先は、通信会社のほかに会社や Google なども用意している'),
    });
    const q = this.v.q;
    Object.assign(this, { pk: q('.dns-pk'), tq: q('.dns-tq'), ta: q('.dns-ta'), pq: q('.dns-q'), pa: q('.dns-a') });
  },
  render(t) {
    const { seg, eo, eio } = FILM.kit, v = this.v;
    v.render(t);
    // 問い：パソコン → 通信会社。答え：通信会社 → パソコン
    const ask = t < 6, pos = ask ? W.along(W.R.go, eio(seg(t, 0.8, 3.0))) : W.along(W.R.go, 1 - eio(seg(t, 10.2, 12.0)));
    const on = ask ? eo(seg(t, 0.5, 0.9)) * (1 - seg(t, 3.0, 3.4)) : eo(seg(t, 10.0, 10.3));
    v.put(this.pk, pos, on);
    const s = v.scr(pos), tg = ask ? this.tq : this.ta;
    tg.style.left = s[0].toFixed(1) + 'px'; tg.style.top = (s[1] - 72).toFixed(1) + 'px'; tg.style.opacity = on.toFixed(3);
    (ask ? this.ta : this.tq).style.opacity = 0;
    this.pq.style.opacity = (eo(seg(t, 4.2, 4.6)) * (1 - seg(t, 8.1, 8.4))).toFixed(3);
    this.pa.style.opacity = eo(seg(t, 8.4, 8.8)).toFixed(3);
  },
});

FILM.scene('memo', {
  name: '覚えておく', dur: 5,
  init(k) {
    k.css('.memo-k{position:absolute;left:40px;margin:0;font-size:24px;font-weight:700;color:var(--accent)}' +
      '.memo-card{position:absolute;left:40px;padding:18px 26px;border-radius:16px;border:3px solid var(--accent);font-size:32px;font-weight:700}');
    const rows = [['パソコン', 40], ['問い合わせ先（通信会社など）', 250]];
    let html = '', svg = '';
    rows.forEach(([name, y], i) => {
      html += '<p class="memo-k" style="top:' + y + 'px">' + name + '</p><div class="memo-card num" style="top:' + (y + 44) + 'px">app.example.com → 203.0.113.10</div>';
      const cy = y + 84;
      svg += '<circle cx="790" cy="' + cy + '" r="52" style="fill:none;stroke:var(--case-dark);stroke-width:12"/><circle class="memo-ring" cx="790" cy="' + cy + '" r="52" transform="rotate(-90 790 ' + cy + ')" style="fill:none;stroke:var(--accent);stroke-width:12;stroke-linecap:round;stroke-dasharray:326.7"/>';
    });
    html += W.tag(790, 440, '残り時間', 0, 'sm');
    this.v = W.lens(k, {
      cam: [{ t: 0, cx: 900, cy: 500, z: 0.55 }, { t: 1.2, cx: 621, cy: 447, z: 2.8 }],
      spot: [450, 422], panel: { x: 960, y: 70, w: 900, h: 480, title: '拡大：パソコンと問い合わせ先が覚えていること', at: 1.1 },
      svg, html, words: CAP('③ 答えは、しばらく覚えておく', '次からは、たずねずに済む', '※ 覚えておく時間は、名前ごとに決まっている（数分〜1 日ほど）'),
    });
    this.rings = this.v.qa('.memo-ring');
  },
  render(t) {
    this.v.render(t);
    this.rings.forEach((e, i) => { e.style.strokeDashoffset = (326.7 * (i ? 0.35 : 0.7) * FILM.kit.seg(t, 1.8, 5)).toFixed(1); });
  },
});
