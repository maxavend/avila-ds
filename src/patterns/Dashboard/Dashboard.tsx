import { useId, useRef, useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Activity, CircleCheck, Clock3, Layers3, SearchX } from 'lucide-react';
import {
  Avatar, Badge, Button, Chip, Divider, IconButton, ItemList, SearchInput, SelectInput, Spinner, Toast,
  type BadgeVariant, type SelectInputSearchOption,
} from '../../components';
import '../patterns.css';
import './dashboard.css';
import { BrandArtwork } from '../BrandArtwork';

export type DashboardProjectStatus = 'active' | 'review' | 'done';

export interface DashboardProject {
  id: string;
  name: string;
  description: string;
  owner: { name: string; initials: string };
  status: DashboardProjectStatus;
  /** Progreso porcentual entre 0 y 100. */
  progress: number;
  /** Fecha de entrega en formato YYYY-MM-DD. */
  dueDate: string;
}

export interface DashboardPatternProps {
  /** Sustituye el conjunto demostrativo. Un array vacío activa el estado Empty. */
  projects?: readonly DashboardProject[];
  /** Muestra una carga explícita; no ejecuta consultas ni simula solicitudes. */
  loading?: boolean;
  /** Usa h2 y evita el marco de página al incluirse dentro de App Shell. */
  embedded?: boolean;
}

/** Conjunto local de demostración, sin datos de una cuenta real. */
export const dashboardDemoProjects: readonly DashboardProject[] = [
  { id: 'AVL-101', name: 'Portal de clientes', description: 'Un espacio para consultar solicitudes y dar seguimiento a cada entrega.', owner: { name: 'Andrea Molina', initials: 'AM' }, status: 'active', progress: 72, dueDate: '2026-11-06' },
  { id: 'AVL-102', name: 'Experiencia de registro', description: 'Simplificar el acceso y acompañar los primeros pasos de cada persona.', owner: { name: 'Tomás Rivera', initials: 'TR' }, status: 'review', progress: 90, dueDate: '2026-11-03' },
  { id: 'AVL-103', name: 'Centro de notificaciones', description: 'Reunir mensajes y preferencias en un lugar fácil de consultar.', owner: { name: 'Sofía Torres', initials: 'ST' }, status: 'active', progress: 48, dueDate: '2026-11-12' },
  { id: 'AVL-104', name: 'Biblioteca de recursos', description: 'Organizar las guías y los recursos que necesita el equipo.', owner: { name: 'Andrea Molina', initials: 'AM' }, status: 'done', progress: 100, dueDate: '2026-10-23' },
  { id: 'AVL-105', name: 'Reportes de operación', description: 'Facilitar la lectura de los resultados y las decisiones del equipo.', owner: { name: 'Diego Castro', initials: 'DC' }, status: 'review', progress: 84, dueDate: '2026-11-05' },
];

const statusLabels: Record<DashboardProjectStatus, string> = {
  active: 'En curso', review: 'En revisión', done: 'Completado',
};
const statusVariants: Record<DashboardProjectStatus, BadgeVariant> = {
  active: 'Secondary', review: 'Warning', done: 'Success',
};
const statusOptions = [
  { value: 'all', label: 'Todos los estados' },
  { value: 'active', label: 'En curso' },
  { value: 'review', label: 'En revisión' },
  { value: 'done', label: 'Completado' },
] satisfies SelectInputSearchOption[];
const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es').trim();
const formatDate = (date: string) => new Intl.DateTimeFormat('es-CL', { day: 'numeric', month: 'short' }).format(new Date(`${date}T12:00:00`));
const safeProgress = (value: number) => Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;

function ProjectDialog({ project, reviewed, onReview }: {
  project: DashboardProject;
  reviewed: boolean;
  onReview: (project: DashboardProject) => void;
}) {
  const title = useRef<HTMLHeadingElement>(null);
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button type="button" variant="Tertiary" size="S" label="Ver proyecto" aria-label={`Ver proyecto ${project.name}`} />} />
      <Dialog.Portal>
        <Dialog.Backdrop className="dashboard-bento-dialog-backdrop" />
        <Dialog.Viewport className="dashboard-bento-dialog-viewport">
          <Dialog.Popup className="dashboard-bento-dialog" initialFocus={title}>
            <header className="dashboard-bento-dialog-header">
              <div>
                <p className="pattern-kicker">{project.id}</p>
                <Dialog.Title ref={title} tabIndex={-1} className="dashboard-bento-dialog-title">{project.name}</Dialog.Title>
              </div>
              <Dialog.Close render={<IconButton type="button" variant="Tertiary" size="S" icon="X" aria-label="Cerrar detalle del proyecto" />} />
            </header>
            <Dialog.Description className="dashboard-bento-dialog-description">{project.description}</Dialog.Description>
            <Divider />
            <dl className="dashboard-bento-project-facts">
              <div><dt>Estado</dt><dd><Badge label={statusLabels[project.status]} variant={statusVariants[project.status]} isSoft role="img" aria-label={statusLabels[project.status]} /></dd></div>
              <div><dt>Responsable</dt><dd className="pattern-inline"><Avatar size="S" initials={project.owner.initials} aria-hidden="true" /><span>{project.owner.name}</span></dd></div>
              <div><dt>Progreso</dt><dd>{safeProgress(project.progress)}%</dd></div>
              <div><dt>Entrega</dt><dd><time dateTime={project.dueDate}>{formatDate(project.dueDate)}</time></dd></div>
            </dl>
            <div className="dashboard-bento-review-note">
              <p className="text-body-small text-neutral-text-soft">La revisión es una marca local de consulta; no modifica el estado del proyecto.</p>
              <p role="status" className="dashboard-bento-review-status">{reviewed ? 'Revisión registrada en esta sesión.' : ''}</p>
            </div>
            <footer className="dashboard-bento-dialog-actions">
              <Dialog.Close render={<Button type="button" variant="Secondary" size="M" label="Cerrar" />} />
              <Button type="button" variant="Primary" size="M" label={reviewed ? 'Revisión registrada' : 'Marcar como revisado'} aria-disabled={reviewed} onClick={() => { if (!reviewed) onReview(project); }} />
            </footer>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** Dashboard bento: la distribución responde al contenedor, incluso dentro de App Shell. */
export function DashboardPattern({ projects = dashboardDemoProjects, loading = false, embedded = false }: DashboardPatternProps) {
  const uid = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<SelectInputSearchOption>(statusOptions[0]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [reviewed, setReviewed] = useState<ReadonlySet<string>>(() => new Set());
  const Heading = embedded ? 'h2' : 'h1';
  const SectionHeading = embedded ? 'h3' : 'h2';
  const DetailHeading = embedded ? 'h4' : 'h3';
  const textQuery = normalize(query);
  const hasFilters = Boolean(textQuery) || status.value !== 'all';
  const filtered = projects.filter(project => (
    (status.value === 'all' || project.status === status.value)
    && (!textQuery || normalize(`${project.name} ${project.id} ${project.owner.name}`).includes(textQuery))
  ));
  const average = filtered.length ? Math.round(filtered.reduce((total, project) => total + safeProgress(project.progress), 0) / filtered.length) : 0;
  const owners = Array.from(new Map(filtered.map(project => [project.owner.name, project.owner])).values());
  const reviewCount = filtered.filter(project => project.status === 'review').length;
  const pendingReviewCount = filtered.filter(project => project.status === 'review' && !reviewed.has(project.id)).length;
  const reviewedCount = filtered.filter(project => reviewed.has(project.id)).length;
  const activeCount = filtered.filter(project => project.status === 'active').length;
  const completedCount = filtered.filter(project => project.status === 'done').length;
  const nextDelivery = filtered.filter(project => project.status !== 'done').reduce<DashboardProject | undefined>((nearest, project) => !nearest || project.dueDate < nearest.dueDate ? project : nearest, undefined);
  const metrics = [
    { label: 'Proyectos visibles', value: String(filtered.length), note: `de ${projects.length} en el espacio`, Icon: Layers3 },
    { label: 'En curso', value: String(activeCount), note: 'avanzando con el equipo', Icon: Activity },
    { label: 'En revisión', value: String(reviewCount), note: 'pendientes de aprobación', Icon: Clock3 },
    { label: 'Progreso promedio', value: `${average}%`, note: 'de los proyectos visibles', Icon: CircleCheck },
  ];
  function resetFilters() {
    setQuery(''); setStatus(statusOptions[0]); setFilterOpen(false); setNotice('');
  }
  function markReviewed(project: DashboardProject) {
    setReviewed(previous => new Set([...previous, project.id]));
    setNotice(`Revisión de ${project.name} registrada.`);
  }

  return (
    <section aria-labelledby={`${uid}-title`} aria-busy={loading} className={embedded ? 'pattern-dashboard dashboard-bento pattern-stack' : 'pattern-dashboard dashboard-bento pattern-page pattern-stack'}>
      <header className="pattern-dashboard-header flex flex-col gap-base sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="pattern-kicker">Workspace / Overview</p>
          <Heading ref={headingRef} tabIndex={-1} id={`${uid}-title`} className="pattern-title">Resumen de operaciones</Heading>
          <p className="pattern-lead">Una mirada a los proyectos, las prioridades y las personas que los hacen avanzar.</p>
        </div>
        <Chip label="Datos de demostración" variant="Soft" color="Info" size="M" className="self-start" />
      </header>

      {loading ? (
        <div role="status" className="pattern-surface flex flex-col items-center gap-medium p-12 text-center">
          <Spinner size="L" aria-hidden="true" role="presentation" />
          <p className="font-medium text-neutral-text-headline">Cargando el resumen</p>
          <p className="text-body-small text-neutral-text-soft">Los indicadores estarán disponibles cuando finalice la carga.</p>
        </div>
      ) : (
        <>
          <section aria-label="Filtrar proyectos" className="pattern-surface p-base sm:p-large">
            <div className="pattern-dashboard-filters grid items-end gap-base">
              <div className="pattern-dashboard-search-field min-w-0">
                <label htmlFor={`${uid}-search`} className="block font-medium text-neutral-text-headline">Buscar proyectos</label>
                <SearchInput id={`${uid}-search`} size="M" label="Nombre, código o responsable" value={query}
                  onChange={event => setQuery(event.target.value)} onClear={() => setQuery('')} />
              </div>
              <SelectInput size="M" label="Estado del proyecto" searchable options={statusOptions}
                searchPlaceholder="Buscar estado del proyecto" placeholder="Todos los estados"
                value={status.label} isOpen={filterOpen} onOpenChange={setFilterOpen}
                onOptionSelect={option => setStatus(option)} />
            </div>
            <div className="mt-base flex flex-wrap items-center gap-medium">
              <p aria-live="polite" aria-atomic="true" className="mr-auto text-body-small text-neutral-text-soft">{filtered.length} de {projects.length} proyectos</p>
              {textQuery && <Chip label={`Búsqueda: ${query.trim()}`} variant="Soft" color="Neutral" size="M" className="max-w-full" isClosable onClose={() => setQuery('')} />}
              {status.value !== 'all' && <Chip label={status.label} variant="Soft" color="Primary" size="M" isClosable onClose={() => setStatus(statusOptions[0])} />}
              {hasFilters && <Button type="button" size="S" variant="Tertiary" label="Limpiar filtros" onClick={resetFilters} />}
            </div>
          </section>

          <dl className="dashboard-bento-metrics" aria-label="Indicadores de los proyectos visibles">
            {metrics.map(({ label, value, note, Icon }) => (
              <div key={label} className="dashboard-bento-metric pattern-surface">
                <dt className="dashboard-bento-metric-label">{label}<span className="pattern-dashboard-metric-icon"><Icon size={20} aria-hidden="true" /></span></dt>
                <dd className="dashboard-bento-metric-value">{value}</dd>
                <dd className="dashboard-bento-metric-note">{note}</dd>
              </div>
            ))}
          </dl>

          <div className="dashboard-bento-grid">
            <section aria-labelledby={`${uid}-projects`} className="dashboard-bento-table-panel pattern-dashboard-table-panel pattern-surface">
              <header className="dashboard-bento-panel-header">
                <div><SectionHeading id={`${uid}-projects`} className="dashboard-bento-panel-title">Proyectos del equipo</SectionHeading><p className="dashboard-bento-panel-description">El estado y el avance de cada iniciativa.</p></div>
                <Badge label={String(filtered.length)} variant="Neutral" isSoft role="img" aria-label={`${filtered.length} proyectos visibles`} />
              </header>
              {filtered.length === 0 ? (
                <div className="dashboard-bento-empty">
                  <SearchX size={32} aria-hidden="true" className="text-neutral-text-soft" />
                  <DetailHeading className="text-body-base font-semibold text-neutral-text-headline">{hasFilters ? 'No encontramos coincidencias' : 'Todavía no hay proyectos'}</DetailHeading>
                  <p className="max-w-sm text-body-small text-neutral-text-soft">{hasFilters ? 'Prueba otro nombre o consulta todos los estados.' : 'Los proyectos de tu equipo aparecerán aquí.'}</p>
                  {hasFilters && <Button type="button" size="M" variant="Secondary" label="Ver todos los proyectos" onClick={resetFilters} />}
                </div>
              ) : (
                <div tabIndex={0} role="region" aria-label="Tabla de proyectos; desplázate horizontalmente si es necesario" className="dashboard-bento-table-scroll">
                  <table className="dashboard-bento-table">
                    <caption className="sr-only">Proyectos visibles según la búsqueda y el estado seleccionado</caption>
                    <thead className="pattern-dashboard-table-head"><tr>{['Proyecto', 'Estado', 'Avance', 'Entrega', 'Detalle'].map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
                    <tbody>{filtered.map(project => (
                      <tr key={project.id}>
                        <th scope="row" className="dashboard-bento-project-name"><span>{project.name}</span><small>{project.id} · {project.owner.name}</small></th>
                        <td><Badge label={statusLabels[project.status]} variant={statusVariants[project.status]} isSoft role="img" aria-label={statusLabels[project.status]} /></td>
                        <td className="dashboard-bento-table-progress">{safeProgress(project.progress)}%</td>
                        <td><time dateTime={project.dueDate}>{formatDate(project.dueDate)}</time></td>
                        <td><ProjectDialog project={project} reviewed={reviewed.has(project.id)} onReview={markReviewed} /></td>
                      </tr>
                    ))}</tbody>
                  </table>
                </div>
              )}
            </section>

            <section aria-labelledby={`${uid}-priorities`} className="dashboard-bento-priorities pattern-dashboard-detail">
              <BrandArtwork tone="deep" />
              <div className="pattern-dashboard-detail-copy">
                <p className="pattern-kicker">Prioridades del equipo</p>
                <SectionHeading id={`${uid}-priorities`} className="dashboard-bento-priorities-title">{reviewCount ? `${reviewCount} ${reviewCount === 1 ? 'proyecto en revisión' : 'proyectos en revisión'}` : filtered.length ? 'El equipo sigue avanzando' : 'Sin prioridades visibles'}</SectionHeading>
                <p className="dashboard-bento-priorities-description">{pendingReviewCount ? `${pendingReviewCount} ${pendingReviewCount === 1 ? 'pendiente de consultar' : 'pendientes de consultar'} en esta sesión.` : reviewCount ? 'Ya consultaste las revisiones visibles en esta sesión.' : filtered.length ? `${activeCount} ${activeCount === 1 ? 'proyecto en curso' : 'proyectos en curso'} y ${completedCount} ${completedCount === 1 ? 'completado' : 'completados'}.` : 'Ajusta los filtros para recuperar la visión del equipo.'}</p>
                {nextDelivery && <p className="dashboard-bento-next-delivery">Próxima entrega<br /><strong>{nextDelivery.name}</strong> · <time dateTime={nextDelivery.dueDate}>{formatDate(nextDelivery.dueDate)}</time></p>}
                <p className="dashboard-bento-priorities-caption">{owners.length} {owners.length === 1 ? 'persona a cargo' : 'personas a cargo'} · {reviewedCount} {reviewedCount === 1 ? 'proyecto consultado' : 'proyectos consultados'}</p>
                {reviewCount > 0 && status.value !== 'review' && <Button type="button" variant="Secondary" size="M" label="Ver en revisión" onClick={() => { setStatus(statusOptions[2]); setFilterOpen(false); }} />}
              </div>
            </section>

            <section aria-labelledby={`${uid}-team`} className="dashboard-bento-team pattern-surface">
              <SectionHeading id={`${uid}-team`} className="dashboard-bento-panel-title">Personas a cargo</SectionHeading>
              <p className="dashboard-bento-panel-description">Responsables de los proyectos visibles.</p>
              {owners.length ? <ul className="dashboard-bento-owner-list">{owners.map((owner, index) => {
                const count = filtered.filter(project => project.owner.name === owner.name).length;
                return <li key={owner.name}><ItemList title={owner.name} bodyText={`${count} ${count === 1 ? 'proyecto' : 'proyectos'}`} leadingItem={<Avatar size="S" initials={owner.initials} aria-hidden="true" />} trailingItem={false} hasDivider={false} className="cursor-default py-medium" />{index < owners.length - 1 && <Divider />}</li>;
              })}</ul> : <p className="mt-base text-body-small text-neutral-text-soft">No hay responsables para mostrar con esta selección.</p>}
            </section>
          </div>
        </>
      )}

      {notice && !loading && <div className="dashboard-bento-notice"><Toast color="Success" mainText={notice} supportingText="La marca solo se conserva mientras esta vista permanezca montada." primaryAction="" secondaryAction="" isClosable={false} className="max-w-none" /><Button type="button" variant="Tertiary" size="S" label="Cerrar mensaje" onClick={() => { setNotice(''); headingRef.current?.focus(); }} /></div>}
    </section>
  );
}
