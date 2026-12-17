// @vitest-environment happy-dom
import { act, cleanup, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HeroShader } from './HeroShader';

let frames: Map<number, FrameRequestCallback>;
let nextFrame: number;
let intersection: (entries: { isIntersecting: boolean }[]) => void;
let motion: EventTarget & { matches: boolean };
let gl: ReturnType<typeof makeContext>;
let images: { onload: (() => void) | null }[];

function makeContext() {
  return {
    createShader: vi.fn(() => ({})), shaderSource: vi.fn(), compileShader: vi.fn(),
    getShaderParameter: vi.fn(() => true), deleteShader: vi.fn(),
    createProgram: vi.fn(() => ({})), attachShader: vi.fn(), linkProgram: vi.fn(),
    getProgramParameter: vi.fn(() => true), deleteProgram: vi.fn(), useProgram: vi.fn(),
    createBuffer: vi.fn(() => ({})), bindBuffer: vi.fn(), bufferData: vi.fn(), deleteBuffer: vi.fn(),
    getAttribLocation: vi.fn(() => 0), enableVertexAttribArray: vi.fn(), vertexAttribPointer: vi.fn(),
    getUniformLocation: vi.fn((name: unknown, key: string) => key),
    uniform3fv: vi.fn(), uniform2f: vi.fn(), uniform1f: vi.fn(), viewport: vi.fn(),
    drawArrays: vi.fn(), isContextLost: vi.fn(() => false),
    createTexture: vi.fn(() => ({})), activeTexture: vi.fn(), bindTexture: vi.fn(),
    texParameteri: vi.fn(), uniform1i: vi.fn(), pixelStorei: vi.fn(), texImage2D: vi.fn(), deleteTexture: vi.fn(),
  };
}

function tick(now: number) {
  act(() => {
    const pending = [...frames.values()];
    frames.clear();
    pending.forEach(callback => callback(now));
  });
}

beforeEach(() => {
  gl = makeContext();
  images = [];
  vi.stubGlobal('Image', class {
    onload = null;
    constructor() { images.push(this); }
  });
  frames = new Map();
  nextFrame = 0;
  motion = Object.assign(new EventTarget(), { matches: false });
  vi.stubGlobal('matchMedia', () => motion);
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
    frames.set(++nextFrame, callback);
    return nextFrame;
  });
  vi.stubGlobal('cancelAnimationFrame', (id: number) => frames.delete(id));
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
  vi.stubGlobal('IntersectionObserver', class {
    constructor(callback: typeof intersection) { intersection = callback; }
    observe() {}
    disconnect() {}
  });
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation((type: string) => (
    type === 'webgl' ? gl : {
      clearRect() {}, fillRect() {}, fillStyle: '',
      getImageData: () => ({ data: [240, 248, 245, 255] }),
    }
  ) as never);
});

afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

function mount() {
  const view = render(<main className="intro-page"><HeroShader /></main>);
  act(() => images.at(-1)?.onload?.());
  return { ...view, canvas: view.container.querySelector('canvas')! };
}

describe('Welcome shader lifecycle', () => {
  it('leaves the fallback visible when WebGL is unavailable or compilation fails', () => {
    vi.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValueOnce(null);
    const unavailable = mount();
    expect(unavailable.canvas.dataset.ready).toBeUndefined();
    expect(frames.size).toBe(0);
    unavailable.unmount();
    gl.getShaderParameter.mockReturnValue(false);
    const failed = mount();
    expect(failed.canvas.dataset.ready).toBeUndefined();
    expect(gl.deleteShader).toHaveBeenCalledTimes(2);
    expect(frames.size).toBe(0);
  });

  it('renders a still image for reduced motion and responds to preference changes', () => {
    motion.matches = true;
    const { canvas } = mount();
    tick(100);
    expect(canvas.dataset.ready).toBe('true');
    expect(canvas.getAttribute('aria-hidden')).toBe('true');
    expect(frames.size).toBe(0);
    motion.matches = false;
    act(() => motion.dispatchEvent(new Event('change')));
    tick(200);
    expect(frames.size).toBe(1);
    motion.matches = true;
    act(() => motion.dispatchEvent(new Event('change')));
    tick(250);
    expect(frames.size).toBe(0);
  });

  it('stops work offscreen and in a hidden tab, without advancing time on resume', () => {
    mount();
    tick(100);
    tick(140);
    const elapsed = gl.uniform1f.mock.lastCall![1];
    act(() => intersection([{ isIntersecting: false }]));
    expect(frames.size).toBe(0);
    act(() => intersection([{ isIntersecting: true }]));
    tick(5000);
    expect(gl.uniform1f.mock.lastCall![1]).toBe(elapsed);
    vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);
    act(() => document.dispatchEvent(new Event('visibilitychange')));
    expect(frames.size).toBe(0);
  });

  it('limits draws on high refresh screens and releases GPU resources on unmount', () => {
    const { unmount } = mount();
    tick(100);
    tick(108.333);
    expect(gl.drawArrays).toHaveBeenCalledTimes(1);
    tick(116.667);
    tick(125);
    expect(gl.drawArrays).toHaveBeenCalledTimes(2);
    tick(133.333);
    tick(141.667);
    expect(gl.drawArrays).toHaveBeenCalledTimes(3);
    unmount();
    expect(frames.size).toBe(0);
    expect(gl.deleteBuffer).toHaveBeenCalledTimes(1);
    expect(gl.deleteProgram).toHaveBeenCalledTimes(1);
    expect(gl.deleteShader).toHaveBeenCalledTimes(2);
  });

  it('renders at 4K and lowers resolution only after sustained slow frames', () => {
    vi.stubGlobal('devicePixelRatio', 2);
    vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockReturnValue({ width: 3840, height: 800 } as DOMRect);
    const { canvas } = mount();
    expect(canvas.width).toBe(3840);
    tick(100);
    for (let i = 1; i <= 55; i++) tick(100 + i * 40);
    expect(canvas.width).toBe(3072);
    expect(canvas.dataset.ready).toBe('true');
  });

  it('keeps a 60 fps cadence on a 144 Hz display instead of falling to 48 fps', () => {
    mount();
    for (let i = 0; i <= 144; i++) tick(100 + i * 1000 / 144);
    expect(gl.drawArrays.mock.calls.length).toBeGreaterThanOrEqual(60);
    expect(gl.drawArrays.mock.calls.length).toBeLessThanOrEqual(61);
  });

  it('shows the fallback on context loss and rebuilds the shader after restoration', () => {
    const { canvas } = mount();
    tick(100);
    const lost = new Event('webglcontextlost', { cancelable: true });
    act(() => canvas.dispatchEvent(lost));
    expect(lost.defaultPrevented).toBe(true);
    expect(canvas.dataset.ready).toBeUndefined();
    expect(frames.size).toBe(0);
    act(() => canvas.dispatchEvent(new Event('webglcontextrestored')));
    act(() => images.at(-1)?.onload?.());
    tick(200);
    expect(gl.createProgram).toHaveBeenCalledTimes(2);
    expect(canvas.dataset.ready).toBe('true');
  });
});
