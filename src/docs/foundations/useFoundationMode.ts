import { useState, useSyncExternalStore } from 'react';
import { modes, type Mode } from './tokenData';

function currentMode(): Mode {
  if (typeof document === 'undefined') return 'avila';
  const { brand, appearance } = document.documentElement.dataset;
  return modes.find(mode => mode.brand === brand && mode.appearance === appearance)?.id ?? 'avila';
}
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-brand', 'data-appearance'] });
  return () => observer.disconnect();
}

/** Examples follow the toolbar unless their own comparison selector is used. */
export function useFoundationMode() {
  const inherited = useSyncExternalStore(subscribe, currentMode, () => 'avila' as Mode);
  const [selected, setSelected] = useState<Mode | undefined>(undefined);
  return [selected ?? inherited, setSelected] as const;
}
