const reelChapters = [
  { label: 'Capture', title: 'Capture', duration: 4000, tone: 'capture' },
  { label: 'Motion', title: 'Motion', duration: 4000, tone: 'motion' },
  { label: 'Digital', title: 'Digital', duration: 4000, tone: 'digital' }
];

function solid(x, y, w, d, h, material = 'slate', base = 0, motion = '') {
  return `<div class="reel-solid ${material} ${motion}" style="--x:${x}px;--y:${y}px;--w:${w}px;--d:${d}px;--h:${h}px;--base:${base}px"><span class="solid-top"></span><span class="solid-front"></span><span class="solid-back"></span><span class="solid-left"></span><span class="solid-right"></span></div>`;
}

function route(path) {
  return `<svg class="reel-route" viewBox="0 0 1200 880" overflow="visible" aria-hidden="true"><path class="route-channel" d="${path}"/><path class="route-trace" d="${path}"/><path class="route-signal-halo" pathLength="1000" d="${path}"/><path class="route-signal" pathLength="1000" d="${path}"/></svg>`;
}

const captureRoute = 'M-300 680 H235 Q285 680 285 630 V490 Q285 440 335 440 H875 Q925 440 925 390 V250 Q925 200 975 200 H1500';
const motionRoute = 'M-300 560 H250 Q300 560 300 510 V450 Q300 400 350 400 H880 Q930 400 930 450 V540 Q930 590 980 590 H1500';
const digitalRoute = 'M-300 700 H240 Q290 700 290 650 V490 Q290 440 340 440 H810 Q860 440 860 390 V250 Q860 200 910 200 H1500';

function captureWorld() {
  const parts = [
    solid(350, 265, 500, 115, 14, 'foundation'),
    solid(350, 500, 500, 115, 14, 'foundation'),
    solid(100, 260, 110, 110, 25, 'slate'), solid(100, 260, 110, 110, 12, 'silver', 25),
    solid(1040, 480, 140, 130, 42, 'slate'), solid(1010, 680, 190, 84, 12, 'foundation'),
    solid(140, 80, 240, 110, 32, 'slate'), solid(920, 75, 110, 85, 60, 'silver'),
    solid(90, 755, 240, 95, 35, 'slate'), solid(730, 720, 180, 100, 25, 'slate')
  ];
  [405, 580, 755].forEach((x, i) => {
    const height = [112, 155, 112][i];
    parts.push(solid(x, 345, 45, 48, height, 'silver'), solid(x, 487, 45, 48, height, 'silver'),
      solid(x, 345, 45, 190, 28, 'silver', height),
      solid(x + 8, 392, 29, 96, 3, 'accent', height + 28));
  });
  return route(captureRoute) + parts.join('');
}

function motionWorld() {
  const parts = [];
  const trackColors = ['slate', 'silver', 'slate', 'silver'];
  [150, 245, 515, 610].forEach((y, lane) => {
    parts.push(solid(160, y, 910, 68, 7, 'foundation'));
    const sizes = lane % 2 === 0 ? [120, 210, 135, 190, 125] : [190, 100, 200, 120, 170];
    let x = 185 + lane * 12;
    sizes.forEach((w, i) => {
      const h = 10 + ((i + lane) % 3) * 13;
      parts.push(solid(x, y + 8, w, 52, h, trackColors[lane], 7, 'track-piece'));
      if ((i + lane) % 3 === 1) parts.push(solid(x + 9, y + 13, Math.max(40, w - 18), 3, 2, 'accent', h + 7, 'track-piece'));
      x += w + 12;
    });
  });
  parts.push(solid(565, 312, 15, 194, 8, 'silver'), solid(585, 315, 3, 188, 2, 'accent', 8));
  parts.push(solid(46, 70, 84, 90, 44, 'slate'), solid(1080, 700, 132, 95, 42, 'slate'));
  return route(motionRoute) + parts.join('');
}

function digitalWorld() {
  const parts = [];
  const towers = [
    [310, 140, 105, 110, 65, 'slate'], [440, 145, 110, 100, 154, 'tower'],
    [575, 120, 135, 125, 244, 'tower'], [735, 155, 110, 110, 126, 'silver'],
    [340, 285, 110, 98, 105, 'silver'], [475, 280, 115, 100, 184, 'tower'],
    [640, 275, 135, 108, 85, 'slate'], [785, 300, 85, 84, 130, 'tower'],
    [385, 490, 108, 105, 70, 'slate'], [528, 495, 115, 112, 150, 'tower'],
    [680, 500, 135, 105, 58, 'silver'], [840, 510, 95, 88, 105, 'slate'],
    [435, 650, 125, 110, 130, 'tower'], [590, 645, 155, 125, 75, 'slate'],
    [790, 650, 130, 100, 168, 'tower']
  ];
  for (const [x, y, w, d, h, mat] of towers) {
    parts.push(solid(x - 10, y - 10, w + 20, d + 20, 8, 'foundation'));
    parts.push(solid(x, y, w, d, h, mat, 8));
    if (mat === 'tower') parts.push(solid(x + 8, y + 8, w - 16, 5, 3, 'accent', h + 8));
  }
  [[92,170,100,95,44],[1060,120,140,105,96],[60,555,140,95,59],[990,350,135,100,72],[1030,730,140,90,46]].forEach(v => parts.push(solid(...v, 'slate')));
  return route(digitalRoute) + parts.join('');
}

export function coverReel() {
  const worlds = [captureWorld(), motionWorld(), digitalWorld()];
  return `<div class="cover-reel" aria-label="Creative work in motion">
    <div class="cover-stage" aria-hidden="true">
      ${reelChapters.map((chapter, i) => `<div class="cover-shot shot-${chapter.tone}${i === 0 ? ' is-active' : ''}"><div class="reel-world"><div class="reel-ground"></div><div class="reel-world-drift">${worlds[i]}</div></div></div>`).join('')}
    </div>
    <div class="cover-foreground">
      <div class="cover-copy">
        <p class="cover-location">Santa Barbara / Orange County</p>
        <h1>Photo. Film. Web.</h1>
        <p class="cover-intro">Creative work for people, projects, and places.</p>
        <div class="cover-actions"><a class="cover-work-link" href="/pages/work/">View the work <span aria-hidden="true">↗</span></a><a class="cover-contact-link" href="/pages/contact/">Let's talk</a></div>
      </div>
      <div class="cover-reel-controls" role="group" aria-label="Cover animation controls">
        <div class="cover-control-top"><span class="cover-count" aria-hidden="true">01 / 03</span><button type="button" class="cover-play-toggle" aria-label="Pause cover animation">Pause</button></div>
        <div class="cover-chapters">${reelChapters.map((chapter, index) => `<button type="button" class="cover-chapter" data-cover-chapter="${index}" aria-label="Show ${chapter.title} scene" ${index === 0 ? 'aria-current="true"' : ''}><span>${chapter.label}</span><span class="cover-chapter-track"><i></i></span></button>`).join('')}</div>
        <a class="cover-next" href="#image-studies">Next: Photography <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </div>`;
}

export function initCoverReel() {
  const reel = document.querySelector('.cover-reel');
  if (!reel) return;
  const shots = [...reel.querySelectorAll('.cover-shot')];
  const buttons = [...reel.querySelectorAll('.cover-chapter')];
  const bars = buttons.map(button => button.querySelector('.cover-chapter-track i'));
  const stage = reel.querySelector('.cover-stage');
  const toggle = reel.querySelector('.cover-play-toggle');
  const count = reel.querySelector('.cover-count');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const nextCard = document.getElementById('image-studies');
  let active = 0, elapsed = 0, lastTime = null, frame = null;
  let visible = false, paused = reduced.matches;
  let canAdvance = !location.hash && window.scrollY < 32 && !reduced.matches;
  const initialScroll = window.scrollY;

  function sizeWorld() {
    const { clientWidth: w, clientHeight: h } = stage;
    const desktop = w >= 700;
    const scale = desktop ? Math.max(w / 1080, h / 760) : Math.max(w / 570, Math.min(h / 750, 1.12));
    stage.style.setProperty('--world-scale', String(scale));
  }
  sizeWorld();
  if ('ResizeObserver' in window) new ResizeObserver(sizeWorld).observe(stage);
  else window.addEventListener('resize', sizeWorld);

  function renderProgress() {
    bars.forEach((bar, index) => {
      const fraction = index < active ? 1 : index === active ? Math.min(1, elapsed / reelChapters[active].duration) : 0;
      bar.style.transform = `scaleX(${fraction})`;
    });
  }
  function select(index) {
    reel.classList.remove('is-manual');
    shots.forEach((shot, i) => shot.classList.toggle('is-active', i === index));
    active = index;
    elapsed = 0;
    lastTime = null;
    buttons.forEach((button, i) => {
      if (i === active) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    count.textContent = `${String(active + 1).padStart(2, '0')} / ${String(shots.length).padStart(2, '0')}`;
    renderProgress();
  }
  function run(now) {
    frame = null;
    if (lastTime !== null) elapsed += Math.min(now - lastTime, 100);
    lastTime = now;
    if (elapsed >= reelChapters[active].duration) {
      if (active === shots.length - 1 && canAdvance && nextCard) {
        canAdvance = false;
        renderProgress();
        reel.classList.remove('is-playing');
        lastTime = null;
        nextCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      select((active + 1) % shots.length);
      lastTime = now;
    }
    renderProgress();
    frame = requestAnimationFrame(run);
  }
  function sync() {
    const playing = visible && !paused && !reduced.matches && !document.hidden && !document.body.classList.contains('preloader-active');
    reel.classList.toggle('is-playing', playing);
    toggle.textContent = paused || reduced.matches ? 'Play' : 'Pause';
    toggle.setAttribute('aria-label', paused || reduced.matches ? 'Play cover animation' : 'Pause cover animation');
    toggle.disabled = reduced.matches;
    if (playing && frame === null) {
      lastTime = null;
      frame = requestAnimationFrame(run);
    } else if (!playing && frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
      lastTime = null;
    }
  }
  const takeControl = () => { canAdvance = false; };
  buttons.forEach((button, index) => button.addEventListener('click', () => {
    takeControl();
    paused = true;
    select(index);
    reel.classList.add('is-manual');
    sync();
  }));
  toggle.addEventListener('click', () => {
    takeControl();
    paused = !paused;
    if (!paused) reel.classList.remove('is-manual');
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  if (document.body.classList.contains('preloader-active')) {
    const preloaderObserver = new MutationObserver(() => {
      if (!document.body.classList.contains('preloader-active')) {
        preloaderObserver.disconnect();
        sync();
      }
    });
    preloaderObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }
  reel.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible')) { paused = true; sync(); }
  });
  reduced.addEventListener('change', () => { takeControl(); paused = reduced.matches; sync(); });
  for (const event of ['wheel', 'touchstart', 'pointerdown', 'focusin', 'keydown']) {
    document.addEventListener(event, takeControl, { passive: true });
  }
  window.addEventListener('scroll', () => {
    if (Math.abs(window.scrollY - initialScroll) > 16) takeControl();
  }, { passive: true });
  new IntersectionObserver(entries => {
    const wasVisible = visible;
    visible = entries[0].intersectionRatio >= 0.55;
    if (visible && !wasVisible && elapsed >= reelChapters[active].duration) select(0);
    sync();
  }, { threshold: [0, 0.55] }).observe(stage);
  sync();
}
