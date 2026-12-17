// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useScrollFade } from './useScrollFade';

let resize: (() => void)[];
beforeEach(() => {
  resize = [];
  vi.stubGlobal('ResizeObserver', class {
    constructor(callback: () => void) { resize.push(callback); }
    observe() {}
    disconnect() {}
  });
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

function Viewport({ children = 'Opciones' }: { children?: string }) {
  const ref = useScrollFade();
  return <div ref={ref} data-testid="viewport"><div>{children}</div></div>;
}
function dimensions(viewport: HTMLElement, height: number, content: number, top = 0) {
  Object.defineProperties(viewport, {
    clientHeight: { configurable: true, value: height },
    scrollHeight: { configurable: true, value: content },
    scrollTop: { configurable: true, writable: true, value: top },
  });
  fireEvent.scroll(viewport);
}
async function expectEdges(viewport: HTMLElement, start: number, end: number) {
  await waitFor(() => {
    expect(viewport.style.getPropertyValue('--ds-scroll-start')).toBe(`${start}px`);
    expect(viewport.style.getPropertyValue('--ds-scroll-end')).toBe(`${end}px`);
  });
}

describe('Scroll fade overflow distances', () => {
  it('leaves short lists and empty lists entirely visible', async () => {
    render(<Viewport />);
    const viewport = screen.getByTestId('viewport');
    dimensions(viewport, 100, 80);
    await expectEdges(viewport, 0, 0);
    dimensions(viewport, 100, 0, -12);
    await expectEdges(viewport, 0, 0);
  });

  it('fades only edges with content remaining, including overscroll clamping', async () => {
    render(<Viewport />);
    const viewport = screen.getByTestId('viewport');
    dimensions(viewport, 100, 300);
    await expectEdges(viewport, 0, 200);
    dimensions(viewport, 100, 300, 75);
    await expectEdges(viewport, 75, 125);
    dimensions(viewport, 100, 300, 200);
    await expectEdges(viewport, 200, 0);
    dimensions(viewport, 100, 300, 250);
    await expectEdges(viewport, 200, 0);
    dimensions(viewport, 100, 300, -10);
    await expectEdges(viewport, 0, 200);
  });

  it('remeasures on resize and on filtered content, then cleans up on removal', async () => {
    const view = render(<Viewport />);
    const viewport = screen.getByTestId('viewport');
    dimensions(viewport, 100, 300);
    await expectEdges(viewport, 0, 200);
    Object.defineProperty(viewport, 'clientHeight', { configurable: true, value: 200 });
    resize[0]();
    await expectEdges(viewport, 0, 100);
    Object.defineProperty(viewport, 'scrollHeight', { configurable: true, value: 80 });
    view.rerender(<Viewport>Un resultado</Viewport>);
    await expectEdges(viewport, 0, 0);
    const remove = vi.spyOn(viewport, 'removeEventListener');
    view.unmount();
    expect(remove).toHaveBeenCalledWith('scroll', expect.any(Function));
    expect(viewport.style.getPropertyValue('--ds-scroll-start')).toBe('');
    expect(viewport.style.getPropertyValue('--ds-scroll-end')).toBe('');
  });
});
