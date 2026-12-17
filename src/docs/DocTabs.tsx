import { Children, isValidElement, useEffect, useId, useRef, useState, type ReactNode, type KeyboardEvent } from 'react';
import { Accessibility, BookOpen, Code2, LayoutGrid } from 'lucide-react';

type PanelId = 'overview' | 'accessibility' | 'implementation' | 'resources';
type PanelProps = { id: PanelId; label: string; children: ReactNode };
const icons = { overview: LayoutGrid, accessibility: Accessibility, implementation: Code2, resources: BookOpen };
export function DocPanel({ children }: PanelProps) { return <>{children}</>; }

/** Pestañas editoriales con teclado y paneles persistentes. */
export function DocTabs({ children }: { children: ReactNode }) {
  const panels = Children.toArray(children).filter(isValidElement<PanelProps>);
  const [selected, setSelected] = useState(0);
  const uid = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const sections = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    // Los enlaces a encabezados también deben revelar su pestaña al abrirse.
    const revealHash = () => {
      let hash = window.location.hash;
      try { hash = window.parent.location.hash || hash; } catch { /* iframe en otro origen */ }
      let target: HTMLElement | null;
      try { target = document.getElementById(decodeURIComponent(hash.slice(1))); } catch { return; }
      if (!target) return;
      const index = sections.current.findIndex(section => section?.contains(target));
      if (index >= 0) setSelected(index);
    };
    revealHash();
    window.addEventListener('hashchange', revealHash);
    let parent: Window | undefined;
    try { if (window.parent.location.origin === window.location.origin) { parent = window.parent; parent.addEventListener('hashchange', revealHash); } } catch { /* iframe en otro origen */ }
    return () => { window.removeEventListener('hashchange', revealHash); parent?.removeEventListener('hashchange', revealHash); };
  }, []);
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === 'ArrowRight' ? (index + 1) % panels.length
      : event.key === 'ArrowLeft' ? (index - 1 + panels.length) % panels.length
      : event.key === 'Home' ? 0 : event.key === 'End' ? panels.length - 1 : null;
    if (next === null) return;
    event.preventDefault(); setSelected(next); buttons.current[next]?.focus({ preventScroll: true });
  }
  return (
    <div className="avila-doc-tabs">
      <div className="avila-doc-tablist sb-unstyled" role="tablist" aria-label="Documentación del componente">
        {panels.map((panel, index) => {
          const Icon = icons[panel.props.id];
          return <button key={panel.props.id} ref={node => { buttons.current[index] = node; }} type="button" role="tab"
            id={`${uid}-tab-${panel.props.id}`} aria-controls={`${uid}-panel-${panel.props.id}`}
            aria-selected={selected === index} tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)} onKeyDown={event => navigate(event, index)}>
            <Icon size={20} aria-hidden="true" />{panel.props.label}
          </button>;
        })}
      </div>
      {panels.map((panel, index) => <section key={panel.props.id} className="avila-doc-panel" role="tabpanel"
        ref={node => { sections.current[index] = node; }} id={`${uid}-panel-${panel.props.id}`}
        aria-labelledby={`${uid}-tab-${panel.props.id}`} hidden={selected !== index} tabIndex={0}>
        {panel.props.children}
      </section>)}
    </div>
  );
}
