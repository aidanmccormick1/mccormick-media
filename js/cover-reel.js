const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const ease = value => {
  const t = clamp(value, 0, 1);
  return t * t * t * (10 + t * (6 * t - 15));
};
const mix = (a, b, t) => a + (b - a) * t;

const INTRO_MS = 2100;
const TRAVEL_MS = 9200;
const PULLBACK_MS = 1700;
const TOUR_DURATION = INTRO_MS + TRAVEL_MS + PULLBACK_MS;
const TOUR_WIDTH = 4800;
const TOUR_HEIGHT = 880;
const stops = [
  { x: 605, y: 295, tilt: 55, yaw: -23, zoom: 1.08 },
  { x: 1800, y: 405, tilt: 31, yaw: -8, zoom: .96 },
  { x: 2990, y: 330, tilt: 38, yaw: -16, zoom: 1 },
  { x: 4200, y: 275, tilt: 53, yaw: -20, zoom: 1.04 }
];

const glyphs = {
  A: ['0 10 2 0 6 0 8 10 5.2 10 4.9 8 3.1 8 2.8 10','3.4 6 4.6 6 4 2.4'],
  I: ['0 0 2.8 0 2.8 10 0 10'],
  D: ['0 0 5.4 0 7.4 2 7.4 8 5.4 10 0 10','2.7 2.3 4 2.3 4.7 3 4.7 7 4 7.7 2.7 7.7'],
  N: ['0 0 2.7 0 5 5.1 5 0 7.6 0 7.6 10 5 10 2.6 5 2.6 10 0 10'],
  M: ['0 0 3.2 0 4.7 4.6 6.2 0 9.4 0 9.4 10 6.8 10 6.8 4.8 5.4 9 4 9 2.6 4.8 2.6 10 0 10'],
  C: ['0 1.7 1.7 0 5.8 0 7.5 1.7 7.5 4 4.8 4 4.8 2.8 4.3 2.3 3.2 2.3 2.7 2.8 2.7 7.2 3.2 7.7 4.3 7.7 4.8 7.2 4.8 6 7.5 6 7.5 8.3 5.8 10 1.7 10 0 8.3'],
  O: ['0 1.7 1.7 0 6.1 0 7.8 1.7 7.8 8.3 6.1 10 1.7 10 0 8.3','2.6 2.9 3.2 2.3 4.6 2.3 5.2 2.9 5.2 7.1 4.6 7.7 3.2 7.7 2.6 7.1'],
  R: ['0 0 6 0 7.5 1.5 7.5 5.2 6 6.5 7.9 10 4.9 10 3.3 6.8 2.7 6.8 2.7 10 0 10','2.7 2.2 4.3 2.2 4.8 2.7 4.8 4.1 4.3 4.6 2.7 4.6'],
  K: ['0 0 2.7 0 2.7 3.9 5 0 8 0 5.1 4.7 8.2 10 5.1 10 3.3 6.7 2.7 7.6 2.7 10 0 10']
};

function titleOutlines() {
  const letters = [];
  let portal, width;
  for (const [word, y] of [['AIDAN', 0], ['MCCORMICK', 11]]) {
    let x = 0;
    for (const character of word) {
      const rings = glyphs[character].map(outline => {
        const values = outline.split(' ').map(Number);
        return Array.from({length: values.length / 2}, (_, i) => [x + values[2*i], y + values[2*i+1]]);
      });
      if (character === 'O') portal = [x + 3.9, y + 5];
      letters.push(rings);
      width = Math.max(...rings[0].map(point => point[0]));
      x = width + .75;
    }
  }
  return { letters, width, portal };
}
const title = titleOutlines();

function drawTitle(ctx, w, h, flight, progress) {
  ctx.clearRect(0, 0, w, h);
  const size = Math.min(w * .84 / title.width, h * .6 / 21);
  const [px, py] = title.portal;
  const align = 1 - (1 - flight) ** 5;
  const stretch = Math.min(1.8, Math.max(1, h / w * 1.3));
  const cx = title.width / 2 + (px - title.width / 2) * align;
  const cy = 10.5 + (py - 10.5) * align;
  const zoom = size * (.97 + .03 * ease(progress)) * Math.pow(72, flight);
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.scale(zoom, zoom * stretch);
  ctx.translate(-cx, -cy);
  ctx.fillStyle = '#101011';
  ctx.beginPath();
  for (const rings of title.letters) {
    for (const points of rings) {
      ctx.moveTo(...points[0]);
      for (let i = 1; i < points.length; i++) ctx.lineTo(...points[i]);
      ctx.closePath();
    }
  }
  ctx.fill('evenodd');
  ctx.fillStyle = '#ffd100';
  const advance = ease(progress * 2);
  ctx.fillRect(0, 22.1, title.width * advance, .38);

  ctx.restore();
}

function overviewPose(w, h) {
  const portrait = w < h;
  const yaw = portrait ? -74 : -28;
  const tilt = portrait ? 42 : 54;
  const angle = -yaw * Math.PI / 180;
  const span = 4800 * Math.cos(angle) + 800 * Math.sin(angle);
  const depth = 4800 * Math.sin(angle) + 800 * Math.cos(angle);
  const rise = depth * Math.cos(tilt * Math.PI / 180) + 240;
  const scale = Math.min((portrait ? .78 : .89) * w / span, (portrait ? .73 : .83) * h / rise);
  return { x: portrait ? 2100 : 2210, y: portrait ? 320 : 405, yaw, tilt, scale, portrait };
}

function cameraPose(t, flight, pullback, baseScale, overview) {
  if (pullback === 1) return overview;
  const position = t * stops.length;
  const index = Math.min(Math.floor(position), stops.length - 1);
  const phase = position - index;
  const start = stops[index], end = stops[index + 1] || start;
  const travel = start === end ? 0 : ease((phase - .51) / .49);
  const drift = Math.sin(position * Math.PI * 2) * ease(position * 2) * ease((stops.length - position) * 2);
  const blend = (key, offset = 0) => mix(mix(start[key], end[key], travel) + offset, overview[key], pullback);
  const zoom = mix(start.zoom, end.zoom, travel);
  const closeScale = baseScale * zoom * (1 - .105 * Math.sin(Math.PI * travel) + .36 * (1 - flight));
  return {
    x: blend('x', 32 * drift),
    y: blend('y', -11 * drift),
    tilt: blend('tilt', 3 * drift + 7 * (1 - flight) - (overview.portrait ? 5 : 0)),
    yaw: blend('yaw', 5 * drift - 6 * Math.sin(Math.PI * travel) - (overview.portrait ? 15 : 0)),
    scale: closeScale * Math.pow(overview.scale / closeScale, pullback)
  };
}

function solid(x, y, w, d, h, material = 'slate', base = 0, motion = '', content = '', front = '') {
  return `<div class="reel-solid ${material} ${motion}" style="--x:${x}px;--y:${y}px;--w:${w}px;--d:${d}px;--h:${h}px;--base:${base}px"><div class="solid-top">${content}</div><span class="solid-front">${front}</span><span class="solid-back"></span><span class="solid-left"></span><span class="solid-right"></span></div>`;
}

function renderedScene(variant = 0) {
  return `<div class="rendered-scene scene-variant-${variant}"></div>`;
}

function viewfinder() {
  return `<div class="capture-display"><div class="capture-display-bar"><span>VIEWFINDER</span><span>AF-C</span></div><div class="capture-preview">${renderedScene()}<div class="composition-guides"></div><div class="capture-focus"><i></i><i></i><i></i><i></i></div></div><div class="capture-display-bar exposure-label"><span>1/250</span><span>F 2.8</span><span>ISO 100</span></div></div>`;
}

const tourPath = 'M-180 680 H120 Q200 680 200 600 V580 Q200 520 260 520 H1050 Q1120 520 1120 590 V660 Q1120 750 1205 750 H2170 Q2240 750 2240 675 V600 Q2240 530 2310 530 H3350 Q3420 530 3420 600 V620 Q3420 680 3490 680 H3560 Q3630 680 3630 610 V585 Q3630 520 3695 520 H4530 Q4600 520 4600 590 V640 Q4600 700 4660 700 H4860';

function route() {
  const junctions = [[510,520],[1120,620],[1800,750],[2240,630],[2770,530],[3520,680],[4201,520]];
  const contacts = junctions.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17"/>`).join('');
  return `<svg class="tour-route" viewBox="0 0 ${TOUR_WIDTH} ${TOUR_HEIGHT}" overflow="visible" aria-hidden="true"><path class="route-channel tour-route-geometry" d="${tourPath}"/><path class="route-trace" pathLength="1000" d="${tourPath}"/><g class="route-contacts">${contacts}</g><path class="route-signal-halo" pathLength="1000" d="${tourPath}"/><path class="route-signal" pathLength="1000" d="${tourPath}"/></svg><div class="tour-marker"><i></i></div>`;
}

function captureWorld() {
  const parts = [
    solid(94, 104, 160, 374, 6, 'negatives', 0, '', '<div class="contact-prints"><i></i><i></i><i></i></div>'),
    solid(768, 408, 104, 72, 6, 'memory-card', 0, '', '<div class="card-contacts"></div>'),
    solid(889, 408, 104, 72, 6, 'memory-card', 0, '', '<div class="card-contacts"></div>'),
    solid(292, 125, 438, 362, 16, 'foundation'), solid(403, 203, 208, 170, 21, 'silver', 16),
    solid(462, 236, 92, 84, 46, 'camera-body', 37),
    solid(370, 170, 278, 170, 145, 'camera-body', 83, '', '<div class="camera-top-label">CAMERA</div>'),
    solid(370, 220, 53, 117, 139, 'camera-grip', 83),
    solid(454, 199, 119, 86, 33, 'camera-body', 228),
    solid(478, 210, 71, 24, 8, 'silver', 261),
    solid(584, 194, 42, 44, 8, 'silver', 228, '', '<div class="camera-dial"></div>'),
    solid(390, 185, 42, 42, 8, 'silver', 228, '', '<div class="camera-dial"></div>'),
    solid(548, 304, 72, 13, 3, 'accent', 228),
    solid(752, 185, 306, 235, 15, 'foundation'), solid(813, 215, 177, 130, 34, 'slate', 15),
    solid(749, 184, 310, 213, 15, 'display-device', 49, '', viewfinder()),
  ];
  const lensRings = Array.from({length: 24}, (_, i) => {
    const diameter = i < 4 ? 150 : i < 14 ? 136 : 156;
    return `<span class="lens-disc${i === 23 ? ' lens-glass' : ''}${i % 4 === 0 ? ' lens-ring' : ''}" style="--diameter:${diameter}px;--depth:${i * 5.5}px"></span>`;
  }).join('');
  parts.push(`<div class="camera-lens">${lensRings}</div>`);
  return parts.join('');
}

function waveMarkup(seed) {
  const bars = Array.from({length: 96}, (_, i) => {
    const amplitude = 2 + 13 * (.25 + .75 * Math.abs(Math.sin((i + seed) * .19))) * Math.abs(Math.sin(i * 1.73 + seed) * Math.cos(i * .61 + seed));
    return `M${i * 3.33 + 1} ${16 - amplitude}v${amplitude * 2}`;
  }).join('');
  return `<svg class="clip-wave" viewBox="0 0 320 32" preserveAspectRatio="none"><path d="${bars}"/></svg>`;
}

function videoClip(label, variant, name) {
  return `<div class="clip-title"><span>${label}</span><small>${name}</small></div><div class="clip-frames">${Array.from({length:4}, (_, i) => renderedScene((variant + i) % 4)).join('')}</div>`;
}

function audioClip(label, seed) {
  return `<div class="clip-title"><span>${label}</span></div>${waveMarkup(seed)}`;
}

function timelineSurface() {
  return `<div class="timeline-surface"><div class="timeline-board-header"><span>EDIT / SEQUENCE 01</span><span class="timeline-timecode">00:00:00</span></div><div class="timeline-ruler">${Array.from({length:7}, (_, i) => `<span>00:${String(i * 2).padStart(2, '0')}</span>`).join('')}</div><div class="timeline-lane-grid"></div>${[['V2','Graphics'],['V1','Footage'],['A1','Dialogue'],['A2','Music']].map(([track, name], i) => `<div class="timeline-track-label" style="--lane:${i}"><strong>${track}</strong><span>${name}</span><i></i></div>`).join('')}<div class="timeline-board-footer"><span>24 FPS / 1920 × 1080</span><span>VIDEO + AUDIO</span></div></div>`;
}

function mixingDeck() {
  const dials = [0, 1, 2].map(i =>
    solid(135 + 65 * i, 84, 50, 50, 12, 'knob', 17, '', '<i></i>'));
  const faders = [0, 1, 2, 3].map(i =>
    solid(873 + 47 * i, 81, 33, 105, 4, 'fader', 17, '', '<i></i>'));
  return [
    solid(110, 58, 225, 150, 17, 'deck', 0, '', '<div class="levels"></div>'),
    ...dials,
    solid(852, 58, 216, 150, 17, 'deck'),
    ...faders
  ];
}

function editingWorld() {
  const parts = [...mixingDeck(), solid(90, 222, 1020, 484, 24, 'timeline-base', 0, '', timelineSurface()),
    solid(408, 68, 384, 142, 10, 'foundation'), solid(475, 94, 250, 100, 25, 'slate', 10),
    solid(365, 45, 470, 176, 16, 'display-device', 35, '', `<div class="program-monitor"><div class="program-monitor-head">PROGRAM <span class="program-clip">ESTABLISHING</span></div><div class="program-preview">${Array.from({length:4}, (_, i) => `<div class="program-frame${i === 0 ? ' is-current' : ''}">${renderedScene(i)}</div>`).join('')}<div class="program-title-overlay">FULL-STACK CREATIVE.</div></div><div class="program-monitor-foot"><span>●</span> SEQUENCE 01 <span>24 FPS</span></div></div>`)];
  const clip = (start, width, y, material, content) => solid(234 + start, y, width, 54, 8, material, 24, '', content);
  parts.push(clip(5, 186, 326, 'clip-graphics','<div class="clip-title">Opening title</div><div class="clip-graphic-text">FULL-STACK CREATIVE</div>'),
    clip(630, 180, 326, 'clip-graphics','<div class="clip-title">End card</div><div class="clip-graphic-text">AI-DRIVEN SYSTEMS</div>'),
    clip(5, 192, 404, 'clip-video', videoClip('Establishing', 0, '01')),
    clip(203, 218, 404, 'clip-video', videoClip('Detail', 1, '02')),
    clip(427, 201, 404, 'clip-video', videoClip('Motion', 2, '03')),
    clip(634, 176, 404, 'clip-video', videoClip('Close', 3, '04')),
    clip(5, 388, 482, 'clip-audio', audioClip('Dialogue / take 01', 2)),
    clip(404, 406, 482, 'clip-audio', audioClip('Dialogue / take 02', 4)),
    clip(5, 805, 560, 'clip-music', audioClip('Music bed', 7)),
    '<div class="timeline-playhead"><div class="timeline-playhead-motion"><span>PLAYHEAD</span><i></i></div></div>',
    '<div class="timeline-route-bridge"><svg class="timeline-bridge-ground" viewBox="0 0 1200 880"><path/></svg><div class="timeline-bridge-riser"></div><svg class="timeline-bridge-surface" viewBox="0 0 1200 880"><path/></svg></div>');
  return parts.join('');
}

function webScreen(mobile = false) {
  return `<div class="web-screen ${mobile ? 'web-screen-mobile' : 'web-screen-desktop'}"><div class="web-browser-bar"><span class="web-browser-dots"><i></i><i></i><i></i></span><span>${mobile ? 'MOBILE' : 'aidanmccormick.com'}</span></div><div class="web-design-page"><div class="web-design-nav"><strong>STUDIO</strong><span>WORK / ABOUT</span></div><div class="web-design-main"><div><strong>Full-stack<br>creative.</strong><span class="web-design-button">Selected work</span></div>${renderedScene(3)}</div><div class="web-design-footer"><span>FILM / PHOTO / WEB</span></div></div></div>`;
}

function codeScreen() {
  const lines = [
    '<b>const</b> cam = <i>\'a7S III / S-Log3\'</i>;',
    '<b>const</b> cut = { fps: <em>24</em>, grade: <i>\'Rec.709\'</i> };',
    '<b>const</b> route = <i>\'#FFD100\'</i>; <span class="code-comment">// follow the yellow</span>',
    '<b>const</b> stack = [<i>\'film\', \'photo\', \'web\'</i>];',
    '<b>const</b> bots = [<i>\'research\', \'build\', \'automate\'</i>];',
    '<b>const</b> frameBudget = <em>1000 / 60</em>; <span class="code-comment">// no jank</span>',
    '<b>export const</b> studio = { cam, cut, route,',
    '  stack, bots, frameBudget };'
  ];
  return `<div class="tour-editor"><div class="code-editor-top"><span>studio.js</span><span>JAVASCRIPT</span></div><div class="code-editor-body"><div class="code-file-tree"><strong>PROJECT</strong><span>src</span><span class="code-file-current">studio.js</span><span>motion.css</span><span>agents.js</span><span>assets</span></div><div class="code-lines">${lines.map((line, i) => `<div class="code-line${i === 0 ? ' is-current' : ''}"><small>${i+1}</small><code>${line}</code></div>`).join('')}</div></div><div class="code-editor-foot"><span>UTF-8</span><span>capture → edit → ship</span></div></div>`;
}

function digitalWorld() {
  const parts = [
    solid(90, 125, 620, 335, 17, 'foundation'), solid(190, 169, 410, 245, 24, 'slate', 17),
    solid(75, 119, 652, 322, 18, 'display-device', 41, '', codeScreen()),
    solid(760, 155, 340, 251, 11, 'foundation'), solid(747, 142, 362, 240, 24, 'display-device', 11, '', webScreen()),
    solid(569, 451, 83, 57, 8, 'silver', 0, '', '<div class="trackpad"></div>'),
    solid(927, 391, 136, 118, 12, 'foundation'),
    solid(939, 376, 114, 140, 20, 'display-device', 12, '', webScreen(true)),
    '<svg class="device-link" viewBox="0 0 1200 880" aria-hidden="true"><path d="M727 280 H747 M921 382 V440 H939"/><path class="device-link-pulse" pathLength="100" d="M727 280 H747 M921 382 V440 H939"/></svg>'
  ];
  parts.push(solid(207, 449, 310, 65, 8, 'camera-body', 0, '', `<div class="tour-keyboard">${Array.from({length:44}, () => '<i></i>').join('')}</div>`));
  return parts.join('');
}

function robot(x, y, index, name) {
  const parts = [
    solid(0, 0, 160, 128, 12, 'foundation'),
    solid(29, 30, 36, 49, 34, 'robot-dark', 12), solid(94, 30, 36, 49, 34, 'robot-dark', 12),
    solid(36, 33, 88, 65, 76, 'robot-shell', 46, '', '', '<span class="bot-chest"><i></i><i></i></span>'),
    solid(10, 36, 22, 50, 61, 'robot-shell', 56, 'bot-arm'),
    solid(128, 36, 22, 50, 61, 'robot-shell', 56, 'bot-arm'),
    solid(59, 44, 42, 40, 17, 'robot-dark', 122),
    solid(32, 24, 96, 82, 67, 'robot-shell', 139, 'bot-head', '', '<span class="bot-face"><i></i><i></i></span>'),
    solid(45, 35, 70, 55, 5, 'robot-dark', 206),
    solid(74, 48, 12, 12, 14, 'accent', 211),
    `<div class="bot-name">${name}</div>`
  ];
  return `<div class="tour-robot" data-bot="${index}" style="--bot-x:${x}px;--bot-y:${y}px">${parts.join('')}</div>`;
}

function aiWorld() {
  const parts = [
    solid(175, 92, 820, 405, 14, 'foundation'),
    solid(207, 133, 192, 96, 12, 'display-device', 14, '', '<div class="agent-wave"></div>'),
    solid(801, 133, 192, 96, 12, 'display-device', 14, '', '<div class="agent-wave"></div>'),
    solid(469, 105, 262, 166, 24, 'slate', 14), solid(489, 120, 222, 135, 26, 'silver', 38),
    solid(514, 134, 172, 105, 12, 'display-device', 64, '', '<div class="tour-chip"><span>AI</span><i></i></div>'),
    robot(231, 327, 0, 'RESEARCH'), robot(521, 327, 1, 'BUILD'), robot(811, 327, 2, 'AUTOMATE'),
  ];
  for (let i = 0; i < 7; i++) {
    parts.push(solid(487 + i * 32, 98, 12, 21, 5, 'accent', 38), solid(487 + i * 32, 256, 12, 21, 5, 'accent', 38));
  }
  const traces = ['M399 180 H469', 'M731 180 H801', 'M600 270 V295 H311 V327', 'M600 270 V327', 'M600 295 H891 V327', 'M311 455 V520', 'M601 455 V520', 'M891 455 V520'];
  parts.push(`<svg class="tour-ai-traces" viewBox="0 0 1200 880">${traces.map(d => `<path d="${d}"/><path class="tour-ai-pulse" pathLength="100" d="${d}"/>`).join('')}</svg>`);
  return parts.join('');
}

export function coverReel() {
  return `<div class="cover-reel" aria-label="Creative work in motion">
    <h1 class="cover-title">Aidan McCormick</h1>
    <canvas class="name-flight" aria-hidden="true"></canvas>
    <div class="cover-stage" aria-hidden="true">
      <div class="cover-shot tour-shot is-active"><div class="tour-world tour-ground-world"><div class="reel-ground"></div></div><div class="tour-world tour-object-world">${route()}<div class="tour-zone">${captureWorld()}</div><div class="tour-zone tour-zone-edit">${editingWorld()}</div><div class="tour-zone tour-zone-code">${digitalWorld()}</div><div class="tour-zone tour-zone-ai">${aiWorld()}</div></div></div>
    </div>
    <button type="button" class="cover-play-toggle" aria-label="Pause animation"><span class="cover-play-icon" aria-hidden="true"></span></button>
  </div>`;
}

export function initCoverReel() {
  const reel = document.querySelector('.cover-reel');
  if (!reel) return;
  const stage = reel.querySelector('.cover-stage');
  const canvas = reel.querySelector('.name-flight');
  const context = canvas.getContext('2d');
  if (!context) {
    reel.classList.add('static-title');
    return;
  }
  const toggle = reel.querySelector('.cover-play-toggle');
  const worlds = [...reel.querySelectorAll('.tour-world')];
  const trace = reel.querySelector('.route-trace');
  const contacts = [...reel.querySelectorAll('.route-contacts circle')];
  const contactX = contacts.map(node => node.cx.baseVal.value);
  const lens = reel.querySelector('.lens-glass');
  const focus = reel.querySelector('.capture-focus');
  const keys = [...reel.querySelectorAll('.tour-keyboard i')];
  const knobs = [...reel.querySelectorAll('.knob i')];
  const faders = [...reel.querySelectorAll('.fader i')];
  const readout = reel.querySelector('.levels');
  const path = reel.querySelector('.tour-route-geometry');
  const marker = reel.querySelector('.tour-marker');
  const signals = [...reel.querySelectorAll('.route-signal, .route-signal-halo')];
  const playhead = reel.querySelector('.timeline-playhead-motion');
  const timecode = reel.querySelector('.timeline-timecode');
  const programClip = reel.querySelector('.program-clip');
  const programTitle = reel.querySelector('.program-title-overlay');
  const bridge = reel.querySelector('.timeline-route-bridge');
  const bridgeGround = bridge.querySelector('.timeline-bridge-ground path');
  const bridgeSurface = bridge.querySelector('.timeline-bridge-surface path');
  const bridgeRiser = bridge.querySelector('.timeline-bridge-riser');
  const programFrames = [...reel.querySelectorAll('.program-frame')];
  const clips = [...reel.querySelectorAll('.clip-video')];
  const codeLines = [...reel.querySelectorAll('.code-line')];
  const bots = [...reel.querySelectorAll('.tour-robot')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const length = path.getTotalLength();
  let elapsed = reduced.matches ? TOUR_DURATION : 0, lastTime = null, frame = null;
  let visible = false, paused = reduced.matches;
  let baseScale = 1, width = 0, height = 0;
  let overview;
  let previousContact = -1, lastMix = -1;
  let previousCut = -1, previousLine = -1, previousBot = -2;

  const pointAt = distance => path.getPointAtLength(clamp(distance, 0, length));

  function moveCamera({ x, y, tilt, yaw, scale }) {
    const transform = `perspective(${Math.round(1850 * baseScale)}px) scale3d(${scale},${scale},${scale}) rotateX(${tilt.toFixed(3)}deg) rotateZ(${yaw.toFixed(3)}deg) translate3d(${-x.toFixed(2)}px,${-y.toFixed(2)}px,0)`;
    worlds.forEach(world => { world.style.transform = transform; });
  }

  reel.addEventListener('pointermove', event => {
    if (elapsed !== TOUR_DURATION || reduced.matches || event.pointerType !== 'mouse' || !visible) return;
    const bounds = reel.getBoundingClientRect();
    const dx = (event.clientX - bounds.left) / bounds.width - .5;
    const dy = (event.clientY - bounds.top) / bounds.height - .5;
    moveCamera({ ...overview, yaw: overview.yaw + dx * 4, tilt: overview.tilt - dy * 5 });
  });
  reel.addEventListener('pointerleave', () => {
    if (elapsed === TOUR_DURATION && overview && !reduced.matches) moveCamera(overview);
  });

  function renderTour() {
    if (!overview) return;
    const t = clamp((elapsed - INTRO_MS) / TRAVEL_MS, 0, 1);
    const out = clamp((elapsed - INTRO_MS - TRAVEL_MS) / PULLBACK_MS, 0, 1);
    const pullback = out * out * (3 - 2 * out);
    const flight = ease((elapsed - 1150) / (INTRO_MS - 1150));
    canvas.hidden = elapsed >= INTRO_MS;
    reel.classList.toggle('is-settled', elapsed === TOUR_DURATION);
    reel.classList.toggle('is-travelling', elapsed >= INTRO_MS - 230 && pullback < .68);
    if (!canvas.hidden) drawTitle(context, width, height, flight, elapsed / INTRO_MS);
    const visibility = ease((flight - .5) / .32);
    stage.style.opacity = visibility;
    if (!visibility) {
      reel.style.setProperty('--overview', 0);
      return;
    }
    moveCamera(cameraPose(t, flight, pullback, baseScale, overview));
    const distance = mix(310, length - 450, t) + 450 * pullback;
    const point = pointAt(distance);
    const routePosition = 1000 * distance / length;
    trace.style.strokeDashoffset = 1000 - routePosition;
    const contact = contactX.findIndex(x => x > point.x);
    if (contact !== previousContact) {
      previousContact = contact;
      contacts.forEach((node, i) => node.classList.toggle('is-lit', contact < 0 || i < contact));
    }
    const lock = ease(t * 8);
    const shutter = Math.sin(Math.PI * ease((t - .094) * 18));
    focus.style.transform = `translateX(${(lock - 1) * 55}%) scale(${1.2 - lock * .2})`;
    lens.style.setProperty('--iris', 1 - .64 * shutter);
    lens.style.setProperty('--focus-angle', `${lock * 60 + shutter * 24}deg`);

    reel.style.setProperty('--overview', ease((pullback - .65) / .35));
    marker.style.transform = `translate3d(${point.x.toFixed(2)}px,${point.y.toFixed(2)}px,4px) translate(-50%,-50%)`;
    signals.forEach(signal => { signal.style.strokeDashoffset = String(80 - routePosition); });

    const editProgress = clamp((point.x - 1250) / 920, 0, 1);
    playhead.style.transform = `translateX(${editProgress * 100}%)`;
    if (editProgress !== lastMix) {
      lastMix = editProgress;
      knobs.forEach((dial, i) => {
        dial.style.transform = `rotate(${-80 + editProgress * (120 + 52*i)}deg)`;
      });
      faders.forEach((handle, i) => {
        const level = Math.sin(editProgress * (6 + i) + i * 2);
        handle.style.transform = `translateY(${42 + level * 34}px)`;
      });
      readout.style.transform = `scaleX(${.63 + .3 * Math.sin(editProgress * 16)})`;
    }
    const onTimeline = point.x >= 1205 && point.x <= 2170 && Math.abs(point.y - 750) < 20;
    bridge.classList.toggle('is-visible', onTimeline);
    if (onTimeline) {
      const localX = point.x - 1200, playX = 234 + editProgress * 812;
      bridgeGround.setAttribute('d', `M${localX.toFixed(1)} ${point.y.toFixed(1)} Q${playX.toFixed(1)} 750 ${playX.toFixed(1)} 706`);
      bridgeSurface.setAttribute('d', `M${playX.toFixed(1)} 706 V624`);
      bridgeRiser.style.left = `${playX}px`;
    }
    const filmFrames = Math.min(288, Math.floor(editProgress * 288));
    const code = `00:${String(Math.floor(filmFrames / 24)).padStart(2, '0')}:${String(filmFrames % 24).padStart(2, '0')}`;
    if (timecode.textContent !== code) timecode.textContent = code;
    const caption = editProgress < .23 ? 'FULL-STACK CREATIVE.' : editProgress >= .775 ? 'AI-DRIVEN SYSTEMS.' : '';
    if (programTitle.textContent !== caption) programTitle.textContent = caption;
    programTitle.classList.toggle('is-visible', !!caption);
    const cut = editProgress * 812 >= 634 ? 3 : editProgress * 812 >= 427 ? 2 : editProgress * 812 >= 203 ? 1 : 0;
    if (cut !== previousCut) {
      previousCut = cut;
      programFrames.forEach((item, i) => item.classList.toggle('is-current', i === cut));
      clips.forEach((item, i) => item.classList.toggle('is-cut-current', i === cut));
      programClip.textContent = ['ESTABLISHING','DETAIL','MOTION','CLOSE'][cut];
    }
    const line = Math.floor(clamp((point.x - 2420) / 920, 0, .999) * codeLines.length);
    if (line !== previousLine) {
      const activeKey = (line * 13 + 6) % keys.length;
      keys.forEach((key, i) => key.classList.toggle('is-typed', i === activeKey));
      previousLine = line;
      codeLines.forEach((item, i) => item.classList.toggle('is-current', i === line));
    }
    const bot = point.x < 3630 ? -1 : clamp(Math.floor((point.x - 3630) / 295), 0, bots.length - 1);
    if (bot !== previousBot) {
      previousBot = bot;
      bots.forEach((item, i) => {
        item.classList.toggle('is-working', i === bot);
        item.classList.toggle('is-lit', i <= bot);
      });
    }
  }

  function sizeWorld() {
    const { clientWidth: w, clientHeight: h } = stage;
    if (!w || !h || (w === width && h === height)) return;
    overview = overviewPose(w, h);
    width = w;
    height = h;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    baseScale = Math.max(.01, Math.min(w / (overview.portrait ? 1150 : 1240), h / 900));
    renderTour();
  }
  sizeWorld();
  if ('ResizeObserver' in window) new ResizeObserver(sizeWorld).observe(stage);
  else window.addEventListener('resize', sizeWorld);

  function run(now) {
    if (lastTime !== null) elapsed += Math.min(now - lastTime, 100);
    lastTime = now;
    if (elapsed >= TOUR_DURATION) {
      elapsed = TOUR_DURATION;
      paused = true;
      sync();
    } else {
      frame = requestAnimationFrame(run);
    }
    renderTour();
  }
  function sync() {
    const playing = visible && !paused && !reduced.matches && !document.hidden;
    reel.classList.toggle('is-playing', playing);
    const isPaused = paused || reduced.matches;
    toggle.classList.toggle('is-paused', isPaused);
    const action = elapsed === TOUR_DURATION ? 'Replay' : isPaused ? 'Play' : 'Pause';
    toggle.setAttribute('aria-label', action + ' animation');
    toggle.setAttribute('title', action);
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
  toggle.addEventListener('click', () => {
    if (elapsed === TOUR_DURATION) {
      elapsed = 0;
      renderTour();
    }
    paused = !paused;
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', () => {
    paused = reduced.matches;
    elapsed = reduced.matches ? TOUR_DURATION : 0;
    renderTour();
    sync();
  });
  new IntersectionObserver(entries => {
    visible = entries[0].intersectionRatio >= 0.55;
    sync();
  }, { threshold: [0, 0.55] }).observe(stage);
  sync();
}
