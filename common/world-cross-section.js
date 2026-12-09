// 断面図の世界（1 本目「データが通る道」と同じ絵）。6400×1080 の横長の図。
// 家（x 200〜950）→ 電柱 3 本 → 地下の管 → 通信会社の建物（x 2200〜2800）→ 長距離の線（地下 y 820）→ データセンター（x 4980〜6300）
window.W = {
  world(kit) {
    const r = kit.rng(7);
    const f = (c) => 'style="fill:' + c + '"';
    const st = (c, w) => 'style="fill:none;stroke:' + c + ';stroke-width:' + w + ';stroke-linecap:round;stroke-linejoin:round"';
    const pipe = (d, w) => '<path d="' + d + '" ' + st('var(--pipe)', w) + '/><path d="' + d + '" ' + st('var(--main)', 4) + '/>';
    const tree = (x) => { const h = r() * 30; return '<rect x="' + (x - 5) + '" y="' + (500 - h) + '" width="10" height="' + (56 + h) + '" ' + f('var(--soil)') + '/><circle cx="' + x + '" cy="' + (486 - h) + '" r="' + (26 + r() * 16).toFixed(0) + '" ' + f('var(--leaf)') + '/>'; };
    let s = '<rect class="world-sky" width="6400" height="560" ' + f('var(--sky)') + '/><g class="world-stars">';
    for (let i = 0; i < 30; i++) s += '<circle cx="' + (r() * 6400).toFixed(0) + '" cy="' + (20 + r() * 340).toFixed(0) + '" r="' + (1.5 + r() * 2.5).toFixed(1) + '" ' + f('var(--second)') + ' opacity="' + (0.25 + r() * 0.4).toFixed(2) + '"/>';
    s += '</g><path class="world-hills" d="M2600 560 Q3200 360 3800 500 T5000 470 T6400 520 V560 H2600 Z" ' + f('color-mix(in srgb, var(--main) 28%, var(--sky))') + '/>';
    s += '<g class="world-soil"><rect y="560" width="6400" height="520" ' + f('var(--soil)') + '/><rect y="770" width="6400" height="310" ' + f('var(--soil2)') + '/><rect y="550" width="6400" height="12" ' + f('var(--leaf)') + '/></g>';
    // 家：部屋、机とモニター、Wi-Fi ルーター、壁の光回線の機器
    s += '<g class="world-house"><path d="M170 300 L560 140 L950 300 Z" ' + f('color-mix(in srgb, var(--accent) 30%, var(--ground))') + '/><rect x="200" y="300" width="720" height="260" ' + f('var(--wall)') + '/><rect x="222" y="318" width="676" height="236" ' + f('var(--room)') + '/><rect x="250" y="350" width="80" height="70" ' + f('var(--lit)') + '/><path d="M290 350 V420 M250 385 H330" ' + st('var(--wall)', 4) + '/><rect x="222" y="546" width="676" height="10" ' + f('var(--steel)') + '/>';
    s += '<rect x="330" y="480" width="240" height="12" ' + f('var(--steel)') + '/><rect x="342" y="492" width="10" height="56" ' + f('var(--steel)') + '/><rect x="548" y="492" width="10" height="56" ' + f('var(--steel)') + '/>';
    s += '<rect x="370" y="370" width="160" height="104" rx="6" ' + f('var(--ground)') + '/><rect class="world-screen" x="378" y="378" width="144" height="88" ' + f('color-mix(in srgb, var(--second) 88%, var(--ground))') + '/><rect x="441" y="474" width="18" height="6" ' + f('var(--ground)') + '/><rect x="420" y="478" width="60" height="4" ' + f('var(--ground)') + '/><rect x="382" y="382" width="136" height="8" ' + f('color-mix(in srgb, var(--main) 35%, var(--second))') + '/>';
    const gray = f('color-mix(in srgb, var(--ground) 45%, var(--second))');
    s += '<g class="world-ui"><rect x="382" y="394" width="136" height="14" ' + f('var(--main)') + '/><rect x="382" y="414" width="96" height="7" ' + gray + '/><rect x="382" y="426" width="116" height="7" ' + gray + '/><rect x="382" y="438" width="76" height="7" ' + gray + '/><rect x="382" y="450" width="44" height="12" rx="3" ' + f('var(--accent)') + '/></g>';
    s += '<rect x="700" y="478" width="130" height="8" ' + f('var(--steel)') + '/><path d="M738 458 L730 424 M782 458 L790 424" ' + st('var(--steel)', 5) + '/><rect x="726" y="456" width="68" height="22" rx="5" ' + f('color-mix(in srgb, var(--second) 30%, var(--ground))') + '/><circle class="world-led" cx="740" cy="467" r="3" ' + f('var(--accent)') + '/><circle class="world-led" cx="752" cy="467" r="3" ' + f('var(--main)') + '/>';
    s += '<path d="M794 470 Q836 498 858 516" ' + st('color-mix(in srgb, var(--accent) 70%, var(--ground))', 4) + '/><rect x="856" y="496" width="40" height="48" rx="4" ' + f('color-mix(in srgb, var(--second) 40%, var(--ground))') + '/><circle class="world-led" cx="868" cy="508" r="3" ' + f('var(--main)') + '/></g>';
    // 光ファイバー：家の壁から電柱へ引き込み、電柱を伝って、途中から地下の管で通信会社へ
    const aer = 'M876 496 V420 H920 L1060 322 Q1230 345 1400 322 Q1570 345 1740 322 V556';
    s += '<g class="world-poles">';
    for (const x of [1060, 1400, 1740]) s += '<rect x="' + (x - 7) + '" y="300" width="14" height="256" ' + f('var(--steel)') + '/><rect x="' + (x - 38) + '" y="316" width="76" height="9" ' + f('var(--steel)') + '/>';
    s += '</g><g class="world-fiber"><path d="' + aer + '" ' + st('var(--pipe)', 10) + '/><path d="' + aer + '" ' + st('var(--main)', 4) + '/>' + pipe('M1740 556 V700 H2300 V560', 26) + '</g><g class="world-trees">';
    for (let x = 1060; x < 2150; x += 160 + r() * 120) if (Math.min(Math.abs(x - 1060), Math.abs(x - 1400), Math.abs(x - 1740)) > 80) s += tree(x);
    for (let x = 2960; x < 4900; x += 150 + r() * 170) s += tree(x);
    s += '</g><rect class="world-road" x="2850" y="546" width="2080" height="8" ' + f('var(--steel)') + '/>';
    // 通信会社の建物：窓が少ない、会社の色の帯とマーク、屋上のアンテナ
    s += '<g class="world-carrier"><rect x="2200" y="220" width="600" height="340" ' + f('var(--wall)') + '/><rect x="2190" y="206" width="620" height="16" ' + f('var(--steel)') + '/><path d="M2682 206 L2700 96 L2718 206 M2688 170 H2712 M2694 134 H2706" ' + st('var(--steel)', 6) + '/><rect x="2676" y="104" width="10" height="26" ' + f('var(--steel)') + '/><rect x="2714" y="104" width="10" height="26" ' + f('var(--steel)') + '/><rect x="2222" y="300" width="556" height="252" ' + f('var(--room)') + '/>';
    s += '<rect x="2200" y="222" width="600" height="22" ' + f('var(--main)') + '/><circle cx="2262" cy="272" r="20" ' + st('var(--main)', 7) + '/><rect x="2560" y="256" width="70" height="26" ' + f('var(--lit)') + '/>';
    for (let i = 0; i < 4; i++) { const x = 2300 + i * 110; s += '<rect x="' + x + '" y="380" width="80" height="172" rx="4" ' + f('var(--ground)') + '/>'; for (let k = 0; k < 3; k++) s += '<circle class="world-led" cx="' + (x + 18 + k * 22) + '" cy="' + (400 + (i % 2) * 10) + '" r="4" ' + f(k === 1 ? 'var(--accent)' : 'var(--main)') + '/>'; }
    s += '<path d="M2340 470 H2700 V560" ' + st('color-mix(in srgb, var(--main) 70%, var(--second))', 4) + '/></g>';
    s += '<g class="world-trunk">' + pipe('M2700 560 V820 H5000 V560', 34) + '</g>';
    // データセンター：ラックが並ぶ。4 つ目がサーバー、7 つ目が DB
    s += '<g class="world-dc"><rect x="4980" y="260" width="1320" height="300" ' + f('var(--wall)') + '/>';
    for (let i = 0; i < 4; i++) { const x = 5080 + i * 280; s += '<rect x="' + x + '" y="226" width="170" height="34" ' + f('var(--steel)') + '/><circle cx="' + (x + 50) + '" cy="243" r="12" ' + f('var(--ground)') + '/><circle cx="' + (x + 120) + '" cy="243" r="12" ' + f('var(--ground)') + '/>'; }
    s += '<rect x="5000" y="300" width="1280" height="252" ' + f('color-mix(in srgb, var(--main) 16%, var(--ground))') + '/>';
    for (let i = 0; i < 10; i++) {
      const x = 5040 + i * 124, hl = i === 3 || i === 6;
      s += '<rect x="' + x + '" y="352" width="90" height="200" rx="4" style="fill:var(--ground);stroke:' + (hl ? 'var(--accent)' : 'none') + ';stroke-width:5"/>';
      for (let k = 0; k < 3; k++) s += '<circle class="world-led" cx="' + (x + 20 + k * 25) + '" cy="' + (372 + (i % 3) * 8) + '" r="4" ' + f(k === 2 ? 'var(--accent)' : 'var(--main)') + '/>';
      for (let k = 0; k < 4; k++) s += '<rect x="' + (x + 10) + '" y="' + (410 + k * 32) + '" width="70" height="14" ' + f('color-mix(in srgb, var(--second) 14%, var(--ground))') + '/>';
    }
    const tag = (x, a, c) => '<rect x="' + (x + 8) + '" y="398" width="74" height="146" rx="6" style="fill:var(--ground);stroke:' + c + ';stroke-width:3"/><text x="' + (x + 45) + '" y="408" style="fill:var(--second);font-size:' + (a.length > 4 ? 22 : 30) + 'px;font-weight:700;writing-mode:vertical-rl;text-orientation:upright">' + a + '</text>';
    s += tag(5040 + 3 * 124, 'サーバー', 'var(--accent)') + tag(5040 + 6 * 124, 'データベース', 'var(--main)');
    s += '<path d="M5000 560 H5457 V552" ' + st('color-mix(in srgb, var(--main) 70%, var(--second))', 4) + '/><path d="M5457 352 V330 H5829 V352" ' + st('color-mix(in srgb, var(--accent) 80%, var(--ground))', 5) + '/></g>';
    // 建物の看板
    const sign = (x, y, w, a, b, c) => '<g class="world-sign"><rect x="' + (x - w / 2) + '" y="' + (y - 64) + '" width="' + w + '" height="128" rx="16" style="fill:var(--ground);stroke:' + c + ';stroke-width:5"/>' +
      '<text x="' + x + '" y="' + (y - 8) + '" text-anchor="middle" style="fill:var(--second);font-size:50px;font-weight:700">' + a + '</text>' +
      '<text x="' + x + '" y="' + (y + 44) + '" text-anchor="middle" style="fill:' + c + ';font-size:38px;font-weight:700">' + b + '</text></g>';
    s += sign(2440, 120, 470, '通信会社の建物', '役目：データを運ぶ', 'var(--main)');
    s += sign(5640, 120, 560, 'データセンター', '役目：データを処理する', 'var(--accent)');
    return s;
  },
  // 点と、データの通る道（1 本目と同じ座標）
  P: { pc: [450, 425], rack: [2340, 470], srv: [5457, 374], db: [5829, 374] },
  R: {
    radio: [[450, 425], [760, 452]],
    lan: [[794, 470], [858, 516]],
    fiber: [[876, 496], [876, 420], [920, 420], [1060, 322], [1230, 334], [1400, 322], [1570, 334], [1740, 322], [1740, 700], [2300, 700], [2300, 560], [2340, 560], [2340, 470]],
    trunk: [[2340, 470], [2700, 470], [2700, 820], [5000, 820], [5000, 560]],
    dcin: [[5000, 560], [5457, 560], [5457, 374]],
    db: [[5457, 374], [5457, 330], [5829, 330], [5829, 374]],
  },
  rev(pts) { return pts.slice().reverse(); },
  // 折れ線 pts の上の位置（p は 0〜1）
  along(pts, p) {
    if (pts.length === 1) return pts[0];
    const ds = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); ds.push(d); L += d; }
    let g = Math.max(0, Math.min(1, p)) * L;
    for (let i = 0; i < ds.length; i++) {
      if (g <= ds[i] || i === ds.length - 1) { const q = ds[i] ? Math.min(1, g / ds[i]) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * q, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * q]; }
      g -= ds[i];
    }
    return pts[pts.length - 1];
  },
};
// パソコン → 通信会社、パソコン → データセンター（全区間）
W.R.go = W.R.radio.concat(W.R.lan, W.R.fiber);
W.R.all = W.R.go.concat(W.R.trunk.slice(1), W.R.dcin.slice(1));
