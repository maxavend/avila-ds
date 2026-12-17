import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { waitForCssMotion } from './waitForCssMotion';

class CssMotion {
  playState = 'running';
  effect = { getComputedTiming: () => ({ endTime: 250 }) };
  finished: Promise<unknown> = new Promise(() => {});
}
class CssTransition extends CssMotion {
  transitionProperty = 'opacity';
}

describe('waitForCssMotion — outgoing content lifecycle', () => {
  let frames: Map<number, FrameRequestCallback>;
  let nextFrame: number;
  const paint = () => {
    const pending = [...frames.values()];
    frames.clear();
    pending.forEach(callback => callback(0));
  };
  const element = (animations: CssMotion[] = []) => ({
    isConnected: true,
    getAnimations: () => animations,
  }) as unknown as Element;

  beforeEach(() => {
    frames = new Map();
    nextFrame = 0;
    vi.stubGlobal('window', {
      requestAnimationFrame: (callback: FrameRequestCallback) => {
        frames.set(++nextFrame, callback);
        return nextFrame;
      },
      cancelAnimationFrame: (id: number) => frames.delete(id),
    });
    vi.stubGlobal('CSSAnimation', CssMotion);
    vi.stubGlobal('CSSTransition', CssTransition);
  });
  afterEach(() => vi.unstubAllGlobals());

  it('unmounts after paint when reduced motion produces no animation', () => {
    const complete = vi.fn();
    waitForCssMotion(element(), complete);
    expect(complete).not.toHaveBeenCalled();
    paint();
    expect(complete).toHaveBeenCalledOnce();
  });

  it('retains the surface until all finite exit transitions finish', async () => {
    const motion = new CssTransition();
    let resolve!: () => void;
    motion.finished = new Promise<void>(done => { resolve = done; });
    const complete = vi.fn();
    waitForCssMotion(element([motion]), complete);
    paint();
    expect(complete).not.toHaveBeenCalled();
    motion.playState = 'finished';
    resolve();
    await vi.waitFor(() => expect(complete).toHaveBeenCalledOnce());
  });

  it('does not let an old close unmount a reopened surface', async () => {
    const motion = new CssTransition();
    let resolve!: () => void;
    motion.finished = new Promise<void>(done => { resolve = done; });
    const complete = vi.fn();
    const cancel = waitForCssMotion(element([motion]), complete);
    paint();
    cancel();
    motion.playState = 'finished';
    resolve();
    await Promise.resolve();
    await Promise.resolve();
    expect(complete).not.toHaveBeenCalled();
  });

  it('continues waiting when CSS replaces a cancelled transition', async () => {
    let reject!: () => void;
    const first = new CssTransition();
    first.finished = new Promise<void>((_, fail) => { reject = () => fail(new Error('replaced')); });
    const replacement = new CssTransition();
    let resolve!: () => void;
    replacement.finished = new Promise<void>(done => { resolve = done; });
    let current = [first];
    const surface = { isConnected: true, getAnimations: () => current } as unknown as Element;
    const complete = vi.fn();
    waitForCssMotion(surface, complete);
    paint();
    current = [replacement];
    reject();
    await Promise.resolve();
    await Promise.resolve();
    expect(complete).not.toHaveBeenCalled();
    replacement.playState = 'finished';
    resolve();
    await vi.waitFor(() => expect(complete).toHaveBeenCalledOnce());
  });

  it('does not wait forever for a spinner or paused animation', () => {
    const infinite = new CssMotion();
    infinite.effect.getComputedTiming = () => ({ endTime: Infinity });
    const paused = new CssMotion();
    paused.playState = 'paused';
    const complete = vi.fn();
    waitForCssMotion(element([infinite, paused]), complete);
    paint();
    expect(complete).toHaveBeenCalledOnce();
  });

  it('cancels inspection on unmount before the next frame', () => {
    const complete = vi.fn();
    waitForCssMotion(element(), complete)();
    paint();
    expect(complete).not.toHaveBeenCalled();
  });

  it('handles a missing or detached surface without holding presence', () => {
    const complete = vi.fn();
    waitForCssMotion(null, complete);
    paint();
    expect(complete).toHaveBeenCalledOnce();
  });
});
