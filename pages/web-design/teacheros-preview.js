import '../../app.js';

const card = document.querySelector('.site-previews .site-project');
if (card) {
  card.classList.remove('is-browsing');
  card.removeAttribute('data-reveal');
  card.innerHTML = `
    <div class="site-project-heading">
      <div><h2>TeacherOS</h2><span>Software design</span></div>
      <a class="row-link" href="https://teacheros-app.pages.dev/">Open TeacherOS</a>
    </div>
    <div class="teacheros-illustration">
      <div class="teacheros-caption">Illustrative preview · Fictional data</div>
      <div class="teacheros-panel">
        <div class="teacheros-sidebar"><strong>TeacherOS</strong><span>Year Plan</span></div>
        <div class="teacheros-plan">
          <h3>Year Plan</h3>
          <p>Example planning weeks</p>
          <div class="teacheros-tabs" role="group" aria-label="Select an example week">
            <button type="button" aria-pressed="true" data-week="0">Week 1</button>
            <button type="button" aria-pressed="false" data-week="1">Week 2</button>
          </div>
          <div class="teacheros-week" aria-live="polite">
            <strong>Week 1</strong><span>Introduction to ecosystems</span>
          </div>
        </div>
      </div>
    </div>`;
  const weeks = [
    ['Week 1', 'Introduction to ecosystems'],
    ['Week 2', 'Food webs and energy']
  ];
  const buttons = card.querySelectorAll('[data-week]');
  const week = card.querySelector('.teacheros-week');
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const [title, topic] = weeks[Number(button.dataset.week)];
    week.querySelector('strong').textContent = title;
    week.querySelector('span').textContent = topic;
  }));
}
