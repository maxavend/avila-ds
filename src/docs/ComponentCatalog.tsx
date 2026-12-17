import { useId, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { catalogEntries, catalogGroups, type CatalogGroup } from './catalogData';
import { formatComponentName } from './componentLabels';
import { CatalogPreview } from './CatalogPreview';

const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f\s]/g, '').toLowerCase();
const groupDescriptions: Record<CatalogGroup, string> = {
  Actions: 'Botones para ejecutar acciones o seleccionar opciones.',
  'Data Display': 'Texto, imágenes, identidades y etiquetas.',
  Feedback: 'Indicadores de carga y mensajes sobre lo que pasó.',
  Forms: 'Campos y controles para completar formularios.',
  Navigation: 'Controles para cambiar de página, sección o panel.',
};

export function ComponentCatalog() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CatalogGroup | 'All'>('All');
  const uid = useId();
  const matches = catalogEntries.filter(entry => (category === 'All' || entry.group === category)
    && normalize(`${entry.name} ${entry.group} ${entry.description}`).includes(normalize(query)));
  return <div className="avila-catalog sb-unstyled">
    <div className="avila-catalog-tools">
      <div className="avila-catalog-search"><Search size={18} aria-hidden="true" />
        <label className="avila-catalog-sr" htmlFor={`${uid}-search`}>Buscar componentes</label>
        <input id={`${uid}-search`} type="search" placeholder="Buscar componentes…" value={query} onChange={event => setQuery(event.target.value)} />
        {query && <button type="button" aria-label="Limpiar búsqueda" onClick={() => setQuery('')}><X size={16} aria-hidden="true" /></button>}
      </div>
      <span role="status" aria-live="polite" className="avila-catalog-count">{matches.length} {matches.length === 1 ? 'componente' : 'componentes'}</span>
    </div>
    <div className="avila-catalog-filters" role="group" aria-label="Filtrar por categoría">
      {(['All', ...catalogGroups] as const).map(group => <button key={group} type="button" aria-pressed={category === group} onClick={() => setCategory(group)}>{group}</button>)}
    </div>
    {catalogGroups.map(group => {
      const entries = matches.filter(entry => entry.group === group);
      if (!entries.length) return null;
      return <section key={group} className="avila-catalog-section" aria-labelledby={`${uid}-${group.replaceAll(' ', '-')}`}>
        <div className="avila-catalog-section-heading"><h2 id={`${uid}-${group.replaceAll(' ', '-')}`}>{group}</h2><span>{entries.length}</span></div>
        <p className="avila-catalog-description">{groupDescriptions[group]}</p>
        <div className="avila-catalog-grid">{entries.map(entry => <a key={entry.name} className="avila-catalog-card" href={entry.href} target="_top" aria-labelledby={`${uid}-${entry.name}`}>
          <div className="avila-catalog-preview"><CatalogPreview name={entry.name} /></div>
          <div className="avila-catalog-card-copy"><div className="avila-catalog-card-title"><h3 id={`${uid}-${entry.name}`}>{formatComponentName(entry.name)}</h3><ArrowUpRight size={18} aria-hidden="true" /></div><p>{entry.description}</p></div>
        </a>)}</div>
      </section>;
    })}
    {!matches.length && <div className="avila-catalog-empty"><Search size={28} aria-hidden="true" /><h2>No encontramos componentes</h2><p>Prueba otro nombre o explora todas las categorías.</p><button type="button" onClick={() => { setQuery(''); setCategory('All'); }}>Restablecer filtros</button></div>}
  </div>;
}
