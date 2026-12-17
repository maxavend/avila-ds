import { useCallback, useRef } from 'react';

/** Scroll-aware edge masks, including browsers without CSS scroll timelines. */
export function useScrollFade() {
  const cleanup = useRef<(() => void) | undefined>(undefined);
  return useCallback((viewport: HTMLElement | null) => {
    cleanup.current?.();
    cleanup.current = undefined;
    if (!viewport) return;
    let frame: number | undefined;
    const measure = () => {
      frame = undefined;
      const remaining = Math.max(0, viewport.scrollHeight - viewport.clientHeight);
      const start = Math.max(0, Math.min(viewport.scrollTop, remaining));
      viewport.style.setProperty('--ds-scroll-start', `${start}px`);
      viewport.style.setProperty('--ds-scroll-end', `${Math.max(0, remaining - start)}px`);
    };
    const schedule = () => { frame ??= requestAnimationFrame(measure); };
    const resize = new ResizeObserver(schedule);
    const observeSizes = () => {
      resize.disconnect();
      resize.observe(viewport);
      for (const child of viewport.children) resize.observe(child);
      schedule();
    };
    const mutation = new MutationObserver(observeSizes);
    mutation.observe(viewport, { childList: true, subtree: true, characterData: true });
    viewport.addEventListener('scroll', schedule, { passive: true });
    observeSizes();
    cleanup.current = () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      resize.disconnect();
      mutation.disconnect();
      viewport.removeEventListener('scroll', schedule);
      viewport.style.removeProperty('--ds-scroll-start');
      viewport.style.removeProperty('--ds-scroll-end');
    };
  }, []);
}
