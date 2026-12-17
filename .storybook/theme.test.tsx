// @vitest-environment happy-dom
import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GLOBALS_UPDATED, SET_GLOBALS, UPDATE_GLOBALS } from 'storybook/internal/core-events';
import { resolvedColor, modes } from '../src/docs/foundations/tokenData';
import { applyDocumentTheme, initialThemeMode, THEME_STORAGE_KEY, themeFromUrl } from './theme-state';
import { storybookThemes } from './theme';
import { connectManagerTheme } from './manager-theme';
import { ThemedDocsContainer } from './ThemedDocsContainer';
import type { DocsContainerProps } from '@storybook/addon-docs/blocks';

vi.mock('@storybook/addon-docs/blocks', () => ({
  DocsContainer: ({ theme, children }: { theme: { base: string; textColor: string }; children: React.ReactNode }) => (
    <div data-testid="docs-theme" data-base={theme.base} data-text={theme.textColor}>{children}</div>
  ),
}));

type Payload = { globals?: Record<string, unknown> };
function channel() {
  const listeners = new Map<string, Set<(payload: Payload) => void>>();
  return {
    on(event: string, listener: (payload: Payload) => void) {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event)!.add(listener);
    },
    off(event: string, listener: (payload: Payload) => void) { listeners.get(event)?.delete(listener); },
    emit(event: string, payload: Payload) { listeners.get(event)?.forEach(listener => listener(payload)); },
    count() { return [...listeners.values()].reduce((sum, set) => sum + set.size, 0); },
  };
}

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState({}, '', '/?path=/docs/design-system-principles--docs');
});
afterEach(cleanup);

describe('Global Storybook theme', () => {
  it('resolves chrome and Docs colors from the effective semantic tokens in all four modes', () => {
    for (const mode of modes) {
      const theme = storybookThemes[mode.id];
      expect(theme.base).toBe(mode.appearance);
      expect(theme.brandImage).toContain(mode.appearance === 'dark' ? 'avila-wordmark-dark.svg' : 'avila-wordmark.svg');
      expect(theme.appBg).toBe(resolvedColor('Color/Neutral/Background/Canvas', mode.id));
      expect(theme.barBg).toBe(resolvedColor('Color/Neutral/Background/Surface/Level 0', mode.id));
      expect(theme.textColor).toBe(resolvedColor('Color/Neutral/Text/Headline', mode.id));
      expect(theme.colorSecondary).toBe(resolvedColor('Color/Primary/Background/Default', mode.id));
    }
    expect(storybookThemes['base-dark'].appBg).not.toBe(storybookThemes.base.appBg);
    expect(storybookThemes.avila.colorSecondary).not.toBe(storybookThemes.base.colorSecondary);
  });

  it('gives a shared URL precedence over persistence and survives a reload without globals', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'avila-dark');
    window.history.replaceState({}, '', '/?path=/docs/foundations-colors--docs&globals=theme:base-dark');
    expect(initialThemeMode()).toBe('base-dark');
    expect(themeFromUrl('https://example.test/?globals=theme:invalid')).toBeUndefined();
    applyDocumentTheme(initialThemeMode());
    window.history.replaceState({}, '', '/?path=/docs/get-started-overview--docs');
    expect(initialThemeMode()).toBe('base-dark');
    expect(document.documentElement.dataset.brand).toBe('base');
    expect(document.documentElement.dataset.appearance).toBe('dark');
    expect(document.documentElement.style.colorScheme).toBe('dark');
  });

  it('updates manager configuration for toolbar/preview events and restores persisted globals once', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'base-dark');
    const events = channel();
    const configure = vi.fn();
    const updateGlobals = vi.fn();
    const disconnect = connectManagerTheme(events, { getGlobals: () => ({}), updateGlobals }, configure);
    expect(configure).toHaveBeenLastCalledWith('base-dark');
    events.emit(SET_GLOBALS, { globals: { theme: 'avila' } });
    expect(updateGlobals).toHaveBeenCalledWith({ theme: 'base-dark' });
    events.emit(UPDATE_GLOBALS, { globals: { theme: 'avila-dark' } });
    expect(configure).toHaveBeenLastCalledWith('avila-dark');
    events.emit(GLOBALS_UPDATED, { globals: { theme: 'base' } });
    expect(configure).toHaveBeenLastCalledWith('base');
    events.emit(GLOBALS_UPDATED, { globals: { unrelated: true } });
    expect(configure).toHaveBeenLastCalledWith('base');
    disconnect();
    expect(events.count()).toBe(0);
  });

  it('updates standalone MDX without a primary story and releases its channel listeners', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'avila');
    const events = channel();
    const context = { componentStories: () => [], channel: events } as unknown as DocsContainerProps['context'];
    const result = render(<ThemedDocsContainer context={context}><p>Guía sin Canvas</p></ThemedDocsContainer>);
    expect(screen.getByTestId('docs-theme').dataset.base).toBe('light');
    act(() => events.emit(GLOBALS_UPDATED, { globals: { theme: 'base-dark' } }));
    expect(screen.getByTestId('docs-theme').dataset.base).toBe('dark');
    expect(screen.getByTestId('docs-theme').dataset.text).toBe(storybookThemes['base-dark'].textColor);
    expect(document.documentElement.dataset.brand).toBe('base');
    expect(document.documentElement.dataset.appearance).toBe('dark');
    result.unmount();
    expect(events.count()).toBe(0);
  });
});
