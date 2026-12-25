// Side quests: a dusk sky. Stars twinkle, and join into constellations around the pointer.
{
const sky = document.getElementById('sky'), c = document.getElementById('stars'), x = c.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
// x is a share of the width; y is in pixels, so stars stay put when a panel opens
const S = Array.from({ length: 190 }, () => ({ x: rnd(), y: 30 + rnd() * 1400, r: .6 + rnd() ** 3 * 1.7, p: rnd() * 6.3, warm: rnd() > .7 }));
let W = 0, H = 0, mx = -999, my = -999, seen = false, last = 0;
const size = () => { const k = Math.min(devicePixelRatio || 1, 2); W = sky.clientWidth; H = sky.clientHeight; if (!W) return; c.width = W * k; c.height = H * k; x.setTransform(k, 0, 0, k, 0, 0); draw(last); };
const draw = t => {
  x.clearRect(0, 0, W, H); const near = [];
  for (const s of S) {
    const X = s.x * W, fade = Math.min(1, (H - 230 - s.y) / 260); if (fade <= 0) continue;
    x.globalAlpha = fade * (still ? .8 : .55 + .4 * Math.sin(t / 900 + s.p)); x.fillStyle = s.warm ? '#ffd9a0' : '#fff'; x.beginPath(); x.arc(X, s.y, s.r, 0, 6.3); x.fill();
    const d = Math.hypot(X - mx, s.y - my); if (d < 190) near.push([X, s.y, d, fade]);
  }
  x.strokeStyle = '#ffe3bd'; x.lineWidth = 1;
  near.forEach((a, i) => near.slice(i + 1).forEach(b => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d < 120) { x.globalAlpha = .6 * a[3] * (1 - d / 120) * (1 - Math.max(a[2], b[2]) / 190); x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); } }));
  x.globalAlpha = 1;
};
new ResizeObserver(size).observe(sky);
new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(sky);
if (!still) {
  const loop = t => { requestAnimationFrame(loop); if (!seen || document.hidden || t - last < 33) return; last = t; draw(t); }; requestAnimationFrame(loop);
  const sec = sky.parentElement;
  sec.addEventListener('pointermove', e => { const q = sky.getBoundingClientRect(); mx = e.clientX - q.left; my = e.clientY - q.top; }, { passive: true });
  sec.addEventListener('pointerleave', () => { mx = my = -999; });
}
}
