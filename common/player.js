// 再生機。1920×1080 の舞台を窓に合わせて縮め、各場面を「場面の中の秒数 t」だけから描く。
// 操作：クリック／スペース＝再生・一時停止、← →＝前後の場面、F＝全画面。
(function () {
  const clamp01 = (x) => Math.max(0, Math.min(1, x));
  const K = {
    clamp01,
    seg: (t, a, b) => clamp01((t - a) / (b - a)),
    lerp: (a, b, u) => a + (b - a) * u,
    eo: (x) => 1 - Math.pow(1 - x, 3),
    eio: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
    rng(seed) {
      let a = seed >>> 0;
      return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    },
    h(html) {
      const tp = document.createElement('template'); tp.innerHTML = html.trim();
      if (tp.content.childElementCount === 1) return tp.content.firstElementChild;
      const d = document.createElement('div'); d.style.display = 'contents'; d.append(tp.content); return d;
    },
    css(text) { const s = document.createElement('style'); s.textContent = text; document.head.append(s); },
  };
  const scenes = [];
  window.FILM = { kit: K, scene(id, def) { scenes.push(Object.assign({ id }, def)); } };
  const fmt = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

  function start() {
    const stage = document.getElementById('stage'), view = document.getElementById('view');
    const $ = (id) => document.getElementById(id);
    const ui = { play: $('play'), prev: $('prev'), next: $('next'), seek: $('seek'), time: $('time'), chips: $('chips'), stop: $('stop-each') };
    let total = 0;
    scenes.forEach((s, i) => {
      s.t0 = total; total += s.dur;
      s.box = document.createElement('div'); s.box.className = 'scene'; stage.append(s.box);
      try { s.init(Object.assign({}, K, { stage: s.box, dur: s.dur, start: s.t0 })); }
      catch (e) { s.err = e; s.box.innerHTML = '<p class="err">' + s.name + '：描画エラー ' + e.message + '</p>'; console.error(e); }
      s.chip = document.createElement('button'); s.chip.textContent = (i + 1) + '. ' + s.name;
      s.chip.onclick = () => { playing = false; go(s.t0); };
      ui.chips.append(s.chip);
    });
    ui.seek.max = total; ui.seek.step = 0.01;
    let t = 0, playing = false, last = 0, shown = null;
    const idx = (x) => { let i = 0; scenes.forEach((s, j) => { if (x >= s.t0) i = j; }); return i; };

    function draw() {
      const i = idx(t), s = scenes[i];
      if (shown !== s) {
        if (shown) { shown.box.style.display = 'none'; shown.chip.classList.remove('on'); }
        s.box.style.display = 'block'; s.chip.classList.add('on'); shown = s;
      }
      if (!s.err) { try { s.render(t - s.t0); } catch (e) { s.err = e; console.error(e); } }
      ui.seek.value = t;
      ui.time.textContent = fmt(t) + ' / ' + fmt(total) + '　場面 ' + (i + 1) + '：' + s.name;
      ui.play.textContent = playing ? '❚❚ 一時停止' : '▶ 再生';
    }
    function go(x) { t = Math.max(0, Math.min(total - 0.001, x)); draw(); }
    function toggle() {
      if (!playing) {
        const s = scenes[idx(t)];
        if (s.t0 + s.dur - t < 0.05) t = Math.min(s.t0 + s.dur, total - 0.001); // 場面の終わりで止まっていたら次の場面から
        if (t >= total - 0.01) t = 0;
        last = performance.now();
      }
      playing = !playing; draw();
      if (playing) requestAnimationFrame(tick);
    }
    function tick() {
      if (!playing) return;
      // 時計は戻さない（戻ると前の場面の終わりに入り、「場面ごとに止める」でそこから進めなくなる）
      const now = performance.now(), dt = Math.max(0, Math.min(0.1, (now - last) / 1000)); last = now;
      const s = scenes[idx(t)], end = s.t0 + s.dur;
      let nt = t + dt;
      if (nt >= end && ui.stop.checked) { nt = end - 0.001; playing = false; } // 場面の終わりで止める
      if (nt >= total) { nt = total - 0.001; playing = false; }
      t = nt; draw();
      if (playing) requestAnimationFrame(tick);
    }
    function step(d) {
      const i = idx(t), s = scenes[i];
      playing = false;
      if (d < 0) go(t - s.t0 > 0.6 || i === 0 ? s.t0 : scenes[i - 1].t0);
      else go(i + 1 < scenes.length ? scenes[i + 1].t0 : total);
    }
    function fit() {
      const r = view.getBoundingClientRect(), k = Math.min(r.width / 1920, r.height / 1080);
      stage.style.transform = 'translate(' + (r.width - 1920 * k) / 2 + 'px,' + (r.height - 1080 * k) / 2 + 'px) scale(' + k + ')';
    }
    // ボタンにフォーカスを残さない（残るとスペースキーで再生と停止が 2 回続けて起き、止まって見える）
    document.querySelectorAll('.bar button, .bar input').forEach((e) => { e.addEventListener('mousedown', (ev) => { if (e.type !== 'range') ev.preventDefault(); }); });
    ui.play.onclick = toggle; stage.onclick = toggle;
    ui.prev.onclick = () => step(-1); ui.next.onclick = () => step(1);
    ui.seek.oninput = () => { playing = false; go(+ui.seek.value); };
    ui.seek.onchange = () => ui.seek.blur(); // ← → キーがシークバーと場面送りの両方に効かないように
    window.addEventListener('keydown', (e) => {
      if (e.key === ' ') { e.preventDefault(); toggle(); }
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'f' || e.key === 'F') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); }
    });
    window.addEventListener('resize', fit);
    // URL の末尾に #t=12.5 と付けると、その秒数を表示した状態で開く
    const m = location.hash.match(/t=([\d.]+)/);
    fit(); go(m ? +m[1] : 0);
    if (/play/.test(location.hash)) toggle(); // 確認用：#play で開いてすぐ再生
  }
  window.addEventListener('error', (e) => {
    const p = document.createElement('p');
    p.style.cssText = 'position:fixed;left:8px;top:8px;margin:0;padding:6px 10px;background:#b00;color:#fff;font:14px monospace;z-index:9';
    p.textContent = 'エラー：' + e.message + '（' + (e.filename || '').split('/').pop() + ':' + e.lineno + '）';
    document.body.append(p);
  });
  window.addEventListener('DOMContentLoaded', start);
})();
