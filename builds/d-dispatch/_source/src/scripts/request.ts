// The 60-second request console. Step-by-step, never submits: there is no
// submit button and no action, and "Route my request" only animates the map.
document.querySelectorAll<HTMLElement>('[data-rq]').forEach((root) => {
  const form = root.querySelector('form')!;
  const steps = [...form.querySelectorAll<HTMLFieldSetElement>('[data-step]')];
  const dots = [...root.querySelectorAll<HTMLElement>('[data-step-dot]')];
  const back = root.querySelector<HTMLButtonElement>('[data-back]')!;
  const next = root.querySelector<HTMLButtonElement>('[data-next]')!;
  const go = root.querySelector<HTMLButtonElement>('[data-route]')!;
  const done = root.querySelector<HTMLElement>('[data-done]')!;
  const watch = root.querySelector<HTMLElement>('[data-watch]')!;
  const bar = root.querySelector<HTMLElement>('[data-watch-bar]')!;
  const area = form.querySelector<HTMLSelectElement>('[data-area]')!;
  const count = form.querySelector<HTMLInputElement>('input[name="count"]')!;
  let at = 0;
  let started = 0;
  let timer = 0;

  root.classList.add('is-live');

  const show = (i: number, focus = true) => {
    at = i;
    steps.forEach((s, k) => (s.hidden = k !== i));
    dots.forEach((d, k) => {
      d.classList.toggle('is-on', k === i);
      d.classList.toggle('is-done', k < i);
      if (k === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
    });
    back.hidden = i === 0;
    next.hidden = i === steps.length - 1;
    go.hidden = i !== steps.length - 1;
    if (focus) steps[i].querySelector<HTMLElement>('input, select')?.focus({ preventScroll: true });
    if (i === 3) document.dispatchEvent(new CustomEvent('asap:area', { detail: area.value }));
  };

  const fmt = (ms: number) => {
    const s = Math.floor(ms / 1000);
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };
  const start = () => {
    if (started) return;
    started = performance.now();
    timer = window.setInterval(() => {
      const ms = performance.now() - started;
      watch.textContent = fmt(ms);
      bar.style.transform = `scaleX(${Math.min(1, ms / 60000)})`;
      root.classList.toggle('is-over', ms > 60000);
    }, 250);
  };
  form.addEventListener('input', start);
  form.addEventListener('click', start, { once: true });

  const valid = (i: number) => {
    const err = steps[i].querySelector<HTMLElement>('[data-err]');
    let ok = true;
    if (i === 0) ok = !!form.querySelector('input[name="role"]:checked');
    if (i === 4) {
      const name = form.querySelector<HTMLInputElement>('input[name="name"]')!;
      const email = form.querySelector<HTMLInputElement>('input[name="email"]')!;
      ok = name.value.trim() !== '' && email.checkValidity() && email.value.trim() !== '';
    }
    if (err) err.hidden = ok;
    return ok;
  };

  next.addEventListener('click', () => { if (valid(at)) show(at + 1); });
  back.addEventListener('click', () => show(at - 1));
  area.addEventListener('change', () => document.dispatchEvent(new CustomEvent('asap:area', { detail: area.value })));
  root.querySelectorAll<HTMLButtonElement>('[data-count]').forEach((b) => b.addEventListener('click', () => {
    count.value = String(Math.max(1, Math.min(50, Number(count.value || 1) + Number(b.dataset.count))));
    start();
  }));
  // Enter moves forward instead of submitting
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.target as HTMLElement).tagName === 'INPUT' && (e.target as HTMLInputElement).type !== 'checkbox') {
      e.preventDefault();
      (at === steps.length - 1 ? go : next).click();
    }
  });

  go.addEventListener('click', () => {
    if (!valid(at)) return;
    clearInterval(timer);
    const elapsed = started ? fmt(performance.now() - started) : '00:00';
    watch.textContent = elapsed;
    document.dispatchEvent(new CustomEvent('asap:route', { detail: area.value }));
    const map = document.querySelector('[data-map]');
    const data = map ? JSON.parse(map.querySelector('[data-map-data]')!.textContent!) : null;
    const a = data?.areas.find((x: any) => x.name === area.value);
    const b = data?.branches.find((x: any) => x.id === a?.branch);
    root.querySelector('[data-done-branch]')!.textContent = b ? (b.name === 'Corporate Office' ? 'The Corporate Office in Addison' : `The ${b.name} branch`) : 'Your nearest branch';
    const tel = root.querySelector<HTMLAnchorElement>('[data-done-phone]')!;
    if (b) { tel.textContent = b.phone; tel.href = `tel:${b.phone.replaceAll('-', '')}`; }
    form.hidden = true;
    root.querySelector('.steps')!.classList.add('is-complete');
    dots.forEach((d) => { d.classList.add('is-done'); d.classList.remove('is-on'); });
    done.hidden = false;
    done.focus();
    (window as any).asapScramble?.(done.querySelector('[data-scramble]'));
  });

  root.querySelector('[data-reset]')!.addEventListener('click', () => {
    form.reset();
    form.hidden = false;
    done.hidden = true;
    root.querySelector('.steps')!.classList.remove('is-complete');
    started = 0; watch.textContent = '00:00'; bar.style.transform = 'scaleX(0)'; root.classList.remove('is-over');
    document.dispatchEvent(new CustomEvent('asap:reset'));
    show(0);
  });

  // ?role=Leasing%20Agent pre-selects a role (used by the Roles page)
  const pre = new URLSearchParams(location.search).get('role');
  if (pre) form.querySelectorAll<HTMLInputElement>('input[name="role"]').forEach((i) => { if (i.value === pre) i.checked = true; });

  show(0, false);
});
