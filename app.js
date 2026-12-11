{
  // Photo placeholders: tinted blocks with a figure, until real photos replace them.
  const fig = '<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><use href="#fig"/></svg>';
  for (const ph of document.querySelectorAll('.ph:empty')) ph.innerHTML = fig;
  for (const box of document.querySelectorAll('[data-ph]')) {
    const n = +box.dataset.ph, tones = box.dataset.tone.split(' '), thumb = box.classList.contains('thumbs');
    box.innerHTML = Array.from({length: n}, (_, i) => {
      const ph = `<span class="ph ${tones[i % tones.length]}" role="img" aria-label="샘플 사진 자리">${fig}</span>`;
      return thumb ? ph : `<figure class="print">${ph}</figure>`;
    }).join('');
  }

  // Portfolio tabs (arrow keys move between tabs)
  const tabs = [...document.querySelectorAll('[role=tab]')];
  const pick = t => {
    for (const x of tabs) {
      const on = x === t;
      x.setAttribute('aria-selected', on);
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    }
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      const next = tabs[(i + d + tabs.length) % tabs.length];
      pick(next); next.focus();
    });
  });

  // Cash receipt number shows only when asked for
  const cr = document.getElementById('b-cr'), crn = document.getElementById('b-crn');
  cr.addEventListener('change', () => { crn.hidden = !cr.checked; if (cr.checked) crn.focus(); });

  // Booking form: check required fields, then show the confirmation (draft: nothing is sent)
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
}
