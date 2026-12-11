{
  // Photo placeholders until real photos arrive
  for (const box of document.querySelectorAll('[data-ph]')) {
    const cls = 'ph' + (box.hasAttribute('data-round') ? ' round' : '');
    box.innerHTML = Array.from({length: +box.dataset.ph}, (_, i) =>
      `<span class="${cls}" role="img" aria-label="사진 자리 ${i + 1}">사진 ${i + 1}</span>`).join('');
  }
  const track = document.getElementById('track');
  track.innerHTML += track.innerHTML; // doubled so the slide loops without a gap
  [...track.children].slice(track.children.length / 2).forEach(x => x.setAttribute('aria-hidden', 'true'));

  const info = document.getElementById('info-tpl').innerHTML;
  for (const el of document.querySelectorAll('[data-info]')) el.innerHTML = info;

  // Menu pages on #hash: "#product-duo" shows the product page and scrolls to its 2인화보 part
  const menu = document.getElementById('menu'), burger = document.getElementById('burger');
  const sub = document.getElementById('subfoot');
  const route = () => {
    const name = location.hash.slice(1) || 'home';
    let page = name.split('-')[0];
    if (!document.getElementById('v-' + page)) page = 'home';
    for (const v of document.querySelectorAll('.view')) v.hidden = v.id !== 'v-' + page;
    sub.hidden = page === 'home';
    document.body.dataset.page = page;
    menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
    document.activeElement?.blur(); // closes the hover/focus dropdown after a pick
    const part = name.includes('-') && document.getElementById(name);
    if (page === 'gallery' && part) pickTab(part);
    if (page === 'reservation') pickBooking(name.split('-')[1]);
    if (part && page !== 'gallery') part.scrollIntoView(); else window.scrollTo(0, 0);
  };

  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });

  // Gallery tabs
  const tabs = [...document.querySelectorAll('[role=tab]')];
  const pickTab = t => {
    for (const x of tabs) {
      const on = x === t;
      x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    }
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pickTab(t));
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      const next = tabs[(i + d + tabs.length) % tabs.length];
      pickTab(next); next.focus();
    });
  });

  // Process steps: the picked step lights up and its text shows on the card
  const steps = [...document.querySelectorAll('#steps button')], stepText = document.getElementById('steptext');
  for (const b of steps) b.addEventListener('click', () => {
    steps.forEach(x => x.removeAttribute('aria-current'));
    b.setAttribute('aria-current', 'true');
    stepText.textContent = b.dataset.t;
  });

  // Reservation: menu sub-items preselect that kind of shoot
  const item = document.getElementById('b-item'), title = document.getElementById('bk-title');
  const pickBooking = k => {
    const g = k && item.querySelector(`optgroup[data-k="${k}"]`);
    title.textContent = g ? `${g.label} 예약` : '예약 신청';
    if (g) item.value = g.querySelector('option').value;
  };

  const cr = document.getElementById('b-cr'), crn = document.getElementById('b-crn');
  cr.addEventListener('change', () => { crn.hidden = !cr.checked; if (cr.checked) crn.focus(); });

  const form = document.getElementById('bk'), err = document.getElementById('b-err'), done = document.getElementById('b-done');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = [...form.querySelectorAll('[required]')].find(x => x.type === 'checkbox' ? !x.checked : !x.value.trim());
    if (bad) {
      const name = bad.labels?.[0]?.textContent || bad.getAttribute('aria-label') || '필수 항목';
      err.textContent = `${name.replace('*', '').trim()} 항목을 입력해 주세요.`;
      bad.focus();
      return;
    }
    err.textContent = '';
    done.classList.add('on');
    done.focus();
  });

  addEventListener('hashchange', route);
  route();
}
