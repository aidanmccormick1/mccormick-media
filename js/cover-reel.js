const TOUR_DURATION = 16000;
const TOUR_WIDTH = 3500;
const TOUR_HEIGHT = 880;
const reelChapters = [
  { title: 'Full-stack creative', start: 0, end: .65, focus: .27 },
  { title: 'AI-driven systems', start: .65, end: 1, focus: .86 }
];

function solid(x, y, w, d, h, material = 'slate', base = 0, motion = '', content = '') {
  return `<div class="reel-solid ${material} ${motion}" style="--x:${x}px;--y:${y}px;--w:${w}px;--d:${d}px;--h:${h}px;--base:${base}px"><div class="solid-top">${content}</div><span class="solid-front"></span><span class="solid-back"></span><span class="solid-left"></span><span class="solid-right"></span></div>`;
}

function renderedScene(variant = 0) {
  return `<div class="rendered-scene scene-variant-${variant}"><span class="scene-sun"></span><span class="scene-ridge ridge-back"></span><span class="scene-ridge ridge-front"></span><span class="scene-tower"></span><span class="scene-reflection"></span></div>`;
}

function viewfinder() {
  return `<div class="capture-display"><div class="capture-display-bar"><span>VIEWFINDER</span><span>AF-C</span></div><div class="capture-preview">${renderedScene()}<div class="composition-guides"></div><div class="capture-focus"><i></i><i></i><i></i><i></i></div></div><div class="capture-display-bar exposure-label"><span>1/250</span><span>F 2.8</span><span>ISO 100</span></div></div>`;
}

const tourPath = 'M-180 650 H80 Q145 650 145 585 V510 Q145 450 205 450 H960 Q1035 450 1035 525 V590 Q1035 660 1105 660 H1230 Q1300 660 1300 590 V560 H2180 Q2250 560 2250 490 V390 Q2250 320 2320 320 H2390 Q2450 320 2450 380 V475 Q2450 525 2500 525 H3120 Q3190 525 3190 595 V625 Q3190 680 3245 680 H3520';

function route() {
  return `<svg class="tour-route" viewBox="0 0 ${TOUR_WIDTH} ${TOUR_HEIGHT}" overflow="visible" aria-hidden="true"><path class="route-channel tour-route-geometry" d="${tourPath}"/><path class="route-trace" d="${tourPath}"/><path class="route-signal-halo" pathLength="1000" d="${tourPath}"/><path class="route-signal" pathLength="1000" d="${tourPath}"/></svg><div class="tour-marker"><i></i></div>`;
}

function captureWorld() {
  const parts = [
    solid(208, 320, 120, 87, 14, 'foundation'), solid(208, 473, 120, 81, 14, 'foundation'),
    solid(840, 320, 120, 87, 14, 'foundation'), solid(840, 473, 120, 81, 14, 'foundation'),
    solid(100, 260, 110, 110, 25, 'slate'), solid(100, 260, 110, 110, 12, 'silver', 25),
    solid(1080, 480, 100, 130, 42, 'slate'), solid(1010, 685, 190, 84, 12, 'foundation'),
    solid(140, 80, 240, 110, 32, 'slate'), solid(920, 75, 110, 85, 60, 'silver'),
    solid(90, 755, 240, 95, 35, 'slate'), solid(730, 720, 180, 100, 25, 'slate')
  ];
  [240, 875].forEach((x, i) => {
    const height = [100, 120][i];
    parts.push(solid(x, 345, 45, 48, height, 'silver', 14), solid(x, 487, 45, 48, height, 'silver', 14),
      solid(x, 345, 45, 190, 28, 'silver', height + 14),
      solid(x + 8, 392, 29, 96, 3, 'accent', height + 42));
  });
  parts.push(solid(360, 130, 480, 310, 12, 'foundation'), solid(445, 170, 310, 215, 34, 'slate', 12),
    solid(390, 150, 420, 270, 16, 'display-device', 46, '', viewfinder()));
  return parts.join('');
}

function webScreen(mobile = false) {
  return `<div class="web-screen ${mobile ? 'web-screen-mobile' : 'web-screen-desktop'}"><div class="web-browser-bar"><span class="web-browser-dots"><i></i><i></i><i></i></span><span>${mobile ? 'MOBILE' : 'RESPONSIVE LAYOUT'}</span></div><div class="web-design-page"><div class="web-design-nav"><strong>STUDIO</strong><span>WORK / ABOUT</span></div><div class="web-design-main"><div><strong>Made to<br>move.</strong><span class="web-design-button">Selected work</span></div>${renderedScene(3)}</div><div class="web-design-footer"><span>DESIGN</span><span>DEVELOPMENT</span></div></div></div>`;
}

function digitalWorld() {
  const parts = [];
  const towers = [
    [180, 125, 90, 90, 42, 'slate'], [950, 90, 110, 100, 110, 'tower'],
    [65, 280, 100, 105, 85, 'tower'], [1050, 440, 95, 100, 70, 'silver'],
    [130, 670, 110, 95, 36, 'silver'], [495, 705, 155, 95, 42, 'slate'], [840, 700, 110, 85, 70, 'tower']
  ];
  for (const [x, y, w, d, h, mat] of towers) {
    parts.push(solid(x - 10, y - 10, w + 20, d + 20, 8, 'foundation'));
    parts.push(solid(x, y, w, d, h, mat, 8));
    if (mat === 'tower') parts.push(solid(x + 8, y + 8, w - 16, 5, 3, 'accent', h + 8));
  }
  parts.push(solid(242, 140, 592, 386, 16, 'foundation'),
    solid(275, 175, 530, 320, 26, 'display-device', 16, '', webScreen()),
    solid(836, 234, 180, 315, 11, 'foundation'),
    solid(853, 252, 146, 278, 25, 'display-device', 11, '', webScreen(true)),
    solid(510, 586, 152, 64, 16, 'slate'),
    solid(682, 586, 132, 64, 16, 'slate'),
    '<svg class="device-link" viewBox="0 0 1200 880" aria-hidden="true"><path d="M806 335 H821 Q832 335 832 346 V389 Q832 400 843 400 H853"/><path class="device-link-pulse" pathLength="100" d="M806 335 H821 Q832 335 832 346 V389 Q832 400 843 400 H853"/></svg>');
  return parts.join('');
}

function aiWorld() {
  const parts = [
    solid(2480, 160, 730, 310, 14, 'foundation'),
    solid(2520, 208, 150, 122, 25, 'slate', 14, '', '<div class="tour-node"><span>INPUT</span><i></i><i></i><i></i></div>'),
    solid(2700, 175, 260, 245, 24, 'slate', 14),
    solid(2720, 195, 220, 205, 45, 'silver', 38),
    solid(2745, 220, 170, 155, 14, 'display-device', 83, '', '<div class="tour-chip"><span>AI</span><i></i></div>'),
    solid(3000, 205, 160, 94, 28, 'slate', 14, '', '<div class="tour-node tour-node-output"><span>BUILD</span><i></i><i></i></div>'),
    solid(3000, 327, 160, 94, 28, 'slate', 14, '', '<div class="tour-node tour-node-output"><span>AUTOMATE</span><i></i><i></i></div>'),
    solid(2520, 352, 140, 70, 18, 'slate', 14),
    solid(2510, 685, 150, 105, 60, 'tower'), solid(2840, 680, 130, 95, 28, 'slate'), solid(3160, 720, 170, 110, 42, 'silver'),
    solid(2350, 100, 100, 105, 55, 'tower'), solid(3260, 115, 130, 105, 90, 'tower')
  ];
  for (let i = 0; i < 7; i++) {
    parts.push(solid(2714 + i * 32, 167, 12, 27, 5, 'accent', 38), solid(2714 + i * 32, 401, 12, 27, 5, 'accent', 38));
  }
  const traces = ['M2595 525 V355 H2595 V330', 'M2595 355 H2740 V325', 'M2830 420 V525', 'M2940 270 H3000', 'M2940 350 H3000', 'M3080 421 V525'];
  parts.push(`<svg class="tour-ai-traces" viewBox="0 0 ${TOUR_WIDTH} ${TOUR_HEIGHT}">${traces.map(d => `<path d="${d}"/><path class="tour-ai-pulse" pathLength="100" d="${d}"/>`).join('')}</svg>`);
  return parts.join('');
}

export function coverReel() {
  const typography = layer => `<div class="tour-type-layer tour-type-${layer}"><div class="tour-title tour-title-creative"><strong><span>FULL-STACK</span><span>CREATIVE.</span></strong>${layer === 'front' ? '<span class="tour-subtitle">FILM · PHOTO · WEB</span>' : ''}</div><div class="tour-title tour-title-ai"><strong><span>AI-DRIVEN</span><span>SYSTEMS.</span></strong></div></div>`;
  return `<div class="cover-reel" aria-label="Creative work in motion">
    <h1 class="cover-accessible-heading">Full-stack creative. AI-driven systems. Film, photo, web.</h1>
    <div class="cover-stage" aria-hidden="true">
      <div class="cover-shot tour-shot is-active"><div class="tour-world tour-ground-world"><div class="reel-ground"></div></div>${typography('back')}<div class="tour-world tour-object-world">${route()}<div class="tour-zone">${captureWorld()}</div><div class="tour-zone tour-zone-web">${digitalWorld()}</div>${aiWorld()}</div>${typography('front')}</div>
    </div>
    <div class="cover-foreground">
      <div class="cover-reel-controls" role="group" aria-label="Cover animation controls">
        <button type="button" class="cover-play-toggle" aria-label="Pause cover animation" title="Pause"><span class="cover-play-icon" aria-hidden="true"></span></button>
        <div class="cover-chapters">${reelChapters.map((chapter, index) => `<button type="button" class="cover-chapter" data-cover-chapter="${index}" aria-label="Show ${chapter.title} scene" ${index === 0 ? 'aria-current="true"' : ''}><span class="cover-chapter-track"><i></i></span></button>`).join('')}</div>
        <a class="cover-next" href="#image-studies" aria-label="Next: Photography" title="Next: Photography"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6"/></svg></a>
      </div>
    </div>
  </div>`;
}

export function initCoverReel() {
  const reel = document.querySelector('.cover-reel');
  if (!reel) return;
  const buttons = [...reel.querySelectorAll('.cover-chapter')];
  const bars = buttons.map(button => button.querySelector('.cover-chapter-track i'));
  const stage = reel.querySelector('.cover-stage');
  const toggle = reel.querySelector('.cover-play-toggle');
  const worlds = [...reel.querySelectorAll('.tour-world')];
  const path = reel.querySelector('.tour-route-geometry');
  const marker = reel.querySelector('.tour-marker');
  const signals = [...reel.querySelectorAll('.route-signal, .route-signal-halo')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const nextCard = document.getElementById('image-studies');
  const length = path.getTotalLength();
  const startDistance = 260, endDistance = length - 480;
  let active = -1, elapsed = reduced.matches ? TOUR_DURATION * reelChapters[0].focus : 0, lastTime = null, frame = null;
  let visible = false, paused = reduced.matches;
  let canAdvance = !location.hash && window.scrollY < 32 && !reduced.matches;
  const initialScroll = window.scrollY;
  let baseScale = 1;

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const smooth = v => { const x = clamp(v, 0, 1); return x * x * (3 - 2 * x); };
  const pointAt = distance => path.getPointAtLength(clamp(distance, 0, length));

  function renderTour() {
    const p = clamp(elapsed / TOUR_DURATION, 0, 1);
    const distance = startDistance + (endDistance - startDistance) * p;
    const point = pointAt(distance), ahead = pointAt(distance + 145), behind = pointAt(distance - 115);
    const direction = Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180 / Math.PI;
    const x = point.x + (ahead.x - point.x) * .36;
    const y = point.y - 112 + (ahead.y - point.y) * .22;
    const yaw = -25 + clamp(direction * .15, -11, 11);
    const tilt = 51 - 5 * Math.sin(p * Math.PI);
    const scale = baseScale * (1 + .045 * Math.sin(p * Math.PI * 2));
    const transform = `scale(${scale.toFixed(4)}) rotateX(${tilt.toFixed(2)}deg) rotateZ(${yaw.toFixed(2)}deg) translate3d(${-x.toFixed(2)}px,${-y.toFixed(2)}px,0)`;
    worlds.forEach(world => { world.style.transform = transform; });
    marker.style.transform = `translate3d(${point.x.toFixed(2)}px,${point.y.toFixed(2)}px,4px) translate(-50%,-50%)`;
    signals.forEach(signal => { signal.style.strokeDashoffset = String(55 - distance / length * 1000); });

    const creativeIn = smooth((p - .035) / .085), creativeOut = smooth((p - .43) / .10);
    const aiIn = smooth((p - .65) / .11);
    stage.style.setProperty('--creative-opacity', String(creativeIn * (1 - creativeOut)));
    stage.style.setProperty('--creative-y', `${(1 - creativeIn) * 45 - creativeOut * 35}px`);
    stage.style.setProperty('--ai-opacity', String(aiIn));
    stage.style.setProperty('--ai-y', `${(1 - aiIn) * 45}px`);

    const chapter = p >= reelChapters[1].start ? 1 : 0;
    if (chapter !== active) {
      active = chapter;
      buttons.forEach((button, i) => {
        if (i === active) button.setAttribute('aria-current', 'true');
        else button.removeAttribute('aria-current');
      });
    }
    bars.forEach((bar, i) => {
      const {start, end} = reelChapters[i];
      bar.style.transform = `scaleX(${clamp((p - start) / (end - start), 0, 1)})`;
    });
  }

  function sizeWorld() {
    const { clientWidth: w, clientHeight: h } = stage;
    baseScale = w >= 700 ? Math.max(w / 1220, h / 800) : Math.max(w / 640, Math.min(h / 950, .92));
    renderTour();
  }
  sizeWorld();
  if ('ResizeObserver' in window) new ResizeObserver(sizeWorld).observe(stage);
  else window.addEventListener('resize', sizeWorld);

  function select(index, reset = false) {
    elapsed = reset ? 0 : TOUR_DURATION * reelChapters[index].focus;
    lastTime = null;
    renderTour();
  }
  function run(now) {
    frame = null;
    if (lastTime !== null) elapsed = Math.min(TOUR_DURATION, elapsed + Math.min(now - lastTime, 100));
    lastTime = now;
    if (elapsed >= TOUR_DURATION) {
      if (canAdvance && nextCard) {
        canAdvance = false;
        renderTour();
        reel.classList.remove('is-playing');
        lastTime = null;
        nextCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      select(0, true);
      lastTime = now;
    }
    renderTour();
    frame = requestAnimationFrame(run);
  }
  function sync() {
    const playing = visible && !paused && !reduced.matches && !document.hidden && !document.body.classList.contains('preloader-active');
    reel.classList.toggle('is-playing', playing);
    const isPaused = paused || reduced.matches;
    toggle.classList.toggle('is-paused', isPaused);
    toggle.setAttribute('aria-label', isPaused ? 'Play cover animation' : 'Pause cover animation');
    toggle.setAttribute('title', isPaused ? 'Play' : 'Pause');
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
  reduced.addEventListener('change', () => {
    takeControl();
    paused = reduced.matches;
    if (reduced.matches) select(active);
    sync();
  });
  for (const event of ['wheel', 'touchstart', 'pointerdown', 'focusin', 'keydown']) {
    document.addEventListener(event, takeControl, { passive: true });
  }
  window.addEventListener('scroll', () => {
    if (Math.abs(window.scrollY - initialScroll) > 16) takeControl();
  }, { passive: true });
  new IntersectionObserver(entries => {
    const wasVisible = visible;
    visible = entries[0].intersectionRatio >= 0.55;
    if (visible && !wasVisible && elapsed >= TOUR_DURATION) select(0, true);
    sync();
  }, { threshold: [0, 0.55] }).observe(stage);
  sync();
}
