// The book, in 3D. Drag or swipe to turn it, click to flip it, or use the arrow keys.
{
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('[data-book]').forEach(box => {
  box.innerHTML = `<div class="stage" tabindex="0" role="group" aria-label="The book, Built Without a Blueprint by Shazmeen Shaikh. Use the left and right arrow keys to turn it."><div class="bk"><div class="f front"><img src="assets/img/book-cover.jpg" alt="Front cover: Built Without a Blueprint, shaping a life of your own from the circumstances you're given, by Shazmeen Shaikh" draggable="false"></div><div class="f back"><p class="bq">Somewhere between what you were taught, what you had to do, and what you wanted, you built a life.</p><p class="bq">How much of it is yours?</p><p class="bs">A book about shaping a life of your own from the circumstances you're given.</p><p class="bf"><b>Shazmeen Shaikh</b>Arriving July 2027</p></div><div class="f spine"><span>Built Without a Blueprint</span><span>Shazmeen Shaikh</span></div><div class="f edge"></div><div class="f top"></div><div class="f bot"></div></div></div><div class="turn"><button class="btn o" type="button">See the back</button><span class="tiny">Drag the book to turn it around</span></div>`;
  const stage = box.querySelector('.stage'), bk = box.querySelector('.bk'), btn = box.querySelector('.turn button');
  let ry = 28, rx = -6, to = null, v = 0, tx = -6, drag = null, moved = 0, touched = false, seen = false, last = 0, back = false;
  const paint = () => {
    bk.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    const b = Math.cos(ry * Math.PI / 180) < 0; if (b !== back) { back = b; btn.textContent = b ? 'See the front' : 'See the back'; }
  };
  // turn to the front (28 degrees) or the back (208), whichever way is nearer
  const face = b => { touched = true; v = 0; const g = (b ? 208 : 28), n = Math.round((ry - g) / 360); to = g + n * 360; if (still) { ry = to; to = null; paint(); } };
  const loop = t => {
    requestAnimationFrame(loop); if (!seen || document.hidden) return; const dt = Math.min(t - last, 50) / 16.7; last = t;
    if (to !== null) { ry += (to - ry) * Math.min(1, .09 * dt); if (Math.abs(to - ry) < .1) { ry = to; to = null; } }
    else if (!drag && Math.abs(v) > .02) { ry += v * dt; v *= .95 ** dt; }
    else if (!touched && !still) ry = 28 + 7 * Math.sin(t / 1900);
    rx += (tx - rx) * Math.min(1, .12 * dt); paint();
  };
  requestAnimationFrame(loop); paint();
  new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(stage);
  stage.addEventListener('pointerdown', e => { if (e.button) return; drag = { x: e.clientX, y: e.clientY }; moved = 0; v = 0; to = null; touched = true; stage.setPointerCapture(e.pointerId); stage.classList.add('held'); });
  stage.addEventListener('pointermove', e => {
    if (!drag) { if (e.pointerType === 'mouse' && !still) { const q = stage.getBoundingClientRect(); tx = -6 - ((e.clientY - q.top) / q.height - .5) * 12; } return; }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag = { x: e.clientX, y: e.clientY }; moved += Math.abs(dx) + Math.abs(dy); ry += dx * .55; v = still ? 0 : dx * .3; tx = Math.max(-24, Math.min(18, tx - dy * .15)); paint();
  });
  const end = e => { if (!drag) return; drag = null; stage.classList.remove('held'); if (e.type === 'pointerup' && moved < 6) face(!back); };
  stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
  stage.addEventListener('keydown', e => { const d = { ArrowLeft: -20, ArrowRight: 20 }[e.key]; if (d) { e.preventDefault(); touched = true; v = 0; to = (to ?? ry) + d; if (still) { ry = to; to = null; paint(); } } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); face(!back); } });
  btn.addEventListener('click', () => face(!back));
});
}
