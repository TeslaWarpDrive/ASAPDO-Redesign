// Dispatch map: a Paper Shaders dot field behind a schematic SVG network.
// Listens for 'asap:area' (preview) and 'asap:route' (animate a signal to the branch).
import { ShaderMount, neuroNoiseFragmentShader, dotGridFragmentShader, DotGridShapes, getShaderColorFromString, defaultPatternSizing, ShaderFitOptions } from '@paper-design/shaders';

type Pt = { x: number; y: number };
type Area = Pt & { name: string; branch: string };
type Branch = Pt & { id: string; code: string; name: string; phone: string };

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll<HTMLElement>('[data-map]').forEach((root) => {
  const data = JSON.parse(root.querySelector('[data-map-data]')!.textContent!) as { areas: Area[]; branches: Branch[] };
  const host = root.querySelector<HTMLElement>('[data-shader]')!;
  const path = root.querySelector<SVGPathElement>('[data-route-path]')!;
  const head = root.querySelector<SVGCircleElement>('[data-route-head]')!;
  const readout = root.querySelector<HTMLElement>('[data-readout]')!;

  // shader: a quiet dot field; brightens briefly while a request is routing
  let mount: ShaderMount | null = null;
  const uniforms = (fill: string, opacity: number) => ({
    u_colorBack: getShaderColorFromString('#0F1A2E00'),
    u_colorFill: getShaderColorFromString(fill),
    u_colorStroke: getShaderColorFromString('#00000000'),
    u_dotSize: 1.6, u_gapX: 22, u_gapY: 22, u_strokeWidth: 0,
    u_sizeRange: 0.5, u_opacityRange: opacity, u_shape: DotGridShapes.circle,
    u_fit: ShaderFitOptions[defaultPatternSizing.fit], u_scale: 1, u_rotation: 0,
    u_originX: 0.5, u_originY: 0.5, u_offsetX: 0, u_offsetY: 0, u_worldWidth: 0, u_worldHeight: 0,
  });
  try {
    mount = new ShaderMount(host, dotGridFragmentShader, uniforms('#3A5378', 0.9), { premultipliedAlpha: false }, 0);
  } catch { host.classList.add('no-gl'); }

  const branchOf = (a: Area) => data.branches.find((b) => b.id === a.branch)!;
  const label = (b: Branch) => (b.name === 'Corporate Office' ? 'Corporate Office (Addison)' : `${b.name} branch`);

  const highlight = (name: string) => {
    const a = data.areas.find((x) => x.name === name);
    if (!a) return;
    const b = branchOf(a);
    root.querySelectorAll('.area').forEach((n) => n.classList.toggle('is-on', (n as SVGElement).dataset.areaNode === name));
    root.querySelectorAll('.hub').forEach((n) => n.classList.toggle('is-on', (n as SVGElement).dataset.hub === b.id));
    readout.textContent = `${a.name} → ${b.code} · ${label(b)} · ${b.phone}`;
  };

  const route = (name: string) => {
    const a = data.areas.find((x) => x.name === name);
    if (!a) return;
    const b = branchOf(a);
    highlight(name);
    root.classList.add('is-routing');
    // path enters from the panel edge when the area is the branch's own city
    const from: Pt = a.x === b.x && a.y === b.y ? { x: b.x - 140, y: b.y + 60 } : a;
    const dx = b.x - from.x, dy = b.y - from.y;
    const d = Math.min(Math.abs(dx), Math.abs(dy));
    const mid = { x: b.x - Math.sign(dx) * d, y: from.y };
    path.setAttribute('d', `M${from.x} ${from.y} L${mid.x} ${mid.y} L${b.x} ${b.y}`);
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    if (mount) mount.setUniforms(uniforms('#C8F560', 0.6) as any);
    const finish = () => {
      root.classList.remove('is-routing');
      root.classList.add('is-routed');
      if (mount) mount.setUniforms(uniforms('#3A5378', 0.9) as any);
      readout.textContent = `Routed: ${a.name} → ${label(b)} · ${b.phone}`;
    };
    if (reduce) { path.style.strokeDashoffset = '0'; head.setAttribute('cx', String(b.x)); head.setAttribute('cy', String(b.y)); finish(); return; }
    const t0 = performance.now(), dur = 1400;
    const frame = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      path.style.strokeDashoffset = String(len * (1 - e));
      const p = path.getPointAtLength(len * e);
      head.setAttribute('cx', String(p.x)); head.setAttribute('cy', String(p.y));
      if (k < 1) requestAnimationFrame(frame); else finish();
    };
    root.classList.remove('is-routed');
    requestAnimationFrame(frame);
  };

  const clear = () => {
    root.classList.remove('is-routed', 'is-routing');
    path.setAttribute('d', '');
    head.setAttribute('cx', '-20');
  };

  document.addEventListener('asap:area', (e) => highlight((e as CustomEvent).detail));
  document.addEventListener('asap:route', (e) => route((e as CustomEvent).detail));
  document.addEventListener('asap:reset', clear);
});

// ambient glow behind the request console: slow neuro-noise in navy and a trace of lime
document.querySelectorAll<HTMLElement>('[data-ambient]').forEach((host) => {
  try {
    new ShaderMount(host, neuroNoiseFragmentShader, {
      u_colorFront: getShaderColorFromString('#C8F56033'),
      u_colorMid: getShaderColorFromString('#1B3A6B'),
      u_colorBack: getShaderColorFromString('#07090F'),
      u_brightness: 0.05, u_contrast: 0.35,
      u_fit: ShaderFitOptions.none, u_scale: 1.4, u_rotation: 0,
      u_originX: 0.5, u_originY: 0.5, u_offsetX: 0, u_offsetY: 0, u_worldWidth: 0, u_worldHeight: 0,
    } as any, undefined, reduce ? 0 : 0.25);
  } catch { /* no WebGL: the plain background is fine */ }
});
