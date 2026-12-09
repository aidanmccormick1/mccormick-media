const reelChapters = [
  { label: 'Photo', title: 'Photography', detail: 'Compose, find focus, and capture the moment.', duration: 5000, tone: 'capture' },
  { label: 'Film', title: 'Film & editing', detail: 'Cut footage, layer graphics, and shape the sound.', duration: 7000, tone: 'motion' },
  { label: 'Web', title: 'Web & digital', detail: 'Build experiences that work across screens.', duration: 5000, tone: 'digital' }
];

function solid(x, y, w, d, h, material = 'slate', base = 0, motion = '', content = '') {
  return `<div class="reel-solid ${material} ${motion}" style="--x:${x}px;--y:${y}px;--w:${w}px;--d:${d}px;--h:${h}px;--base:${base}px"><div class="solid-top">${content}</div><span class="solid-front"></span><span class="solid-back"></span><span class="solid-left"></span><span class="solid-right"></span></div>`;
}

function worldLabel(x, y, z, label) {
  return `<span class="world-label" style="--label-x:${x}px;--label-y:${y}px;--label-z:${z}px">${label}</span>`;
}

function renderedScene(variant = 0) {
  return `<div class="rendered-scene scene-variant-${variant}"><span class="scene-sun"></span><span class="scene-ridge ridge-back"></span><span class="scene-ridge ridge-front"></span><span class="scene-tower"></span><span class="scene-reflection"></span></div>`;
}

function viewfinder() {
  return `<div class="capture-display"><div class="capture-display-bar"><span>VIEWFINDER</span><span>AF-C</span></div><div class="capture-preview">${renderedScene()}<div class="composition-guides"></div><div class="capture-focus"><i></i><i></i><i></i><i></i></div></div><div class="capture-display-bar exposure-label"><span>1/250</span><span>F 2.8</span><span>ISO 100</span></div></div>`;
}

function route(path) {
  return `<svg class="reel-route" viewBox="0 0 1200 880" overflow="visible" aria-hidden="true"><path class="route-channel" d="${path}"/><path class="route-trace" d="${path}"/><path class="route-signal-halo" pathLength="1000" d="${path}"/><path class="route-signal" pathLength="1000" d="${path}"/></svg>`;
}

const captureRoute = 'M-300 680 H235 Q285 680 285 630 V490 Q285 440 335 440 H875 Q925 440 925 390 V250 Q925 200 975 200 H1500';
const motionRoute = 'M-300 770 H85 Q130 770 130 725 V705 H1080 Q1140 705 1140 645 V240 Q1140 185 1200 185 H1500';
const digitalRoute = 'M-300 700 H220 Q270 700 270 650 V565 Q270 520 315 520 H855 Q900 520 900 475 V200 Q900 155 950 155 H1500';

function captureWorld() {
  const parts = [
    solid(208, 320, 120, 234, 14, 'foundation'),
    solid(840, 320, 120, 234, 14, 'foundation'),
    solid(100, 260, 110, 110, 25, 'slate'), solid(100, 260, 110, 110, 12, 'silver', 25),
    solid(1040, 480, 140, 130, 42, 'slate'), solid(1010, 680, 190, 84, 12, 'foundation'),
    solid(140, 80, 240, 110, 32, 'slate'), solid(920, 75, 110, 85, 60, 'silver'),
    solid(90, 755, 240, 95, 35, 'slate'), solid(730, 720, 180, 100, 25, 'slate')
  ];
  [240, 875].forEach((x, i) => {
    const height = [100, 120][i];
    parts.push(solid(x, 345, 45, 48, height, 'silver', 14), solid(x, 487, 45, 48, height, 'silver', 14),
      solid(x, 345, 45, 190, 28, 'silver', height + 14),
      solid(x + 8, 392, 29, 96, 3, 'accent', height + 42));
  });
  parts.push(solid(360, 240, 480, 310, 12, 'foundation'), solid(445, 280, 310, 215, 34, 'slate', 12),
    solid(390, 260, 420, 270, 16, 'display-device', 46, 'display-rise', viewfinder()),
    worldLabel(215, 568, 2, '01 / COMPOSE'), worldLabel(558, 568, 2, '02 / FOCUS'), worldLabel(843, 568, 2, '03 / CAPTURE'));
  return route(captureRoute) + parts.join('');
}

function waveMarkup(seed) {
  const bars = Array.from({ length: 80 }, (_, i) => {
    const envelope = 0.27 + 0.73 * Math.abs(Math.sin((i + seed) * .19));
    const amplitude = 2 + 13 * envelope * Math.abs(Math.sin(i * 1.73 + seed) * Math.cos(i * .61 + seed));
    return `M${i * 4 + 2} ${16 - amplitude}v${amplitude * 2}`;
  }).join('');
  return `<svg class="clip-wave" viewBox="0 0 320 32" preserveAspectRatio="none"><path d="${bars}"/></svg>`;
}

function videoClip(label, variant, name) {
  return `<div class="clip-title"><span>${label}</span><small>${name}</small></div><div class="clip-frames">${Array.from({ length: 4 }, (_, i) => renderedScene((variant + i) % 4)).join('')}</div>`;
}

function audioClip(label, seed) {
  return `<div class="clip-title"><span>${label}</span></div>${waveMarkup(seed)}`;
}

function timelineSurface() {
  return `<div class="timeline-surface"><div class="timeline-board-header"><span>EDIT / SEQUENCE 01</span><span class="timeline-timecode">00:00:00</span></div><div class="timeline-ruler">${Array.from({ length: 7 }, (_, i) => `<span>00:${String(i * 2).padStart(2, '0')}</span>`).join('')}</div><div class="timeline-lane-grid"></div>${[['V2','Graphics'],['V1','Footage'],['A1','Dialogue'],['A2','Music']].map(([track, name], i) => `<div class="timeline-track-label" style="--lane:${i}"><strong>${track}</strong><span>${name}</span><i></i></div>`).join('')}<div class="timeline-board-footer"><span>24 FPS / 1920 × 1080</span><span>VIDEO + AUDIO</span></div></div>`;
}

function motionWorld() {
  const parts = [solid(100, 224, 1000, 480, 22, 'timeline-base', 0, '', timelineSurface()),
    solid(420, 68, 360, 144, 10, 'foundation'),
    solid(475, 94, 250, 100, 25, 'slate', 10),
    solid(383, 55, 434, 166, 16, 'display-device', 35, 'display-rise', `<div class="program-monitor"><div class="program-monitor-head">PROGRAM MONITOR <span class="program-clip">ESTABLISHING</span></div><div class="program-preview">${Array.from({length:4}, (_, i) => `<div class="program-frame${i === 0 ? ' is-current' : ''}">${renderedScene(i)}</div>`).join('')}</div><div class="program-monitor-foot"><span>●</span> SEQUENCE 01 <span>24 FPS</span></div></div>`)];
  const timelineX = 244;
  const clip = (start, width, y, material, content) => solid(timelineX + start, y, width, 54, 8, material, 22, '', content);
  parts.push(clip(5, 186, 328, 'clip-graphics', '<div class="clip-title">Opening title</div><div class="clip-graphic-text">PHOTO. FILM. WEB.</div>'),
    clip(630, 180, 328, 'clip-graphics', '<div class="clip-title">End card</div><div class="clip-graphic-text">FINAL FRAME</div>'),
    clip(5, 192, 406, 'clip-video', videoClip('Establishing', 0, '01')),
    clip(203, 218, 406, 'clip-video', videoClip('Detail', 1, '02')),
    clip(427, 201, 406, 'clip-video', videoClip('Motion', 2, '03')),
    clip(634, 176, 406, 'clip-video', videoClip('Close', 3, '04')),
    clip(5, 388, 484, 'clip-audio', audioClip('Dialogue / take 01', 2)),
    clip(404, 406, 484, 'clip-audio', audioClip('Dialogue / take 02', 4)),
    clip(5, 805, 562, 'clip-music', audioClip('Music bed', 7)),
    `<div class="timeline-playhead"><div class="timeline-playhead-motion"><span>PLAYHEAD</span><i></i></div></div>`);
  parts.push(solid(38, 46, 84, 90, 32, 'slate'), solid(1095, 745, 130, 92, 25, 'slate'));
  return route(motionRoute) + parts.join('');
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
    solid(275, 175, 530, 320, 26, 'display-device', 16, 'desktop-reveal', webScreen()),
    solid(836, 234, 180, 315, 11, 'foundation'),
    solid(853, 252, 146, 278, 25, 'display-device', 11, 'phone-reveal', webScreen(true)),
    solid(510, 586, 152, 64, 16, 'slate', 0, '', '<div class="digital-module">DESIGN SYSTEM</div>'),
    solid(682, 586, 132, 64, 16, 'slate', 0, '', '<div class="digital-module">CONTENT</div>'),
    worldLabel(287, 544, 2, 'DESKTOP'), worldLabel(851, 565, 2, 'MOBILE'),
    '<svg class="device-link" viewBox="0 0 1200 880" aria-hidden="true"><path d="M806 335 H821 Q832 335 832 346 V389 Q832 400 843 400 H853"/><path class="device-link-pulse" pathLength="100" d="M806 335 H821 Q832 335 832 346 V389 Q832 400 843 400 H853"/></svg>');
  return route(digitalRoute) + parts.join('');
}

export function coverReel() {
  const worlds = [captureWorld(), motionWorld(), digitalWorld()];
  return `<div class="cover-reel" aria-label="Creative work in motion">
    <div class="cover-stage" aria-hidden="true">
      ${reelChapters.map((chapter, i) => `<div class="cover-shot shot-${chapter.tone}${i === 0 ? ' is-active' : ''}" style="--shot-duration:${chapter.duration}ms"><div class="reel-world"><div class="reel-ground"></div><div class="reel-world-drift">${worlds[i]}</div></div></div>`).join('')}
    </div>
    <div class="cover-foreground">
      <div class="cover-copy">
        <p class="cover-location">Santa Barbara / Orange County</p>
        <h1>Photo. Film. Web.</h1>
        <p class="cover-intro">Creative work for people, projects, and places.</p>
        <div class="cover-actions"><a class="cover-work-link" href="/pages/work/">View the work <span aria-hidden="true">↗</span></a><a class="cover-contact-link" href="/pages/contact/">Let's talk</a></div>
      </div>
      <div class="cover-reel-controls" role="group" aria-label="Cover animation controls">
        <div class="cover-chapter-caption"><strong>${reelChapters[0].title}</strong><p>${reelChapters[0].detail}</p></div>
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
  const caption = reel.querySelector('.cover-chapter-caption');
  const timecode = reel.querySelector('.timeline-timecode');
  const programFrames = [...reel.querySelectorAll('.program-frame')];
  const videoClips = [...reel.querySelectorAll('.clip-video')];
  const programClip = reel.querySelector('.program-clip');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const nextCard = document.getElementById('image-studies');
  let active = 0, elapsed = 0, lastTime = null, frame = null;
  let visible = false, paused = reduced.matches;
  let currentFilmClip = -1;
  let canAdvance = !location.hash && window.scrollY < 32 && !reduced.matches;
  const initialScroll = window.scrollY;

  function sizeWorld() {
    const { clientWidth: w, clientHeight: h } = stage;
    const desktop = w >= 700;
    const scale = desktop ? Math.max(w / 1080, h / 760) : Math.max(w / 570, Math.min(h / 750, 1.12));
    stage.style.setProperty('--world-scale', String(scale));
    stage.style.setProperty('--timeline-scale', String(desktop ? Math.min(scale, w / 1040, h / 900) : Math.max(w / 1060, Math.min(h / 1250, .56))));
    stage.style.setProperty('--device-scale', String(desktop ? scale : Math.max(w / 840, Math.min(h / 1100, .65))));
  }
  sizeWorld();
  if ('ResizeObserver' in window) new ResizeObserver(sizeWorld).observe(stage);
  else window.addEventListener('resize', sizeWorld);

  function renderProgress() {
    bars.forEach((bar, index) => {
      const fraction = index < active ? 1 : index === active ? Math.min(1, elapsed / reelChapters[active].duration) : 0;
      bar.style.transform = `scaleX(${fraction})`;
    });
    if (active === 1 && timecode) {
      const frames = Math.min(288, Math.floor(elapsed / reelChapters[active].duration * 288));
      const value = `00:${String(Math.floor(frames / 24)).padStart(2, '0')}:${String(frames % 24).padStart(2, '0')}`;
      if (timecode.textContent !== value) timecode.textContent = value;
      const position = elapsed / reelChapters[active].duration * 812;
      const clipIndex = position >= 634 ? 3 : position >= 427 ? 2 : position >= 203 ? 1 : 0;
      if (clipIndex !== currentFilmClip) {
        currentFilmClip = clipIndex;
        programFrames.forEach((item, i) => item.classList.toggle('is-current', i === clipIndex));
        videoClips.forEach((item, i) => item.classList.toggle('is-cut-current', i === clipIndex));
        programClip.textContent = ['ESTABLISHING', 'DETAIL', 'MOTION', 'CLOSE'][clipIndex];
      }
    }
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
    caption.querySelector('strong').textContent = reelChapters[active].title;
    caption.querySelector('p').textContent = reelChapters[active].detail;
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
    if (visible && !wasVisible && elapsed >= reelChapters[active].duration) select(0);
    sync();
  }, { threshold: [0, 0.55] }).observe(stage);
  sync();
}
