import { modes, type Mode } from '../src/docs/foundations/tokenData';

export { modes, type Mode };
export const THEME_STORAGE_KEY = 'avila-storybook-theme';

export function asThemeMode(value: unknown): Mode | undefined {
  return modes.find(mode => mode.id === value)?.id;
}

/** Storybook serializes toolbar globals as `globals=theme:base-dark;...`. */
export function themeFromUrl(href: string): Mode | undefined {
  try {
    const globals = new URL(href).searchParams.get('globals');
    return asThemeMode(globals?.split(';').find(entry => entry.startsWith('theme:'))?.slice('theme:'.length));
  } catch {
    return undefined;
  }
}

export function preferredThemeMode(): Mode | undefined {
  if (typeof window === 'undefined') return undefined;
  // The parent URL carries globals on MDX pages whose iframe URL has no globals.
  try {
    if (window.parent !== window) {
      const parentMode = themeFromUrl(window.parent.location.href);
      if (parentMode) return parentMode;
    }
  } catch { /* Standalone or cross-origin preview: use its own URL. */ }
  const urlMode = themeFromUrl(window.location.href);
  if (urlMode) return urlMode;
  try { return asThemeMode(window.localStorage.getItem(THEME_STORAGE_KEY)); }
  catch { return undefined; }
}

export function initialThemeMode(): Mode { return preferredThemeMode() ?? 'avila'; }

export function rememberThemeMode(mode: Mode) {
  try { window.localStorage.setItem(THEME_STORAGE_KEY, mode); }
  catch { /* A blocked storage does not prevent changing the current theme. */ }
}

export function applyDocumentTheme(mode: Mode) {
  if (typeof document === 'undefined') return;
  const selected = modes.find(item => item.id === mode)!;
  document.documentElement.dataset.brand = selected.brand;
  document.documentElement.dataset.appearance = selected.appearance;
  document.documentElement.dataset.storybookTheme = mode;
  document.documentElement.style.colorScheme = selected.appearance;
  rememberThemeMode(mode);
}

export function themeFromGlobals(payload: { globals?: Record<string, unknown> }): Mode | undefined {
  return asThemeMode(payload.globals?.theme);
}
