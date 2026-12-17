import { GLOBALS_UPDATED, SET_GLOBALS, UPDATE_GLOBALS } from 'storybook/internal/core-events';
import { applyDocumentTheme, asThemeMode, preferredThemeMode, THEME_STORAGE_KEY, themeFromGlobals, type Mode } from './theme-state';

type GlobalsPayload = { globals?: Record<string, unknown> };
type ThemeChannel = {
  on: (event: string, listener: (payload: GlobalsPayload) => void) => unknown;
  off: (event: string, listener: (payload: GlobalsPayload) => void) => unknown;
};

/** Keep manager chrome in sync with toolbar globals, reloads and other open tabs. */
export function connectManagerTheme(channel: ThemeChannel, api: {
  getGlobals: () => Record<string, unknown>;
  updateGlobals: (globals: Record<string, unknown>) => void;
}, configure: (mode: Mode) => void) {
  const preferred = preferredThemeMode();
  let current = preferred ?? asThemeMode(api.getGlobals().theme) ?? 'avila';
  let awaitingInitialGlobals = true;
  const apply = (next: Mode) => {
    current = next;
    applyDocumentTheme(next);
    configure(next);
  };
  apply(current);

  const update = (payload: GlobalsPayload) => {
    const next = themeFromGlobals(payload);
    if (next && next !== current) apply(next);
  };
  const initialize = (payload: GlobalsPayload) => {
    const incoming = themeFromGlobals(payload);
    if (awaitingInitialGlobals && preferred && incoming !== preferred) {
      awaitingInitialGlobals = false;
      api.updateGlobals({ theme: preferred });
      return;
    }
    awaitingInitialGlobals = false;
    update(payload);
  };
  const storage = (event: StorageEvent) => {
    if (event.key !== THEME_STORAGE_KEY) return;
    const next = asThemeMode(event.newValue);
    if (!next || next === current) return;
    apply(next);
    api.updateGlobals({ theme: next });
  };
  channel.on(SET_GLOBALS, initialize);
  channel.on(UPDATE_GLOBALS, update);
  channel.on(GLOBALS_UPDATED, update);
  if (typeof window !== 'undefined') window.addEventListener('storage', storage);
  return () => {
    channel.off(SET_GLOBALS, initialize);
    channel.off(UPDATE_GLOBALS, update);
    channel.off(GLOBALS_UPDATED, update);
    if (typeof window !== 'undefined') window.removeEventListener('storage', storage);
  };
}
