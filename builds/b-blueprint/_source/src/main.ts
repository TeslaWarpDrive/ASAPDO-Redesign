import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SPACES } from './iso.mjs';

gsap.registerPlugin(ScrollTrigger);

const APPLY = 'https://hire.myavionte.com/sonar/v2/careers/integrations/standalone/general?bId=KAUX5Mf_j8U&jbId=LD4ZPoy5IdU&rpid=general';
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

// ---------- mobile menu ----------
const menuBtn = document.querySelector<HTMLButtonElement>('.menu-btn');
const nav = document.querySelector<HTMLElement>('.nav');
menuBtn?.addEventListener('click', () => {
  const open = nav?.classList.toggle('open') ?? false;
  menuBtn.setAttribute('aria-expanded', String(open));
});

// ---------- work-order forms: concept only, never submit ----------
document.querySelectorAll<HTMLFormElement>('form[data-concept]').forEach((f) => {
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!f.checkValidity()) { f.reportValidity(); return; }
    const s = f.querySelector('.wo-status');
    if (s) s.textContent = 'Design concept: this form is not connected. Nothing was sent.';
  });
  // Pre-select a role passed from the cutaway (?role=Leasing+Agent)
  const role = new URLSearchParams(location.search).get('role');
  if (role) f.querySelectorAll<HTMLInputElement>('input[name="role"]').forEach((i) => { if (i.value === role) i.checked = true; });
});

// ---------- cutaway ----------
const svg = document.querySelector<SVGSVGElement>('.cutaway');
if (svg) initCutaway(svg);

function initCutaway(svg: SVGSVGElement) {
  const panel = document.querySelector<HTMLElement>('[data-spec]')!;
  const base = panel.dataset.base || './';
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-pick]');

  function select(id: string, focusPanel = false) {
    const s = SPACES.find((x) => x.id === id);
    if (!s) return;
    svg.querySelectorAll('.space').forEach((g) => g.classList.toggle('is-active', g.getAttribute('data-space') === id));
    svg.querySelectorAll('.callout').forEach((g) => g.classList.toggle('is-active', g.getAttribute('data-callout') === id));
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pick === id)));
    const roles = s.roles.map((r) => `<li><strong>${r}</strong><span class="links">
        <a href="${base}employers/?role=${encodeURIComponent(r)}#work-order">Request this role</a>
        <a href="${APPLY}">Apply for this role</a></span></li>`).join('');
    panel.innerHTML = `
      <span class="mono">${s.level}, space ${s.tag}</span>
      <h2>${s.name}</h2>
      <p>${s.note}</p>
      <ul class="roles">${roles}</ul>
      ${s.skills.length ? `<p class="skills">Extra skills employers can request here: ${s.skills.join(', ')}</p>` : ''}`;
    if (focusPanel) panel.focus({ preventScroll: true });
  }

  svg.querySelectorAll<SVGGElement>('.space').forEach((g) => {
    const id = g.getAttribute('data-space')!;
    g.addEventListener('click', () => select(id));
    g.addEventListener('mouseenter', () => select(id));
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(id, true); } });
  });
  buttons.forEach((b) => b.addEventListener('click', () => select(b.dataset.pick!)));
  select('leasing');

  if (reduce) return;
  buildSequence(svg);
}

// Floor by floor: site grid, slab, level 1, level 2, roof, site works, callouts.
function buildSequence(svg: SVGSVGElement) {
  // Phones get the finished drawing; the floor-by-floor build is a desktop scroll moment.
  if (!window.matchMedia('(min-width: 961px)').matches) return;
  root.classList.add('anim');
  const stage = (n: string) => svg.querySelector<SVGGElement>(`[data-stage="${n}"]`)!;
  const strokes = (n: string) => stage(n).querySelectorAll('[pathLength]');
  const fills = (n: string) => stage(n).querySelectorAll('.f-top, .f-front, .f-right, .floor, .water, .deck, .tree ellipse');
  const rail = document.querySelectorAll<HTMLElement>('.stages li');
  const order = ['site', 'slab', 'l1', 'l2', 'roof', 'works', 'callouts'];
  const railFor: Record<string, number> = { site: 0, slab: 1, l1: 2, l2: 3, roof: 4, works: 4, callouts: 5 };

  gsap.set(svg.querySelectorAll('[pathLength]'), { strokeDashoffset: 1 });
  gsap.set(svg.querySelectorAll('.f-top, .f-front, .f-right, .floor, .water, .deck, .tree ellipse'), { fillOpacity: 0 });
  gsap.set(stage('l2'), { y: -70, opacity: 0 });
  gsap.set(stage('callouts'), { opacity: 0 });

  const tl = gsap.timeline({ defaults: { ease: 'power2.out' }, onUpdate: () => root.classList.toggle('built', tl.progress() > 0.97) });
  const mark = (n: string) => () => rail.forEach((li, i) => li.classList.toggle('on', i <= railFor[n]));
  for (const n of order) {
    tl.call(mark(n));
    if (n === 'l2') tl.to(stage('l2'), { y: 0, opacity: 1, duration: 0.8 });
    if (n === 'callouts') { tl.to(stage('callouts'), { opacity: 1, duration: 0.4 }); }
    tl.to(strokes(n), { strokeDashoffset: 0, duration: n === 'site' ? 0.9 : 0.8, stagger: { amount: 0.4 } }, n === 'l2' ? '<0.2' : '>');
    tl.to(fills(n), { fillOpacity: (_i: number, el: Element) => (el.classList.contains('floor') ? 0.55 : 1), duration: 0.5 }, '<0.3');
  }

  ScrollTrigger.create({ trigger: '.build', start: 'top top', end: '+=1500', pin: true, scrub: 0.6, animation: tl });
}
