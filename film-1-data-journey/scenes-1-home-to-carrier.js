// 前半：全景 → ① パソコン → ② Wi-Fi → ③ 光回線（0 → 4 ms）
const CAP = (line, sub, note) => '<div class="words cap"><h2 class="line">' + line + '</h2>' + (sub ? '<p class="sub">' + sub + (note ? '<span class="note">' + note + '</span>' : '') + '</p>' : '') + '</div>';
const SHOT = (def) => ({ init(kit) { this.s = W.shot(kit, def(kit)); }, render(t) { this.s.render(t); } });

FILM.scene('title', Object.assign({ name: '0.08秒の旅', dur: 5 }, SHOT(() => ({
  hide: true, wt: -0.5,
  cam: [{ t: 0, cx: 3200, cy: 500, z: 0.3 }],
  legs: [{ pts: [W.P.pc], med: 'proc', t0: 0, t1: 1, ms0: 0, ms1: 0 }],
  words: CAP('画面が出るまで 約 0.08 秒', 'データが通る道を追う', '※ 家の回線・通信会社・サーバーの場所で、通る道は変わる'),
}))));

FILM.scene('pc', Object.assign({ name: 'パソコンの中', dur: 6 }, SHOT(() => ({
  cam: [{ t: 0, cx: 500, cy: 440, z: 1.6 }, { t: 2, cx: 460, cy: 410, z: 2.6 }],
  legs: [{ pts: [W.P.pc], med: 'proc', t0: 1, t1: 5, ms0: 0, ms1: 1 }],
  words: CAP('① パソコン', '依頼のデータを作る（0 と 1 の電気信号）', '※ ほかに：スマホ、タブレット'),
}))));

FILM.scene('wifi', Object.assign({ name: '電波で飛ぶ', dur: 6 }, SHOT(() => ({
  cam: [{ t: 0, cx: 600, cy: 440, z: 2.0 }, { t: 5, cx: 640, cy: 440, z: 2.1 }],
  legs: [{ pts: W.R.radio, med: 'radio', t0: 1, t1: 5, ms0: 1, ms1: 3 }],
  photo: { file: 'photo-router.jpg', ar: 0.75, t0: 0.6, k: '実物：Wi-Fi ルーター（エレコム）', c: '写真：Syced / CC0 / Wikimedia Commons' },
  words: CAP('② Wi-Fi ルーターへ：電波', '空気中を飛ぶ', '※ ほかに：LAN ケーブルで直接つなぐ、スマホの電波で基地局へ'),
}))));

FILM.scene('fiber', Object.assign({ name: '光に変わる', dur: 7 }, SHOT(() => ({
  cam: [{ t: 0, cx: 840, cy: 500, z: 1.8 }, { t: 2.3, cx: 840, cy: 500, z: 1.8 }, { t: 4.3, cx: 1600, cy: 440, z: 0.62 }],
  legs: [
    { pts: W.R.lan, med: 'elec', t0: 0.8, t1: 2.2, ms0: 3, ms1: 3.1 },
    { pts: W.R.fiber, med: 'light', t0: 2.4, t1: 6.2, ms0: 3.1, ms1: 4 },
  ],
  photo: { file: 'photo-onu.jpg', ar: 0.75, t0: 0.6, t1: 4.2, k: '実物：壁の光回線の機器（NTT 東日本）', c: '写真：E3uematsu / CC BY-SA 3.0 / Wikimedia Commons' },
  words: CAP('③ 光回線：電気 → 光', '電柱を伝い、途中から地下へ', '※ 例：フレッツ光、auひかり<br>※ ほかに：電話線、ケーブルテレビの線、携帯の電波'),
}))));
