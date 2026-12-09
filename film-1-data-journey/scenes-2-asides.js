// 寄り道（時間を止めて説明）：線の通り道 / 担当の建物 / 回線しだい
const BOARD = (svg, words) => ({ init(kit) { this.b = W.board(kit, { svg: svg(W.ic), words }); }, render(t) { this.b.render(t); } });

FILM.scene('paths', Object.assign({ name: '寄り道：線の通り道', dur: 9 }, BOARD((I) => {
  const panel = (x0, at, inner) => '<g data-at="' + at + '"><rect x="' + x0 + '" y="150" width="600" height="370" style="fill:var(--sky)"/><rect x="' + x0 + '" y="520" width="600" height="230" style="fill:var(--soil)"/>' + inner + '<rect x="' + x0 + '" y="150" width="600" height="600" rx="6" style="fill:none;stroke:var(--steel);stroke-width:3"/></g>';
  const aerial = 'M40 300 Q95 315 150 300 Q295 335 440 300 Q520 340 570 434';
  const p1 = I.house(300, 470) + I.house(570, 470) + I.pole(150, 280, 520) + I.pole(440, 280, 520) +
    I.wire(aerial, 0.2) + I.flow(aerial, 0.9, 1.8) +
    I.lab(340, 210, '住宅地：電柱', 0.3) + I.lab(340, 640, '電柱から家へ引き込む', 1.3);
  const p2 = I.bldg(760, 520, 140, 220) + I.bldg(950, 520, 170, 250) + I.bldg(1140, 520, 150, 200) +
    '<rect x="660" y="512" width="600" height="14" style="fill:var(--steel)"/><rect x="660" y="606" width="600" height="48" rx="22" style="fill:var(--pipe)"/>' +
    I.wire('M660 630 H1260 M950 630 V520', 2.6) + I.flow('M660 630 H950 V500', 3.2, 1.6) +
    I.lab(960, 210, '都心：道路の下の管', 2.7) + I.lab(960, 700, '道路の下の管に通す', 3.6);
  const sea = 'M1280 600 H1540 L1600 690 H1840 V530';
  const p3 = '<path d="M1560 520 H1880 V712 H1650 Z" style="fill:color-mix(in srgb, var(--main) 45%, var(--ground))"/><path d="M1780 520 Q1830 470 1878 520 Z" style="fill:var(--leaf)"/><rect x="1280" y="512" width="280" height="14" style="fill:var(--steel)"/>' +
    I.wire(sea, 5.0) + I.flow(sea, 5.7, 2.2) +
    I.lab(1580, 210, '長距離は地下、海外へは海底', 5.1) + I.lab(1425, 680, '道路に沿って地下', 5.8) + I.lab(1700, 625, '海底ケーブル', 6.4);
  return panel(40, 0.2, p1) + panel(660, 2.6, p2) + panel(1280, 5.0, p3);
}, CAP('線の通り道は、場所で違う', '家のまわりは電柱、都心は地下、海外へは海底', '※ 日本は、道路から家までは電柱が多い'))));

FILM.scene('area', Object.assign({ name: '寄り道：担当の建物', dur: 11 }, BOARD((I) => {
  // 担当エリアと通信会社の建物（左が担当、右は別の建物）
  let s = '<ellipse data-at="0.2" cx="720" cy="440" rx="560" ry="330" style="fill:color-mix(in srgb, var(--main) 10%, transparent);stroke:var(--main);stroke-width:4;stroke-dasharray:18 12"/>' +
    '<ellipse data-at="0.2" cx="1610" cy="430" rx="270" ry="290" style="fill:none;stroke:var(--steel);stroke-width:3;stroke-dasharray:14 12"/>' +
    '<g data-at="0.2">' + I.carrier(720, 380, 180, 200) + I.carrier(1600, 400, 160, 180, 'var(--steel)') + '</g>' +
    I.lab(420, 210, '担当エリア', 0.4, 'var(--main)') + I.lab(720, 420, '通信会社の建物', 0.4, 'var(--main)');
  // 電柱の上の箱で枝分かれ
  s += '<g data-at="2.0">' + I.pole(420, 470, 650) + '<rect x="398" y="486" width="44" height="30" rx="4" style="fill:var(--accent)"/></g>' +
    I.house(280, 470, 2.0) + I.house(280, 610, 2.0) + I.house(540, 640, 2.0) +
    I.wire('M640 380 Q520 420 420 500', 2.0) + I.wire('M420 500 L314 492 M420 500 L314 632 M420 500 L540 604', 2.3, 'var(--main)', 4) +
    I.flow('M640 380 Q520 420 420 500', 2.3, 1.2) + I.flow('M420 500 L314 492', 2.9, 1.2) + I.flow('M420 500 L314 632', 2.9, 1.2) + I.flow('M420 500 L540 604', 2.9, 1.2) +
    I.lab(700, 530, '電柱の上の箱で枝分かれ', 2.6);
  // マンション：共用の機器室まで光、部屋までは電話線や LAN
  s += '<g data-at="4.5">' + I.bldg(1000, 600, 150, 300) + '<rect x="935" y="556" width="130" height="44" style="fill:color-mix(in srgb, var(--accent) 60%, var(--ground))"/></g>' +
    I.wire('M810 370 Q930 420 960 560', 4.5) + I.flow('M810 370 Q930 420 960 560', 4.8, 1.2) +
    I.wire('M1050 560 V330 M1050 520 H1075 M1050 450 H1075 M1050 380 H1075', 5.3, 'var(--accent)', 4, '10 8') +
    I.lab(1000, 262, 'マンション', 4.7) + I.lab(1000, 650, '機器室 → 部屋は電話線・LAN も', 5.4);
  // 近い建物ではなく、担当の建物へ
  s += I.house(1250, 430, 7.0) + I.lab(1600, 440, '別の建物', 7.0) +
    I.wire('M1290 455 L1490 430', 7.4, 'var(--steel)', 4, '12 10') + '<path data-at="7.4" d="M1372 428 l24 24 m0 -24 l-24 24" style="fill:none;stroke:var(--accent);stroke-width:6;stroke-linecap:round"/>' +
    I.wire('M1250 394 Q1060 110 812 210', 7.6) + I.flow('M1250 394 Q1060 110 812 210', 7.9, 1.6) +
    I.lab(1400, 556, '近い方ではなく、担当の建物へ', 7.8);
  return s;
}, CAP('家は、担当の建物につながる', '1 本の光ファイバーを何軒かで分ける'))));

FILM.scene('kinds', Object.assign({ name: '寄り道：回線しだい', dur: 10 }, BOARD((I) => {
  // 回線ごとにつながる会社の建物
  let s = '<g data-at="0.3">' + I.carrier(220, 460, 200, 220) + '</g>' + I.lab(220, 130, 'NTT の建物', 0.3, 'var(--main)') +
    I.lab(220, 510, 'フレッツ光', 0.8) + I.lab(220, 575, 'ドコモ光・ソフトバンク光', 1.4) + I.lab(220, 640, '（NTT の線を借りる）', 1.8) +
    '<g data-at="2.6">' + I.carrier(600, 460, 180, 200, 'var(--accent)') + '</g>' + I.lab(600, 130, 'KDDI の設備', 2.6, 'var(--accent)') +
    I.lab(600, 510, 'auひかり', 3.0) + I.lab(600, 575, '（地域による）', 3.3) +
    '<g data-at="4.0">' + I.carrier(960, 460, 180, 180, 'var(--steel)') + '</g>' + I.lab(960, 130, 'ケーブルテレビ会社', 4.0) +
    I.lab(960, 510, 'ケーブルテレビのネット', 4.4);
  // スマホや置くだけのルーター：電波 → 基地局 → 光ファイバー → 通信会社
  s += '<rect data-at="5.6" x="1100" y="600" width="780" height="6" style="fill:var(--steel)"/>' +
    '<g data-at="5.6"><rect x="1220" y="500" width="40" height="72" rx="8" style="fill:var(--ground);stroke:var(--second);stroke-width:4"/><rect x="1350" y="490" width="54" height="82" rx="8" style="fill:var(--wall)"/><circle cx="1377" cy="510" r="5" style="fill:var(--accent)"/></g>' +
    I.rings(1240, 520, 6.0) + I.rings(1377, 515, 6.0) +
    I.lab(1240, 650, 'スマホ', 5.8) + I.lab(1390, 760, 'コンセントに挿すだけのルーター', 6.2) + I.lab(1300, 300, '家からのケーブルなし', 6.6) +
    I.flow('M1270 490 Q1420 360 1550 320', 6.6, 1.4) +
    '<path data-at="7.0" d="M1530 600 L1560 300 L1590 600 M1541 500 H1579 M1549 410 H1571 M1545 300 V270 M1575 300 V270" style="fill:none;stroke:var(--steel);stroke-width:6;stroke-linejoin:round"/>' + I.lab(1560, 230, '基地局', 7.0) +
    '<g data-at="7.6">' + I.carrier(1780, 600, 150, 200) + '</g>' + I.lab(1780, 290, '通信会社の設備', 7.6, 'var(--main)') +
    I.wire('M1590 600 V650 H1780 V600', 7.8) + I.flow('M1590 600 V650 H1780 V600', 8.1, 1.4) + I.lab(1700, 700, '光ファイバー', 8.2);
  return s;
}, CAP('どこにつながるかは、回線しだい'))));
