(() => {
  const viewport = document.querySelector('#endeavors .endeavors-window');
  if (!viewport) return;
  const track = viewport.querySelector('.about-cards');
  const cards = [...track.children];
  const desktop = matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const speed = 32; // CSS pixels per second
  let clones = [], phase = 0, frame = 0, last = null;
  function clone(card) {
    const copy = card.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.inert = true;
    clones.push(copy);
    return copy;
  }
  function step() { return (viewport.clientWidth + 24) / 3; }
  function paint() { track.style.transform = `translate3d(${-(4-phase)*step()}px,0,0)`; }
  function tick(now) {
    if (last !== null) phase = (phase + Math.min(now-last, 100)*speed/1000/step()) % 4;
    last = now;
    paint();
    frame = requestAnimationFrame(tick);
  }
  function stop() { cancelAnimationFrame(frame); frame = 0; last = null; }
  function start() { if (desktop.matches && !frame) frame = requestAnimationFrame(tick); }
  function configure() {
    stop();
    clones.forEach(c => c.remove()); clones = [];
    viewport.classList.remove('is-rotating');
    track.style.removeProperty('transform');
    track.style.removeProperty('transition');
    if (!desktop.matches) return;
    track.prepend(...cards.map(clone));
    viewport.classList.add('is-rotating');
    track.style.transition = 'none';
    phase = 0; paint();
    if (viewport.matches(':hover')) start();
  }
  viewport.addEventListener('mouseenter', start);
  viewport.addEventListener('mouseleave', stop);
  desktop.addEventListener('change', configure);
  window.addEventListener('resize', () => { if (desktop.matches) paint(); });
  configure();
})();
