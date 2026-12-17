import '../patterns.css';
import './home.css';
import { BrandArtwork } from '../BrandArtwork';
import { useId, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Folder, FolderPlus, Star, Users } from 'lucide-react';
import { Avatar, Badge, Button, Divider, IconToggleButton, SearchInput, TextInput, ToggleButton } from '../../components';

export interface HomePatternProps {
  /** Comienza sin proyectos ni actividad. Los accesos de creación siguen disponibles. */
  empty?: boolean;
  /** Usa un encabezado h2 y deja el padding exterior al AppShell al integrarse bajo su h1. */
  embedded?: boolean;
  /** Se notifica después de actualizar la vista rápida local de un proyecto. */
  onOpenProject?: (id: string) => void;
}

type Project = {
  id: string;
  name: string;
  description: string;
  status: 'En curso' | 'En revisión' | 'Borrador';
  favorite: boolean;
  updated: string;
};

const INITIAL_PROJECTS: Project[] = [
  { id: 'plataforma', name: 'Plataforma Ávila', description: 'Una experiencia compartida para todo el equipo.', status: 'En curso', favorite: true, updated: 'Hace 10 minutos' },
  { id: 'biblioteca', name: 'Biblioteca de componentes', description: 'Las piezas que dan forma a nuestro producto.', status: 'En revisión', favorite: false, updated: 'Hace 1 hora' },
  { id: 'sitio', name: 'Sitio de marca', description: 'Un nuevo espacio para contar lo que hacemos.', status: 'Borrador', favorite: false, updated: 'Ayer' },
];

const INITIAL_ACTIVITY = [
  { id: 'review', text: 'Samus solicitó una revisión', context: 'Biblioteca de componentes', time: 'Hace 1 hora', initials: 'SA' },
  { id: 'update', text: 'Diego actualizó un proyecto', context: 'Plataforma Ávila', time: 'Hace 2 horas', initials: 'DR' },
  { id: 'created', text: 'Creaste un nuevo proyecto', context: 'Sitio de marca', time: 'Ayer', initials: 'TÚ' },
];

/** Inicio de un espacio de trabajo. Todos los cambios de la muestra viven en esta instancia. */
export function HomePattern({ empty = false, embedded = false, onOpenProject }: HomePatternProps) {
  const PageHeading = embedded ? 'h2' : 'h1';
  const SectionHeading = embedded ? 'h3' : 'h2';
  const ItemHeading = embedded ? 'h4' : 'h3';
  const id = useId();
  const activityTitle = useRef<HTMLHeadingElement>(null);
  const inviteEmail = useRef<HTMLInputElement>(null);
  const favoriteFilter = useRef<HTMLButtonElement>(null);
  const nextId = useRef(1);
  const [projects, setProjects] = useState<Project[]>(() => empty ? [] : INITIAL_PROJECTS.map(project => ({ ...project })));
  const [activity, setActivity] = useState(() => empty ? [] : INITIAL_ACTIVITY);
  const [query, setQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [inviting, setInviting] = useState(false);
  const [inviteCount, setInviteCount] = useState(0);
  const [message, setMessage] = useState('');

  const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es');
  const visibleProjects = projects.filter(project => (
    (!onlyFavorites || project.favorite)
    && normalize(`${project.name} ${project.description}`).includes(normalize(query.trim()))
  ));
  const selectedProject = projects.find(project => project.id === selectedId);
  const favoriteCount = projects.filter(project => project.favorite).length;

  function addActivity(text: string, context: string) {
    const activityId = nextId.current++;
    setActivity(current => [{ id: `local-${activityId}`, text, context, time: 'Ahora', initials: 'TÚ' }, ...current].slice(0, 5));
  }

  function createProject(imported = false) {
    const projectNumber = nextId.current++;
    const name = imported ? `Proyecto importado ${projectNumber}` : `Nuevo proyecto ${projectNumber}`;
    const project: Project = {
      id: `project-${projectNumber}`, name,
      description: imported ? 'Contenido de ejemplo listo para organizar.' : 'Un espacio listo para tu próxima idea.',
      status: 'Borrador', favorite: false, updated: 'Ahora',
    };
    setProjects(current => [project, ...current]);
    setQuery('');
    setOnlyFavorites(false);
    setSelectedId(project.id);
    addActivity(imported ? 'Importaste un proyecto de ejemplo' : 'Creaste un nuevo proyecto', name);
    setMessage(`${name} ${imported ? 'importado' : 'creado'}. Ya está disponible en proyectos recientes.`);
  }

  function openProject(project: Project) {
    setSelectedId(project.id);
    setMessage(`Vista rápida de ${project.name} actualizada.`);
    onOpenProject?.(project.id);
  }

  function toggleFavorite(project: Project) {
    setProjects(current => current.map(item => item.id === project.id ? { ...item, favorite: !item.favorite } : item));
    if (onlyFavorites && project.favorite) favoriteFilter.current?.focus();
    setMessage(`${project.name}: ${project.favorite ? 'retirado de' : 'añadido a'} favoritos.`);
  }

  function inviteMember(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get('email') ?? '').trim();
    setInviteCount(current => current + 1);
    addActivity('Preparaste una invitación', email);
    setMessage(`Invitación de ejemplo preparada para ${email}.`);
    event.currentTarget.reset();
    inviteEmail.current?.focus();
  }

  return (
    <section aria-labelledby={`${id}-title`} className={`home-bento-root${embedded ? ' home-bento-root--embedded' : ''}`}>
      <header className="home-bento-header">
        <div className="home-bento-header-copy">
          <p className="pattern-kicker">Espacio de trabajo</p>
          <PageHeading id={`${id}-title`} className="home-bento-title">Todo listo para crear, Samus</PageHeading>
          <p className="pattern-lead">Retoma tus proyectos, reúne a tu equipo y haz espacio para la próxima idea.</p>
        </div>
        <Button type="button" size="M" label="Nuevo proyecto" leftIcon="Plus" onClick={() => createProject()} className="home-bento-create" />
      </header>

      <dl className="home-bento-metrics">
        {[
          { label: 'Proyectos en tu espacio', value: projects.length, icon: <Folder size={20} aria-hidden="true" /> },
          { label: 'Proyectos favoritos', value: favoriteCount, icon: <Star size={20} aria-hidden="true" /> },
          { label: 'Invitaciones preparadas', value: inviteCount, icon: <Users size={20} aria-hidden="true" /> },
        ].map(metric => (
          <div key={metric.label} className="home-bento-card home-bento-metric">
            <span className="home-bento-accent-icon">{metric.icon}</span>
            <div className="home-bento-metric-copy">
              <dt className="text-body-small text-neutral-text-soft">{metric.label}</dt>
              <dd className="mt-extra-small text-headline-h3 font-semibold text-neutral-text-headline">{metric.value}</dd>
            </div>
          </div>
        ))}
      </dl>

      <div className="home-bento-grid">
        <section aria-labelledby={`${id}-projects`} className="home-bento-card home-bento-projects">
          <div className="home-bento-panel-header">
            <div>
              <SectionHeading id={`${id}-projects`} className="text-headline-h3 font-semibold text-neutral-text-headline">Proyectos recientes</SectionHeading>
              <p className="mt-extra-small text-body-small text-neutral-text-soft">Tus ideas, en un solo lugar.</p>
            </div>
            <ToggleButton ref={favoriteFilter} type="button" size="S" label="Solo favoritos" icon={<Star size={16} aria-hidden="true" />} isActive={onlyFavorites} aria-pressed={onlyFavorites} onClick={() => setOnlyFavorites(current => !current)} />
          </div>
          <div className="home-bento-search">
            <label htmlFor={`${id}-search`} className="mb-small block text-body-small font-medium text-neutral-text-headline">Buscar proyectos</label>
            <SearchInput id={`${id}-search`} size="M" label="Busca por nombre o descripción" value={query} onChange={event => setQuery(event.target.value)} onClear={() => setQuery('')} aria-describedby={`${id}-results`} />
            <p id={`${id}-results`} role="status" className="mt-small text-body-caption text-neutral-text-soft">{visibleProjects.length} {visibleProjects.length === 1 ? 'proyecto disponible' : 'proyectos disponibles'}</p>
          </div>
          {visibleProjects.length > 0 ? (
            <ul className="home-bento-project-list">
              {visibleProjects.map(project => (
                <li key={project.id}>
                  <article aria-labelledby={`${id}-${project.id}-name`} className="home-bento-project">
                    <span className="home-bento-accent-icon home-bento-project-icon"><Folder size={22} aria-hidden="true" /></span>
                    <div className="home-bento-project-copy">
                      <ItemHeading id={`${id}-${project.id}-name`} className="text-body-base font-semibold text-neutral-text-headline">{project.name}</ItemHeading>
                      <p className="mt-extra-small text-body-small text-neutral-text-soft">{project.description}</p>
                      <p className="mt-small text-body-caption text-neutral-text-soft">{project.updated}</p>
                    </div>
                    <div className="home-bento-project-status"><Badge label={project.status} variant={project.status === 'En revisión' ? 'Warning' : project.status === 'En curso' ? 'Success' : 'Neutral'} isSoft role="note" /></div>
                    <div className="home-bento-project-actions">
                      <IconToggleButton icon={<Star size={16} aria-hidden="true" />} size="S" variant="Secondary" isActive={project.favorite} aria-label={`Favorito: ${project.name}`} onClick={() => toggleFavorite(project)} className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-effect-focus" />
                      <Button type="button" size="S" variant="Tertiary" label="Abrir" rightIcon="ArrowUpRight" aria-label={`Abrir ${project.name}`} onClick={() => openProject(project)} />
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            <div className="home-bento-empty">
              <FolderPlus className="mx-auto text-primary-text-default" size={32} aria-hidden="true" />
              <ItemHeading className="mt-base text-body-base font-semibold text-neutral-text-headline">{projects.length === 0 ? 'Tu próximo proyecto empieza aquí' : 'No encontramos proyectos'}</ItemHeading>
              <p className="mt-small text-body-small text-neutral-text-soft">{projects.length === 0 ? 'Crea un proyecto para reunir tus ideas y empezar a trabajar con tu equipo.' : 'Prueba otro nombre o elimina los filtros para ver todos tus proyectos.'}</p>
              <div className="home-bento-empty-action">{projects.length === 0 ? <Button type="button" size="M" label="Crear mi primer proyecto" leftIcon="Plus" onClick={() => createProject()} /> : <Button type="button" size="M" variant="Secondary" label="Limpiar filtros" onClick={() => { setQuery(''); setOnlyFavorites(false); }} />}</div>
            </div>
          )}
        </section>

        <section aria-labelledby={`${id}-shortcuts`} className="home-bento-card home-bento-actions">
          <SectionHeading id={`${id}-shortcuts`} className="text-body-base font-semibold text-neutral-text-headline">Hazlo en un momento</SectionHeading>
          <p className="mt-small text-body-small text-neutral-text-soft">Lo que necesitas para seguir avanzando.</p>
          <div className="home-bento-shortcuts">
            <Button type="button" size="M" variant="Tertiary" leftIcon="Upload" label="Importar proyecto" aria-label="Importar un proyecto de ejemplo" className="w-full justify-start" onClick={() => createProject(true)} />
            <Button type="button" size="M" variant="Tertiary" leftIcon="Users" label="Invitar al equipo" aria-label="Preparar una invitación al equipo" className="w-full justify-start" onClick={() => { setInviting(true); setMessage('Formulario de invitación disponible debajo de los accesos rápidos.'); }} />
            <Button type="button" size="M" variant="Tertiary" leftIcon="Clock3" label="Ver actividad" className="w-full justify-start" onClick={() => activityTitle.current?.focus()} />
          </div>
          {inviting && (
            <form aria-labelledby={`${id}-invite-title`} onSubmit={inviteMember} className="home-bento-invite">
              <ItemHeading id={`${id}-invite-title`} className="text-body-small font-semibold text-neutral-text-headline">Invita a alguien a crear contigo</ItemHeading>
              <TextInput ref={inviteEmail} size="M" name="email" type="email" label="Correo del equipo" required />
              <p className="text-body-caption text-neutral-text-soft">La invitación se prepara solo en esta vista de ejemplo.</p>
              <div className="home-bento-form-action"><Button type="submit" size="S" label="Preparar invitación" variant="Secondary" /></div>
            </form>
          )}
        </section>

        <section aria-labelledby={`${id}-activity`} className="home-bento-card home-bento-activity">
          <SectionHeading ref={activityTitle} id={`${id}-activity`} tabIndex={-1} className="rounded-small text-body-base font-semibold text-neutral-text-headline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-effect-focus">Lo último en tu espacio</SectionHeading>
          {activity.length > 0 ? (
            <ul className="home-bento-activity-list">
              {activity.map((item, index) => (
                <li key={item.id}>
                  <div className="home-bento-activity-entry">
                    <Avatar size="S" initials={item.initials} aria-hidden="true" />
                    <div className="home-bento-activity-copy">
                      <p className="home-bento-activity-context">{item.time}</p>
                      <p className="home-bento-activity-title">{item.text}</p>
                      <p className="home-bento-activity-context">{item.context}</p>
                    </div>
                  </div>
                  {index < activity.length - 1 && <Divider aria-hidden="true" />}
                </li>
              ))}
            </ul>
          ) : <p className="mt-base text-body-small text-neutral-text-soft">Aquí aparecerán tus primeros movimientos. Crea un proyecto para empezar.</p>}
        </section>

        <section aria-labelledby={`${id}-preview`} className="home-bento-preview pattern-home-preview">
          <BrandArtwork tone="deep" />
          <div className="pattern-home-preview-copy">
            <div className="flex items-center gap-small"><ArrowUpRight size={18} aria-hidden="true" /><SectionHeading id={`${id}-preview`} className="text-body-base font-semibold">Vista rápida</SectionHeading></div>
            {selectedProject ? <><ItemHeading className="mt-medium text-headline-h3 font-semibold">{selectedProject.name}</ItemHeading><p className="mt-small text-body-small">{selectedProject.description}</p><p className="mt-medium text-body-small">Estado: {selectedProject.status}. {selectedProject.favorite ? 'Guardado en favoritos.' : 'Puedes guardarlo en favoritos para encontrarlo más rápido.'}</p></> : <p className="mt-medium text-body-small">Abre un proyecto para consultar su resumen sin salir de tu espacio de trabajo.</p>}
          </div>
        </section>
      </div>
      <p role="status" aria-atomic="true" className="home-bento-feedback text-body-small text-success-text-default">{message}</p>
    </section>
  );
}
