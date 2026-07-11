/**
 * Strands.jsx — OGL WebGL animated light-strand renderer
 *
 * Renders N smooth glowing wave-strands on a transparent WebGL canvas.
 * Uses a width-normalised envelope so exactly ONE arc peak appears
 * regardless of the container's aspect ratio.
 *
 * Props (all optional):
 *   colors     string[]   hex colors for each strand
 *   count      number     number of strands (max 8)
 *   speed      number     animation speed multiplier
 *   amplitude  number     wave height multiplier (0–1)
 *   waviness   number     frequency multiplier
 *   thickness  number     line thickness multiplier
 *   glow       number     glow spread multiplier
 *   taper      number     horizontal taper exponent (higher = narrower)
 *   intensity  number     overall brightness (0–1)
 *   saturation number     color saturation (0 = grayscale, 1+ = vivid)
 *   opacity    number     canvas alpha
 */
import { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle, Vec2 } from 'ogl';

/* ── Constants ─────────────────────────────── */
const MAX_STRANDS = 8;
const PI = Math.PI;

const VERT = /* glsl */ `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;

  #define MAX_STRANDS ${MAX_STRANDS}
  #define PI          3.14159265358979

  uniform vec2  uResolution;
  uniform float uTime;
  uniform int   uStrandCount;
  uniform vec3  uColors[MAX_STRANDS];
  uniform float uSpeed;
  uniform float uAmplitude;
  uniform float uWaviness;
  uniform float uThickness;
  uniform float uGlow;
  uniform float uTaper;
  uniform float uIntensity;
  uniform float uSaturation;
  uniform float uOpacity;
  uniform float uScale;

  float sdLine(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h);
  }

  void main() {
    /* UV in [-0.5, 0.5] range, y-up, square aspect */
    vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
    uv /= max(uScale, 0.0001);

    float e = 0.06 + uIntensity * 0.94;

    /* Width-normalised X → exactly ONE arc peak for any container aspect ratio */
    float nx  = (gl_FragCoord.x / uResolution.x - 0.5) * 2.0;
    float env = pow(max(cos(nx * PI * 0.5), 0.0), uTaper);

    /* Vertical soft-fade: no hard rectangular clip edges */
    float vy  = (gl_FragCoord.y / uResolution.y - 0.5) * 2.0;
    env *= smoothstep(1.0, 0.45, abs(vy));

    vec3 col = vec3(0.0);

    for (int i = 0; i < MAX_STRANDS; i++) {
      if (i >= uStrandCount) break;

      float fi    = float(i);
      float phase = fi * PI * 0.62 + 1.3;
      float freq  = uWaviness * (1.0 + fi * 0.18);
      float t     = uTime * uSpeed + phase;

      /* Strand Y position: layered sines create organic motion */
      float y = sin(uv.x * freq + t)          * 0.12 * uAmplitude
              + sin(uv.x * freq * 1.7 + t * 1.3) * 0.055 * uAmplitude
              + sin(uv.x * freq * 0.5 + t * 0.6) * 0.03  * uAmplitude;

      /* Base vertical offset per strand */
      y += (fi / float(MAX_STRANDS) - 0.5) * 0.08;

      float dist = abs(uv.y - y);
      float r    = uThickness * 0.009 * e;
      float g    = uGlow      * 0.032 * e;

      /* Core line brightness + soft outer glow */
      float core = smoothstep(r, 0.0, dist);
      float glow = exp(-dist * dist / (g * g));

      col += uColors[i] * (core + glow * 0.55) * env;
    }

    /* Saturation adjustment */
    float gray = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = max(mix(vec3(gray), col, uSaturation), 0.0);

    float lum   = max(max(col.r, col.g), col.b);
    float alpha = clamp(lum, 0.0, 1.0) * uOpacity;

    gl_FragColor = vec4(col, alpha);
  }
`;

/* ── Helpers ────────────────────────────────── */
function hexToVec3(hex) {
  const h = hex.replace('#', '');
  return [
    parseInt(h.slice(0, 2), 16) / 255,
    parseInt(h.slice(2, 4), 16) / 255,
    parseInt(h.slice(4, 6), 16) / 255,
  ];
}

/* ── Component ──────────────────────────────── */
export default function Strands({
  colors     = ['#38bdf8', '#818cf8', '#a855f7', '#f97316'],
  count      = 4,
  speed      = 0.35,
  amplitude  = 0.75,
  waviness   = 0.7,
  thickness  = 1.0,
  glow       = 3.0,
  taper      = 4.5,
  intensity  = 0.75,
  saturation = 1.4,
  opacity    = 1,
  scale      = 1,
}) {
  const containerRef = useRef(null);
  const stateRef     = useRef({});

  useEffect(() => {
    const ctn = containerRef.current;
    if (!ctn) return;

    /* ── Renderer ────────────────────────────── */
    const renderer = new Renderer({
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
      powerPreference: 'high-performance',
    });
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
    ctn.appendChild(gl.canvas);

    /* ── Program ─────────────────────────────── */
    const colorVecs = Array.from({ length: MAX_STRANDS }, (_, i) =>
      hexToVec3(colors[i % colors.length] ?? '#ffffff')
    ).flat();

    const program = new Program(gl, {
      vertex:    VERT,
      fragment:  FRAG,
      transparent: true,
      uniforms: {
        uResolution:  { value: new Vec2(ctn.clientWidth, ctn.clientHeight) },
        uTime:        { value: 0 },
        uStrandCount: { value: Math.min(count, MAX_STRANDS) },
        uColors:      { value: colorVecs },
        uSpeed:       { value: speed },
        uAmplitude:   { value: amplitude },
        uWaviness:    { value: waviness },
        uThickness:   { value: thickness },
        uGlow:        { value: glow },
        uTaper:       { value: taper },
        uIntensity:   { value: intensity },
        uSaturation:  { value: saturation },
        uOpacity:     { value: opacity },
        uScale:       { value: scale },
      },
    });

    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

    /* ── Resize ──────────────────────────────── */
    const resize = () => {
      const w = Math.max(ctn.clientWidth,  1);
      const h = Math.max(ctn.clientHeight, 1);
      renderer.setSize(w, h);
      program.uniforms.uResolution.value.set(w, h);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(ctn);

    /* ── Animation loop ──────────────────────── */
    let animId;
    const loop = (t) => {
      animId = requestAnimationFrame(loop);
      program.uniforms.uTime.value = t * 0.001;
      renderer.render({ scene: mesh });
    };
    animId = requestAnimationFrame(loop);

    stateRef.current = { renderer, gl, ro, animId };

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      if (gl.canvas.parentNode === ctn) ctn.removeChild(gl.canvas);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ position: 'relative', width: '100%', height: '100%' }}
    />
  );
}
