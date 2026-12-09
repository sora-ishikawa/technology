// 後半：④ 通信会社 → ⑤ 長距離 → ⑥ データセンター → ⑦ 戻る → ⑧ 画面を描く → 合計（4 → 80 ms）
FILM.scene('carrier', Object.assign({ name: '通信会社', dur: 6 }, SHOT(() => ({
  cam: [{ t: 0, cx: 2420, cy: 380, z: 1.3 }, { t: 5, cx: 2440, cy: 390, z: 1.4 }],
  legs: [{ pts: [W.P.rack], med: 'proc', t0: 1, t1: 5, ms0: 4, ms1: 5 }],
  photo: { file: 'photo-exchange.jpg', ar: 0.75, t0: 0.6, k: '実物：NTT の電話局の建物（三重県）', c: '写真：Xjm91587 / パブリックドメイン / Wikimedia Commons' },
  words: CAP('④ 通信会社：運ぶ', '中身は見ず、行き先だけ見て送る', '※ 例：NTT、KDDI、ソフトバンク<br>※ ほかに：こうした建物を何か所も経由する'),
}))));

FILM.scene('trunk', Object.assign({ name: '長距離の線', dur: 7 }, SHOT(() => ({
  cam: [{ t: 0, cx: 2700, cy: 590, z: 0.75 }, { t: 6.2, cx: 4700, cy: 590, z: 0.75 }],
  legs: [{ pts: W.R.trunk, med: 'light', t0: 0.6, t1: 6.4, ms0: 5, ms1: 9 }],
  photo: { file: 'photo-fiber.jpg', ar: 0.26, t0: 0.6, k: '実物：地中に埋める光ファイバーの束', c: '写真：Asurnipal / CC BY-SA 4.0 / Wikimedia Commons' },
  words: CAP('⑤ 長距離の光ファイバー', '光は 1 ms で約 200 km', '※ ほかに：別の会社の線に乗り継ぐ、海外へは海底ケーブル'),
}))));

FILM.scene('dc', Object.assign({ name: 'データセンター', dur: 8 }, SHOT(() => ({
  cam: [{ t: 0, cx: 5350, cy: 470, z: 1.1 }, { t: 1.6, cx: 5640, cy: 420, z: 1.3 }],
  legs: [
    { pts: W.R.dcin, med: 'elec', t0: 0.3, t1: 1.1, ms0: 9, ms1: 9.1 },
    { pts: [W.P.srv], med: 'proc', t0: 1.2, t1: 2.9, ms0: 9.1, ms1: 18 },
    { pts: W.R.db, med: 'elec', t0: 3.0, t1: 3.8, ms0: 18, ms1: 19 },
    { pts: [W.P.db], med: 'proc', t0: 3.8, t1: 4.9, ms0: 19, ms1: 23 },
    { pts: W.rev(W.R.db), med: 'elec', t0: 4.9, t1: 5.7, ms0: 23, ms1: 24 },
    { pts: [W.P.srv], med: 'proc', t0: 5.8, t1: 7.6, ms0: 24, ms1: 30 },
  ],
  photo: { file: 'photo-dc.jpg', ar: 0.667, t0: 0.6, k: '実物：データセンターのラック', c: '写真：Carl Lender / CC BY 2.0 / Wikimedia Commons' },
  words: CAP('⑥ データセンター：処理する', 'サーバー＝処理する　DB＝しまっておく', '※ 例：AWS、Google Cloud、さくら<br>※ ほかに：会社の中のサーバー室、DB が別の建物'),
}))));

FILM.scene('back', Object.assign({ name: '同じ道を戻る', dur: 6 }, SHOT(() => ({
  cam: [{ t: 0, cx: 3200, cy: 500, z: 0.3 }],
  legs: [
    { pts: W.rev(W.R.dcin), med: 'elec', t0: 0.4, t1: 0.9, ms0: 30, ms1: 30.1 },
    { pts: W.rev(W.R.trunk), med: 'light', t0: 0.9, t1: 2.9, ms0: 30.1, ms1: 34 },
    { pts: [W.P.rack], med: 'proc', t0: 2.9, t1: 3.3, ms0: 34, ms1: 35 },
    { pts: W.rev(W.R.fiber), med: 'light', t0: 3.3, t1: 4.4, ms0: 35, ms1: 36 },
    { pts: W.rev(W.R.lan), med: 'elec', t0: 4.4, t1: 4.7, ms0: 36, ms1: 36.1 },
    { pts: W.rev(W.R.radio), med: 'radio', t0: 4.7, t1: 5.6, ms0: 36.1, ms1: 38 },
  ],
  words: CAP('⑦ 返事が戻る', '光 → 電気 → 電波', '※ ほかに：行きと違う道で戻る'),
}))));

FILM.scene('draw', Object.assign({ name: '画面を描く', dur: 5 }, SHOT((kit) => ({
  cam: [{ t: 0, cx: 450, cy: 440, z: 3.4 }, { t: 4.5, cx: 450, cy: 435, z: 3.8 }],
  legs: [{ pts: [[450, 474]], med: 'proc', t0: 0.3, t1: 4.6, ms0: 38, ms1: 80 }],
  ui: (t) => kit.seg(t, 0.8, 4.2),
  words: CAP('⑧ ブラウザが画面を描く', '文字やボタンを並べる'),
}))));

FILM.scene('end', Object.assign({ name: '合計', dur: 4 }, SHOT(() => ({
  hide: true, wt: 0.1,
  cam: [{ t: 0, cx: 3200, cy: 500, z: 0.3 }],
  legs: [{ pts: [W.P.pc], med: 'proc', t0: 0, t1: 1, ms0: 80, ms1: 80 }],
  ui: () => 1,
  words: CAP('合計 約 80 ms', '数字は目安。海外のサーバーなら +100 ms ほど'),
}))));
