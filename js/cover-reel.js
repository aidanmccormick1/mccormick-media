const reelChapters = [
  { label: 'Photo', title: 'Photography', detail: 'Portraits, events & coastal work', duration: 4000 },
  { label: 'Film', title: 'Film & editing', detail: 'From footage to final cut', duration: 4000 },
  { label: 'Web', title: 'Web & digital', detail: 'Desktop & mobile design', duration: 4000 }
];

export function coverReel(images) {
  const still = (src, alt = '') => `<img src="${src}" alt="${alt}" decoding="async" draggable="false">`;
  return `<div class="hero-composition cover-reel" aria-label="Portfolio cover reel">
    <div class="cover-stage" aria-hidden="true">
      <div class="cover-stage-heading"><span>Selected work</span><span class="cover-count">01 / 03</span></div>
      <div class="cover-shot cover-photo is-active">
        <div class="cover-plane photo-plane">
          <div class="contact-print print-left reel-motion">${still(images.athlete)}<span>Portrait</span></div>
          <div class="contact-print print-right reel-motion">${still(images.hallowheels)}<span>Event</span></div>
          <div class="contact-print print-main reel-motion">${still(images.kayak)}<span>Santa Barbara, CA</span></div>
          <div class="photo-registration reel-motion"><i></i><i></i><i></i><i></i></div>
        </div>
      </div>
      <div class="cover-shot cover-film">
        <div class="cover-plane film-plane reel-motion">
          <div class="film-monitor">${still(images.hallowheels)}<div class="film-safe-frame"></div><span class="film-time">00:00:04</span></div>
          <div class="film-timeline">
            <div class="timeline-ruler"><span>00:00</span><span>00:04</span><span>00:08</span></div>
            <div class="timeline-track"><div>${still(images.kayak)}${still(images.kayak)}</div><div>${still(images.hallowheels)}${still(images.hallowheels)}</div><div>${still(images.athlete)}${still(images.athlete)}</div></div>
            <svg class="timeline-wave" viewBox="0 0 360 28" preserveAspectRatio="none"><path d="M0 14H8l3-4 4 9 5-15 5 19 5-13 5 7 5-4h10l4-8 4 17 5-23 5 26 5-19 5 8 6-2 4-6 5 11 6-7h12l5-10 5 21 4-16 4 7 5-2 5 9 6-20 5 17 5-10 5 3h8l5-6 5 15 5-19 5 12 5-6 5 3h9l4-10 4 21 6-26 5 24 5-12h9l6-5 5 10 5-15 5 18 5-11 6 3h10l5-10 5 19 5-16 5 8 5-3h10l5-5 5 12 5-16 5 17 5-12 5 4h10"/></svg>
            <div class="timeline-head reel-motion"></div>
          </div>
        </div>
      </div>
      <div class="cover-shot cover-web">
        <div class="cover-plane web-plane">
          <div class="web-desktop reel-motion">
            <div class="web-chrome"><span>aidanmccormick.com</span><i></i></div>
            <div class="web-mini-nav"><span>McCormick Media</span><span>Work &nbsp; About</span></div>
            <div class="web-mini-content"><strong>PHOTO.<br>FILM.<br>WEB.</strong>${still(images.kayak)}</div>
            <div class="web-mini-foot"><span>Creative work for people,<br>projects, and places.</span><span>View the work</span></div>
          </div>
          <div class="web-phone reel-motion"><div class="phone-top"></div><span>McCormick Media</span><strong>PHOTO.<br>FILM.<br>WEB.</strong>${still(images.kayak)}<div class="phone-footer">View the work</div></div>
          <div class="responsive-line reel-motion"><span>Desktop</span><i></i><span>Mobile</span></div>
        </div>
      </div>
      <div class="cover-stage-caption"><strong>${reelChapters[0].title}</strong><span>${reelChapters[0].detail}</span></div>
    </div>
    <div class="cover-reel-controls" role="group" aria-label="Cover reel controls">
      ${reelChapters.map((chapter, index) => `<button type="button" class="cover-chapter" data-cover-chapter="${index}" aria-label="Show ${chapter.title}" ${index === 0 ? 'aria-current="true"' : ''}><span>${chapter.label}</span><span class="cover-chapter-track"><i></i></span></button>`).join('')}
      <button type="button" class="cover-play-toggle" aria-label="Pause cover animation">Pause</button>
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
  const caption = reel.querySelector('.cover-stage-caption');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const nextCard = document.getElementById('image-studies');
  let active = 0, elapsed = 0, lastTime = null, frame = null;
  let visible = false, hovered = false, paused = reduced.matches;
  let canAdvance = !location.hash && window.scrollY < 32 && !reduced.matches;
  let initialScroll = window.scrollY;

  function renderProgress() {
    bars.forEach((bar, index) => {
      const fraction = index < active ? 1 : index === active ? Math.min(1, elapsed / reelChapters[active].duration) : 0;
      bar.style.transform = `scaleX(${fraction})`;
    });
  }

  function select(index) {
    reel.classList.remove('is-manual');
    if (index !== active) {
      reel.classList.add('has-cut');
      shots.forEach((shot, i) => {
        shot.classList.toggle('is-leaving', i === active);
        shot.classList.toggle('is-active', i === index);
      });
    }
    active = index;
    elapsed = 0;
    lastTime = null;
    buttons.forEach((button, i) => {
      if (i === active) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    count.textContent = `${String(active + 1).padStart(2, '0')} / ${String(shots.length).padStart(2, '0')}`;
    caption.querySelector('strong').textContent = reelChapters[active].title;
    caption.querySelector('span').textContent = reelChapters[active].detail;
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
    const playing = visible && !hovered && !paused && !reduced.matches && !document.hidden;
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
    hovered = false;
    sync();
  });
  stage.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    hovered = true;
    takeControl();
    sync();
  });
  stage.addEventListener('pointerleave', () => { hovered = false; sync(); });
  document.addEventListener('visibilitychange', sync);
  reel.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible')) {
      paused = true;
      sync();
    }
  });
  reduced.addEventListener('change', () => {
    takeControl();
    paused = reduced.matches;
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
