import { useEffect, useRef } from 'react';

const vertex = `attribute vec2 a_position;
void main() { gl_Position = vec4(a_position, 0., 1.); }`;

// The official logo profile shapes a continuous wave field across the entire hero.
const fragment = `precision highp float;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec3 u_base;
uniform vec3 u_brand;
uniform vec3 u_soft;
uniform vec3 u_subtle;
uniform sampler2D u_profile;

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float aspect = u_resolution.x / u_resolution.y;
  float t = u_time * .085;
  vec2 p = (uv - vec2(.80, .53)) * vec2(aspect, 1.);
  // A 30° profile rotation places the peak 60° above the rightward axis.
  float angle = (atan(p.y, p.x) + .52359878 + 3.14159265) / 6.2831853;
  vec2 encoded = texture2D(u_profile, vec2(angle, .5)).rg;
  float radius = dot(encoded, vec2(65280., 255.)) / 65535. * 2.;
  // A periodic field creates waves at every scale, including behind the copy.
  // They travel outward forever without a filled logo or a visible cycle reset.
  float contour = length(p) / max(radius, .001);
  float phase = 6.2831853 * (contour / .50 - u_time / 4.5);
  float wave = pow(clamp(.5 + .5 * cos(phase), 0., 1.), 2.4);
  float wake = .5 + .5 * cos(phase - .9);
  // Outgoing waves gradually lose color; their origin keeps a permanent green glow.
  float outwardFade = exp(-contour * .55);
  float core = exp(-contour * contour * .95);
  // Overlapping, broad color pools give the backdrop depth without hard edges.
  vec2 upperPool = (uv - vec2(.98, .90)) * vec2(aspect * .65, .85);
  vec2 lowerPool = (uv - vec2(.68, .16)) * vec2(aspect * .75, 1.10);
  float atmosphere = exp(-dot(upperPool, upperPool) * 2.2) * .38
                   + exp(-dot(lowerPool, lowerPool) * 3.0) * .26;
  vec2 lightPosition = vec2(sin(t) * .38, .22 + cos(t * .8) * .20);
  float light = exp(-dot(p - lightPosition, p - lightPosition) * 3.);
  float wash = .5 + .5 * sin(p.x * 2. - p.y * 2.5 + t);
  vec3 tint = mix(u_soft, u_brand, .12 + wash * .16);
  tint = mix(tint, u_subtle, light * .65);
  vec3 backdrop = mix(u_subtle, u_soft, .24 + .42 * (1. - uv.y));
  vec3 color = mix(u_base, backdrop, .24 + atmosphere * .65);
  color = mix(color, tint, (wave * .30 + wake * .08) * outwardFade);
  color = mix(color, mix(u_soft, u_brand, .38), core * .68);
  float narrow = 1. - smoothstep(.8, 1.65, aspect);
  // The artwork fills the hero; the left side is lighter rather than empty.
  float fade = mix(.55, 1., smoothstep(0., .90, uv.x));
  // A broad, gently curved dissolve avoids a horizontal cutoff above the cards.
  float dissolveHeight = .40 + .06 * sin(uv.x * 3.14159265);
  fade *= smoothstep(0., dissolveHeight, uv.y);
  color = mix(u_base, color, fade * mix(1., .38, narrow));
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  gl_FragColor = vec4(color + (grain - .5) / 255., 1.);
}`;

function createRenderer(canvas: HTMLCanvasElement): () => void {
  const gl = canvas.getContext('webgl', {
    alpha: false, antialias: false, depth: false, powerPreference: 'low-power',
  });
  if (!gl) return () => {};

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };
  const vs = compile(gl.VERTEX_SHADER, vertex);
  const fs = compile(gl.FRAGMENT_SHADER, fragment);
  const program = gl.createProgram();
  if (!vs || !fs || !program) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    if (program) gl.deleteProgram(program);
    return () => {};
  }
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  const disposeProgram = () => {
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
  };
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    disposeProgram();
    return () => {};
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'a_position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const resolution = gl.getUniformLocation(program, 'u_resolution');
  const time = gl.getUniformLocation(program, 'u_time');
  const base = gl.getUniformLocation(program, 'u_base');
  const colors = ['brand', 'soft', 'subtle'].map(name => gl.getUniformLocation(program, `u_${name}`));

  // Resolve semantic colors through CSS, including color-mix and theme scopes.
  const probeCanvas = document.createElement('canvas');
  probeCanvas.width = probeCanvas.height = 1;
  const probe = probeCanvas.getContext('2d', { willReadFrequently: true });
  if (!probe) {
    gl.deleteBuffer(buffer);
    disposeProgram();
    return () => {};
  }
  const rgb = (value: string) => {
    probe.clearRect(0, 0, 1, 1);
    probe.fillStyle = value;
    probe.fillRect(0, 0, 1, 1);
    return Array.from(probe.getImageData(0, 0, 1, 1).data).slice(0, 3).map(v => v / 255);
  };
  const readColors = () => {
    const page = canvas.closest('.intro-page') ?? canvas.parentElement!;
    gl.uniform3fv(base, rgb(getComputedStyle(page).backgroundColor));
    const token = document.createElement('span');
    page.append(token);
    ['default', 'soft', 'subtle'].forEach((role, index) => {
      token.style.color = `var(--avila-semantic-color-primary-background-${role})`;
      gl.uniform3fv(colors[index], rgb(getComputedStyle(token).color));
    });
    token.remove();
  };

  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.uniform1i(gl.getUniformLocation(program, 'u_profile'), 0);
  const profile = new Image();
  let profileReady = false;
  let frame = 0;
  let elapsed = 0;
  let previous = 0;
  let nextDraw = 0;
  let lastTick = 0;
  let sampleTime = 0;
  let sampleFrames = 0;
  let quality = 1;
  let cssWidth = 1;
  let cssHeight = 1;
  let visible = true;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const sizeBuffer = () => {
    // Native density up to 4K; only lower resolution if sustained frame delays occur.
    const scale = Math.min(devicePixelRatio || 1, 2, 3840 / cssWidth, 2160 / cssHeight) * quality;
    canvas.width = Math.max(1, Math.round(cssWidth * scale));
    canvas.height = Math.max(1, Math.round(cssHeight * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(resolution, canvas.width, canvas.height);
  };
  const draw = (now: number) => {
    frame = 0;
    if (!profileReady || gl.isContextLost()) return;
    if (lastTick && now - lastTick < 200) {
      sampleTime += now - lastTick;
      sampleFrames++;
      if (sampleTime >= 2000) {
        if (sampleTime / sampleFrames > 22 && quality > .5) {
          quality = Math.max(.5, quality * .8);
          sizeBuffer();
        }
        sampleTime = sampleFrames = 0;
      }
    }
    lastTick = now;
    // Match 60 Hz smoothly and avoid unnecessary work on 120/144 Hz displays.
    if (now + .5 >= nextDraw) {
      if (previous) elapsed += Math.min((now - previous) / 1000, .1);
      previous = now;
      if (!nextDraw) nextDraw = now;
      // Keep a fixed deadline rather than rounding down to a divisor of 144 Hz.
      do { nextDraw += 1000 / 60; } while (nextDraw <= now + .5);
      gl.uniform1f(time, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      canvas.dataset.ready = 'true';
    }
    if (visible && !document.hidden && !reduced.matches) frame = requestAnimationFrame(draw);
  };
  const resume = () => {
    cancelAnimationFrame(frame);
    previous = nextDraw = lastTick = sampleTime = sampleFrames = 0;
    if (visible && !document.hidden) frame = requestAnimationFrame(draw);
  };
  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect();
    cssWidth = Math.max(width, 1);
    cssHeight = Math.max(height, 1);
    quality = 1;
    sizeBuffer();
    resume();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  const themes = new MutationObserver(() => { readColors(); resume(); });
  for (let element: HTMLElement | null = canvas.parentElement; element; element = element.parentElement) {
    themes.observe(element, { attributes: true, attributeFilter: ['data-brand', 'data-appearance', 'class', 'style'] });
  }
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    resume();
  });
  intersection.observe(canvas);
  document.addEventListener('visibilitychange', resume);
  reduced.addEventListener('change', resume);
  profile.onload = () => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, profile);
    profileReady = true;
    resume();
  };
  profile.src = './avila-logo-profile.png';
  readColors();
  resize();

  return () => {
    profile.onload = null;
    gl.deleteTexture(texture);
    delete canvas.dataset.ready;
    cancelAnimationFrame(frame);
    observer.disconnect();
    themes.disconnect();
    intersection.disconnect();
    document.removeEventListener('visibilitychange', resume);
    reduced.removeEventListener('change', resume);
    gl.deleteBuffer(buffer);
    disposeProgram();
  };
}

/** Decorative GPU artwork; the existing SVG remains visible if WebGL is unavailable. */
export function HeroShader() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    let dispose = createRenderer(canvas);
    const lost = (event: Event) => {
      event.preventDefault();
      dispose();
      dispose = () => {};
    };
    const restored = () => { dispose(); dispose = createRenderer(canvas); };
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', restored);
    return () => {
      dispose();
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restored);
    };
  }, []);
  return <canvas className="intro-shader" ref={ref} aria-hidden="true" />;
}
