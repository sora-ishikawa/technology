// 後半：④ パケット → ⑤ 道を選ぶ → ⑥ 暗号化 → ⑦ 組み立て直す → まとめ
const CODE = '9f#Kq2!xZ7@pL0vR8&amp;mW3$tB', PLAIN = '注文の一覧を見せて＋ログインの情報';
const HEAD = 'あて先 203.0.113.10<br>送り主 198.51.100.23';

FILM.scene('packet', {
  name: 'パケット', dur: 11,
  init(k) {
    k.css('.pk-src{position:absolute;left:40px;top:30px;width:820px;height:70px;line-height:70px;text-align:center;font-size:30px;font-weight:700}' +
      '.pk-seg{position:absolute;top:30px;height:70px;line-height:70px;text-align:center;border-radius:10px;background:color-mix(in srgb,var(--main) 45%,var(--ground));font-size:30px;font-weight:700}' +
      '.pk-box{position:absolute;width:390px;height:160px;box-sizing:border-box;border-radius:14px;border:3px solid var(--main);background:color-mix(in srgb,var(--main) 14%,var(--ground));overflow:hidden}' +
      '.pk-head{position:absolute;left:0;top:0;right:0;padding:12px 18px;font-size:22px;line-height:1.45;background:color-mix(in srgb,var(--accent) 22%,var(--ground))}' +
      '.pk-n{position:absolute;right:16px;top:22px;font-size:36px;color:var(--accent)}' +
      '.pk-body{position:absolute;left:18px;right:18px;bottom:16px;height:26px;border-radius:6px;background:repeating-linear-gradient(90deg,color-mix(in srgb,var(--second) 30%,transparent) 0 18px,transparent 18px 26px)}');
    let html = '', wsvg = '', shtml = '';
    for (let i = 0; i < 4; i++) {
      html += '<div class="pk-seg"><b class="num">' + (i + 1) + '/4</b></div>';
      html += '<div class="pk-box" data-at="' + (3.2 + i * 0.15) + '" style="left:' + (40 + (i % 2) * 430) + 'px;top:' + (110 + Math.floor(i / 2) * 190) + 'px"><div class="pk-head num">' + HEAD + '</div><b class="pk-n num">' + (i + 1) + '/4</b><div class="pk-body"></div></div>';
      wsvg += W.pk('pk-d');
      shtml += W.tag(0, 0, (i + 1) + '/4', null, 'sm num', 'pk-t');
    }
    html += '<div class="pk-src">依頼の中身：注文の一覧を見せて</div>';
    this.v = W.lens(k, {
      cam: [{ t: 0, cx: 1500, cy: 420, z: 0.6 }, { t: 1.4, cx: 1530, cy: 378, z: 1.6 }],
      spot: [1230, 334], panel: { x: 960, y: 70, w: 900, h: 500, title: '拡大：光ファイバーの中を進むデータ', at: 1.3 },
      html, wsvg, shtml,
      words: CAP('④ 小分けにして送る：パケット', '1 つずつに、あて先と送り主の番号が付く', '※ 1 つのパケットは 1,500 バイトほどまで。画面 1 枚で数百〜数千個'),
    });
    const qa = this.v.qa;
    Object.assign(this, { segs: qa('.pk-seg'), src: this.v.q('.pk-src'), dots: qa('.pk-d'), tags: qa('.pk-t') });
  },
  render(t) {
    const { seg, eio, lerp } = FILM.kit, v = this.v;
    v.render(t);
    const s = eio(seg(t, 2.2, 2.8));
    this.src.style.opacity = (1 - seg(t, 1.9, 2.2)).toFixed(3);
    this.segs.forEach((e, i) => {
      e.style.left = lerp(40 + i * 205, 40 + i * 210, s).toFixed(1) + 'px'; e.style.width = lerp(205, 190, s).toFixed(1) + 'px';
      e.style.opacity = (1 - seg(t, 3.0, 3.4)).toFixed(3); e.firstChild.style.opacity = s.toFixed(3);
    });
    // 4 つのパケットが、少しずつ間をあけて光ファイバーを進む
    this.dots.forEach((g, i) => {
      const a = 5.0 + i * 0.45, on = seg(t, a - 0.2, a + 0.1) * (1 - seg(t, a + 3.2, a + 3.5)), p = W.along(W.R.fiber, eio(seg(t, a, a + 3.4)));
      v.put(g, p, on);
      const sc = v.scr(p), tg = this.tags[i];
      tg.style.left = sc[0].toFixed(1) + 'px'; tg.style.top = (sc[1] - 52).toFixed(1) + 'px'; tg.style.opacity = on.toFixed(3);
    });
  },
});

FILM.scene('route', {
  name: '道を選ぶ', dur: 11,
  init(k) {
    k.css('.rt-tab{position:absolute;left:40px;top:20px;width:820px;border-radius:12px;overflow:hidden;border:2px solid var(--steel)}' +
      '.rt-r{display:grid;grid-template-columns:300px 1fr;padding:8px 20px;font-size:26px;font-weight:700;border-top:2px solid color-mix(in srgb,var(--steel) 50%,transparent)}' +
      '.rt-h{border-top:none;font-size:22px;opacity:.8}' +
      '.rt-c{position:absolute;transform:translate(-50%,-50%);width:max-content;padding:6px 16px;border-radius:10px;background:var(--ground);border:3px solid var(--accent);font-size:22px;font-weight:700}');
    const rows = [['203.0.113.〜', 'A：データセンターの方へ'], ['192.0.2.〜', 'B：別の通信会社へ'], ['それ以外', 'C：海外へ（海底ケーブル）']];
    let html = '<div class="rt-tab"><div class="rt-r rt-h"><span>あて先の番号</span><span>送り出す線</span></div>' +
      rows.map((r) => '<div class="rt-r rt-row"><span class="num">' + r[0] + '</span><span>' + r[1] + '</span></div>').join('') + '</div>';
    html += W.tag(860, 290, 'A', 0, 'sm') + W.tag(860, 380, 'B', 0, 'sm') + W.tag(860, 470, 'C', 0, 'sm') + W.tag(370, 462, 'ルーター', 0, 'sm');
    html += '<div class="rt-c num">あて先 203.0.113.10</div><div class="rt-c num">あて先 192.0.2.44</div>';
    this.A = [[370, 380], [560, 380], [560, 290], [880, 290]]; this.B = [[370, 380], [600, 380], [700, 380], [880, 380]];
    let svg = W.wire('M0 380 H300', 0) + W.wire('M440 380 C560 380 560 290 880 290', 0) + W.wire('M440 380 H880', 0) + W.wire('M440 380 C560 380 560 470 880 470', 0) +
      '<rect x="300" y="330" width="140" height="100" rx="10" style="fill:var(--case)"/><rect x="300" y="330" width="140" height="12" rx="6" style="fill:var(--main)"/>';
    for (let i = 0; i < 4; i++) svg += '<circle class="led" cx="' + (322 + i * 22) + '" cy="362" r="5" style="fill:' + (i === 1 ? 'var(--accent)' : 'var(--main)') + '"/>';
    svg += '<path d="M316 392 H424 M316 408 H400" style="stroke:var(--case-dark);stroke-width:4"/>' +
      W.flow('M440 380 C560 380 560 290 880 290', 4.4, 1.4, 'var(--accent)') + W.flow('M440 380 H880', 8.0, 1.3, 'var(--accent)');
    this.v = W.lens(k, {
      cam: [{ t: 0, cx: 2500, cy: 430, z: 0.6 }, { t: 1.4, cx: 2730, cy: 487, z: 1.5 }],
      spot: [2410, 440], panel: { x: 960, y: 70, w: 900, h: 500, title: '拡大：通信会社の機器（ルーター）', at: 1.3 },
      svg, html, wsvg: W.pk('rt-d'),
      words: CAP('⑤ 通信会社の機器が、次の道を選ぶ', 'あて先の番号を表で引いて、送り出す線を決める', '※ どの海底ケーブルを通るかも、途中の通信会社がこうして決める'),
    });
    Object.assign(this, { rows: this.v.qa('.rt-row'), chips: this.v.qa('.rt-c'), dot: this.v.q('.rt-d') });
  },
  render(t) {
    const { seg, eio, lerp } = FILM.kit, v = this.v;
    v.render(t);
    [[3.4, 6.0], [7.4, 9.4]].forEach(([a, b], i) => { this.rows[i].style.background = t >= a && t < b ? 'color-mix(in srgb, var(--accent) 35%, transparent)' : 'transparent'; });
    const plan = [{ t0: 1.8, t1: 3.0, o0: 4.4, o1: 6.0, P: this.A }, { t0: 6.2, t1: 7.2, o0: 8.0, o1: 9.4, P: this.B }];
    plan.forEach((c, i) => {
      let p;
      if (t < c.o0) p = [lerp(-40, 370, eio(seg(t, c.t0, c.t1))), 380];
      else p = W.bz(c.P[0], c.P[1], c.P[2], c.P[3], 0.72 * eio(seg(t, c.o0, c.o1)));
      const e = this.chips[i];
      e.style.left = p[0].toFixed(1) + 'px'; e.style.top = (p[1] - 44).toFixed(1) + 'px';
      e.style.opacity = (seg(t, c.t0, c.t0 + 0.3) * (1 - seg(t, c.o1 - 0.3, c.o1))).toFixed(3);
    });
    // 世界：光ファイバーから建物に入り、長距離の線へ出ていく
    const inP = W.along(W.R.fiber.slice(-5), eio(seg(t, 1.0, 2.6))), outP = W.along(W.R.trunk, eio(seg(t, 4.6, 6.6)));
    v.put(this.dot, t < 4.6 ? inP : outP, t < 4.6 ? seg(t, 0.8, 1.1) : 1 - seg(t, 6.4, 6.7));
  },
});

FILM.scene('lock', {
  name: '暗号化', dur: 10,
  init(k) {
    k.css('.lk-head{position:absolute;left:30px;top:16px;width:840px;height:96px;box-sizing:border-box;padding:12px 22px;border-radius:12px;font-size:26px;line-height:1.4;background:color-mix(in srgb,var(--accent) 22%,var(--ground))}' +
      '.lk-body{position:absolute;left:30px;top:126px;width:840px;height:110px;box-sizing:border-box;border-radius:12px;border:3px solid var(--main);background:color-mix(in srgb,var(--main) 14%,var(--ground))}' +
      '.lk-plain,.lk-code{position:absolute;left:84px;top:0;line-height:104px;font-size:28px;font-weight:700;white-space:nowrap}' +
      '.lk-ic{position:absolute;left:22px;top:26px;width:44px;height:58px;overflow:visible}');
    const html = '<div class="lk-head num">' + HEAD + '</div><div class="lk-body"><svg class="lk-ic" viewBox="-22 -30 44 58">' + W.lock('lk-lock') + '</svg>' +
      '<span class="lk-plain">' + PLAIN + '</span><span class="lk-code num">' + CODE + '</span></div>' +
      W.tag(700, 64, '通信会社にも見える', 0, 'sm') + W.tag(760, 181, '見えない', 2.2, 'hi sm');
    const spot = (t) => (t < 3 ? W.P.pc : W.along(W.R.all, FILM.kit.eio(FILM.kit.seg(t, 3, 8.6))));
    this.spot = spot;
    this.v = W.lens(k, {
      cam: WIDE, map: false, spot, panel: { x: 510, y: 24, w: 900, h: 262, title: '拡大：パケットの中身', at: 0.6 },
      html, wsvg: W.pk('lk-d') + W.lock('lk-wl'),
      words: CAP('⑥ 中身は暗号化して運ぶ', 'https の s。決まった相手しか読めない形に変える', '※ 元に戻せるのは、パソコンと業務アプリのサーバーだけ'),
    });
    const q = this.v.q;
    Object.assign(this, { ic: q('.lk-ic'), sh: q('.lk-lock .lk-sh'), plain: q('.lk-plain'), code: q('.lk-code'), dot: q('.lk-d'), wl: q('.lk-wl') });
  },
  render(t) {
    const { seg, eo, lerp } = FILM.kit, v = this.v;
    v.render(t);
    this.ic.style.opacity = eo(seg(t, 1.2, 1.5)).toFixed(3);
    this.sh.setAttribute('transform', 'translate(0 ' + lerp(-9, 0, eo(seg(t, 1.5, 1.9))).toFixed(1) + ')');
    this.plain.style.opacity = (1 - seg(t, 1.8, 2.1)).toFixed(3);
    this.code.style.opacity = seg(t, 2.0, 2.3).toFixed(3);
    const p = this.spot(t), on = seg(t, 2.8, 3.1);
    v.put(this.dot, p, on); v.put(this.wl, p, on, -46);
  },
});

FILM.scene('arrive', {
  name: '組み立て直す', dur: 10,
  init(k) {
    k.css('.ar-c{position:absolute;width:190px;height:100px;box-sizing:border-box;border-radius:12px;border:3px solid var(--main);background:color-mix(in srgb,var(--main) 14%,var(--ground));display:flex;align-items:center;justify-content:center;gap:14px;font-size:40px;font-weight:700;color:var(--accent)}' +
      '.ar-c svg{width:30px;height:40px;overflow:visible}' +
      '.ar-bar{position:absolute;left:40px;top:250px;width:820px;height:100px;box-sizing:border-box;border-radius:12px;border:3px solid var(--accent);background:color-mix(in srgb,var(--accent) 14%,var(--ground))}' +
      '.ar-bar svg{position:absolute;left:24px;top:20px;width:40px;height:56px;overflow:visible}' +
      '.ar-txt{position:absolute;left:84px;top:0;line-height:94px;font-size:30px;font-weight:700;white-space:nowrap}');
    let html = '', wsvg = '';
    for (let n = 1; n <= 4; n++) { html += '<div class="ar-c"><svg viewBox="-22 -30 44 58">' + W.lock('') + '</svg><span class="num">' + n + '/4</span></div>'; wsvg += W.pk('ar-d'); }
    html += '<div class="ar-bar"><svg viewBox="-22 -30 44 58">' + W.lock('ar-lock') + '</svg><span class="ar-txt ar-code num">' + CODE + '</span><span class="ar-txt ar-plain">' + PLAIN + '</span></div>' +
      W.tag(110, 26, '届いた順', 1.6, 'sm') + W.tag(150, 214, '番号順に並べる', 4.2, 'sm') + W.tag(450, 430, '→ サーバーが処理して、返事を作る', 7.2, 'hi sm');
    this.v = W.lens(k, {
      cam: [{ t: 0, cx: 5600, cy: 430, z: 0.6 }, { t: 1.4, cx: 5640, cy: 540, z: 1.3 }], // 右端が世界の外に出ない位置
      spot: [5457, 420], panel: { x: 960, y: 70, w: 900, h: 480, title: '拡大：データセンターのサーバー', at: 1.3 },
      html, wsvg,
      words: CAP('⑦ サーバーで組み立て直し、元に戻す', '番号順に並べ、暗号化を解いて読む', '※ 届かなかった分は、もう一度送ってもらう'),
    });
    const q = this.v.q, qa = this.v.qa;
    Object.assign(this, { chips: qa('.ar-c'), bar: q('.ar-bar'), sh: q('.ar-lock .lk-sh'), code: q('.ar-code'), plain: q('.ar-plain'), dots: qa('.ar-d') });
    this.order = [2, 1, 4, 3]; // 届いた順は、送った順と違うことがある
  },
  render(t) {
    const { seg, eo, eio, lerp } = FILM.kit, v = this.v;
    v.render(t);
    this.chips.forEach((e, i) => {
      const n = i + 1, kk = this.order.indexOf(n), ta = 1.8 + kk * 0.5, u = eio(seg(t, 4.2 + i * 0.1, 5.0 + i * 0.1));
      e.style.left = lerp(40 + kk * 210, 40 + i * 210, u).toFixed(1) + 'px';
      e.style.top = (lerp(56, 250, u) - 30 * (1 - eo(seg(t, ta, ta + 0.4)))).toFixed(1) + 'px';
      e.style.opacity = (eo(seg(t, ta, ta + 0.3)) * (1 - seg(t, 5.6, 5.9))).toFixed(3);
    });
    this.bar.style.opacity = seg(t, 5.6, 5.9).toFixed(3);
    this.sh.setAttribute('transform', 'translate(0 ' + lerp(0, -9, eo(seg(t, 6.2, 6.5))).toFixed(1) + ')');
    this.code.style.opacity = (1 - seg(t, 6.4, 6.7)).toFixed(3);
    this.plain.style.opacity = seg(t, 6.6, 6.9).toFixed(3);
    this.dots.forEach((g, i) => {
      const kk = this.order.indexOf(i + 1), a = 0.9 + kk * 0.5;
      v.put(g, W.along(W.R.dcin, eio(seg(t, a, a + 1.0))), seg(t, a - 0.2, a) * (1 - seg(t, a + 0.9, a + 1.1)));
    });
  },
});

FILM.scene('end', {
  name: 'まとめ', dur: 6,
  init(k) {
    this.v = W.lens(k, {
      cam: WIDE, map: false, wsvg: W.pk('end-pk') + W.lock('end-wl'),
      shtml: W.marks(W.MARKS.map((m, i) => m.concat(0.3 + i * 0.15))),
      words: CAP('名前を番号に変えて、届ける', '小分けにし、暗号化し、道を選びながら'),
    });
    this.pk = this.v.q('.end-pk'); this.wl = this.v.q('.end-wl');
  },
  render(t) {
    const { seg, eio } = FILM.kit, p = W.along(W.R.all, eio(seg(t, 0.6, 5.4))), on = seg(t, 0.4, 0.8);
    this.v.render(t);
    this.v.put(this.pk, p, on); this.v.put(this.wl, p, on, -46);
  },
});
