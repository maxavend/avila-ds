import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { ChevronRight, Home, LayoutDashboard, Settings } from 'lucide-react';
import { Avatar, Breadcrumb, Button, Divider, IconButton, SearchInput, Switch, TextInput } from '../../components';
import { HomePattern } from '../Home/Home';
import { DashboardPattern } from '../Dashboard/Dashboard';
import '../patterns.css';
import './sidebar.css';
import { ShellNotifications } from './ShellNotifications';

export type ShellSection = 'home' | 'dashboard' | 'settings';
const sections = [
  { id: 'home', label: 'Inicio', Icon: Home },
  { id: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { id: 'settings', label: 'Preferencias', Icon: Settings },
] as const;

export interface AppShellProps {
  section: ShellSection;
  onNavigate: (section: ShellSection) => void;
  children: ReactNode;
  announcement?: string;
}

/** Estructura controlada. El host decide rutas, contenido y sesión. */
export function AppShell({ section, onNavigate, children, announcement = '' }: AppShellProps) {
  const uid = useId();
  const main = useRef<HTMLElement>(null);
  const mobileNavigation = useRef<HTMLDialogElement>(null);
  const previousSection = useRef(section);
  const [query, setQuery] = useState('');
  const [notifications, setNotifications] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const matches = sections.filter(item => item.label.toLocaleLowerCase('es').includes(query.trim().toLocaleLowerCase('es')));
  const current = sections.find(item => item.id === section)!;

  useEffect(() => {
    const dialog = mobileNavigation.current;
    if (!mobileOpen || !dialog) return;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, [mobileOpen]);
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 901px)');
    const closeOnDesktop = () => { if (desktop.matches) setMobileOpen(false); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);
  useEffect(() => {
    if (previousSection.current !== section) {
      previousSection.current = section;
      main.current?.focus({ preventScroll: true });
    }
  }, [section]);
  function navigate(next: ShellSection) {
    setQuery(''); setNotifications(false); setMobileOpen(false); onNavigate(next);
    if (next === section) main.current?.focus({ preventScroll: true });
  }
  function sidebar(mobile = false) {
    const hideLabels = collapsed && !mobile;
    return <>
      <div className="pattern-shell-sidebar-header">
        <div className="pattern-shell-brand-row">
          <button type="button" className="pattern-shell-brand" aria-label="Ir al inicio de Avila" onClick={() => navigate('home')}>
            <span className="pattern-shell-brand-icon"><img src="./avila-symbol.svg" alt="" width="34" height="25" /></span>
            <span className="pattern-shell-label pattern-shell-expanded-content" aria-hidden={hideLabels}><strong>Avila</strong><span>Workspace</span></span>
          </button>
          {mobile && <IconButton size="S" variant="Tertiary" icon="X" aria-label="Cerrar navegación" onClick={() => setMobileOpen(false)} />}
        </div>
        {!mobile && <div className="pattern-shell-desktop-toggle"><IconButton size="S" variant="Tertiary" icon="Menu" aria-label={collapsed ? 'Expandir navegación' : 'Contraer navegación'} aria-controls={`${uid}-desktop-navigation`} aria-expanded={!collapsed} onClick={() => setCollapsed(value => !value)} /></div>}
      </div>
      <div className="pattern-shell-sidebar-content">
        <div className="pattern-shell-navigation">
          <div className="pattern-shell-nav-group">
            <div className="pattern-shell-group-heading"><p className="pattern-shell-group-title pattern-shell-expanded-content" aria-hidden={hideLabels}>Espacio de trabajo</p><Divider className="pattern-shell-group-divider" aria-hidden="true" /></div>
            <nav className="pattern-shell-nav" aria-label={mobile ? 'Navegación móvil' : 'Navegación principal'}>
              {sections.filter(item => item.id !== 'settings').map(({ id, label, Icon }) => <button key={id} type="button" aria-label={label} title={hideLabels ? label : undefined} aria-current={section === id ? 'page' : undefined} onClick={() => navigate(id)}><Icon size={20} aria-hidden="true" /><span className="pattern-shell-expanded-content" aria-hidden={hideLabels}>{label}</span></button>)}
            </nav>
          </div>
          <div className="pattern-shell-nav-group">
            <div className="pattern-shell-group-heading"><p className="pattern-shell-group-title pattern-shell-expanded-content" aria-hidden={hideLabels}>Administración</p><Divider className="pattern-shell-group-divider" aria-hidden="true" /></div>
            <nav className="pattern-shell-nav" aria-label={mobile ? 'Administración móvil' : 'Administración del espacio'}>
              <button type="button" aria-label="Preferencias" title={hideLabels ? 'Preferencias' : undefined} aria-current={section === 'settings' ? 'page' : undefined} onClick={() => navigate('settings')}><Settings size={20} aria-hidden="true" /><span className="pattern-shell-expanded-content" aria-hidden={hideLabels}>Preferencias</span></button>
            </nav>
          </div>
        </div>
      </div>
      <div className="pattern-shell-footer">
        <button type="button" className="pattern-shell-account" aria-label="Abrir preferencias de Samus Aran" title={hideLabels ? 'Samus Aran · Mi cuenta' : undefined} onClick={() => navigate('settings')}>
          <Avatar size="S" initials="SA" aria-hidden="true" />
          <span className="pattern-shell-expanded-content pattern-shell-label-row" aria-hidden={hideLabels}>
            <span className="pattern-shell-label"><strong>Samus Aran</strong><span>Mi cuenta</span></span>
            <ChevronRight size={16} aria-hidden="true" />
          </span>
        </button>
      </div>
    </>;
  }
  return <div className="pattern-shell" data-collapsed={collapsed || undefined} onKeyDown={event => { if (event.key === 'Escape') setQuery(''); }}>
    <a className="pattern-shell-skip" href={`#${uid}-main`}>Saltar al contenido</a>
    <aside className="pattern-shell-sidebar" data-state={collapsed ? 'collapsed' : 'expanded'} id={`${uid}-desktop-navigation`} aria-label="Navegación del espacio"><div className="pattern-shell-sidebar-frame">{sidebar()}</div></aside>
    <dialog className="pattern-shell-mobile-dialog" ref={mobileNavigation} id={`${uid}-mobile-navigation`} aria-label="Navegación del espacio" onCancel={event => { event.preventDefault(); setMobileOpen(false); }} onClick={event => { if (event.target === event.currentTarget) setMobileOpen(false); }}>
      <div className="pattern-shell-mobile-content">{sidebar(true)}</div>
    </dialog>
    <div className="pattern-shell-body">
      <header className="pattern-shell-toolbar">
        <div className="pattern-shell-mobile-toggle"><IconButton size="S" variant="Tertiary" icon="Menu" aria-label="Abrir navegación" aria-haspopup="dialog" aria-expanded={mobileOpen} aria-controls={`${uid}-mobile-navigation`} onClick={() => setMobileOpen(true)} /></div>
        <Breadcrumb className="pattern-shell-breadcrumb" items={[{ label: 'Equipo de diseño', href: '#home', onClick: event => { event.preventDefault(); navigate('home'); } }, { label: current.label, isActive: true, 'aria-current': 'page' }]} />
        <div className="pattern-shell-tools">
          <form role="search" aria-label="Buscar secciones" onSubmit={event => { event.preventDefault(); if (matches[0]) navigate(matches[0].id); }}>
            <SearchInput size="M" aria-label="Buscar una sección" label="Buscar una sección…" value={query} onChange={event => setQuery(event.target.value)} onClear={() => setQuery('')} aria-controls={query.trim() ? `${uid}-results` : undefined} />
            {query.trim() && <div className="pattern-shell-search-results" id={`${uid}-results`}><p role="status">{matches.length ? 'Ir a una sección' : 'No encontramos secciones'}</p><ul>{matches.map(({ id, label, Icon }) => <li key={id}><button type="button" onClick={() => navigate(id)}><Icon size={18} aria-hidden="true" />{label}</button></li>)}</ul></div>}
          </form>
          <ShellNotifications open={notifications} onOpenChange={open => { setNotifications(open); if (open) setQuery(''); }} onViewActivity={() => navigate('dashboard')} />
        </div>
      </header>
      <p role="status" className="sr-only">{announcement}</p>
      <main className="pattern-shell-content" ref={main} id={`${uid}-main`} tabIndex={-1} aria-labelledby={`${uid}-page-title`}><h1 className="sr-only" id={`${uid}-page-title`}>{current.label}</h1>{children}</main>
    </div>
  </div>;
}

function WorkspaceSettings() {
  const [updates, setUpdates] = useState(true);
  const [saved, setSaved] = useState(false);
  const titleId = useId();
  return <form className="pattern-shell-settings pattern-surface pattern-stack" aria-labelledby={titleId} onSubmit={event => { event.preventDefault(); setSaved(true); }}>
    <div><p className="pattern-kicker">Tu cuenta</p><h2 id={titleId}>Un espacio a tu manera</h2><p className="pattern-lead">Actualiza tu nombre y elige qué novedades quieres recibir.</p></div>
    <TextInput label="Nombre" name="name" defaultValue="Samus Aran" required onChange={() => setSaved(false)} />
    <Switch label="Recibir novedades del equipo" isActive={updates} onToggle={value => { setUpdates(value); setSaved(false); }} />
    <div className="pattern-shell-form-actions"><Button type="submit" size="M" label="Guardar preferencias" /></div><p role="status" className={saved ? 'pattern-lead' : 'sr-only'}>{saved ? 'Preferencias actualizadas en este espacio.' : ''}</p>
  </form>;
}

export function AppShellPattern({ initialSection = 'home' }: { initialSection?: ShellSection }) {
  const [section, setSection] = useState<ShellSection>(initialSection);
  const [announcement, setAnnouncement] = useState('');
  return <AppShell section={section} onNavigate={next => { setSection(next); setAnnouncement(''); }} announcement={announcement}>
    {section === 'home' && <HomePattern embedded onOpenProject={() => { setSection('dashboard'); setAnnouncement('Consulta los proyectos en el dashboard.'); }} />}
    {section === 'dashboard' && <DashboardPattern embedded />}
    {section === 'settings' && <WorkspaceSettings />}
  </AppShell>;
}
