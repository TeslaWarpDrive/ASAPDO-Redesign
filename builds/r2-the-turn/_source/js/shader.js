// Paper Shaders MeshGradient in ASAP navy + blue for the hero. Vanilla API (no React).
import { ShaderMount, meshGradientFragmentShader, getShaderColorFromString } from '@paper-design/shaders';

export function mount(host) {
  const colors = ['#060D22', '#0D1838', '#4054B2', '#1B2A6B', '#7C8CE0'].map(getShaderColorFromString);
  const uniforms = {
    u_colors: colors, u_colorsCount: colors.length,
    u_distortion: 0.8, u_swirl: 0.35, u_grainMixer: 0, u_grainOverlay: 0.06,
    u_fit: 2, u_scale: 1, u_rotation: 0, u_originX: .5, u_originY: .5, u_offsetX: 0, u_offsetY: 0, u_worldWidth: 0, u_worldHeight: 0,
  };
  const sm = new ShaderMount(host, meshGradientFragmentShader, uniforms, undefined, 0.18, 0, 1, 1280 * 800);
  // pause when the hero is off screen (saves battery and main thread)
  const io = new IntersectionObserver(([e]) => sm.setSpeed(e.isIntersecting ? 0.18 : 0));
  io.observe(host);
  return sm;
}
