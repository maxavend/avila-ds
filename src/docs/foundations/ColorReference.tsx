import { useId, useState } from 'react';
import { useFoundationMode } from './useFoundationMode';
import { SearchInput } from '../../components/Forms/SearchInput/SearchInput';
import { Button } from '../../components/Actions/Button/Button';
import { FoundationSelect } from './FoundationSelect';
import { colorCSS, modes, primitives, resolvedColor, resolveToken, semantic, semanticCSS, swatchText, variable } from './tokenData';
import type { ColorValue, Mode } from './tokenData';
import './foundations.css';

/** Transparency is intentionally demonstrated on white in every UI theme. */
function swatchBackground(value: ColorValue) {
  const css = colorCSS(value);
  return value.alpha < 1
    ? `linear-gradient(${css}, ${css}), var(--avila-primitive-color-neutral-white)`
    : css;
}

function useCopy() {
  const [message, setMessage] = useState('');
  async function copy(value: string) {
    try { await navigator.clipboard.writeText(value); setMessage(`Copiado: ${value}`); }
    catch { setMessage(`No se pudo copiar. Selecciona este valor: ${value}`); }
  }
  return { message, copy };
}
function ModeSelect({ mode, onChange }: { mode: Mode; onChange: (mode: Mode) => void }) {
  return <FoundationSelect label="Tema de la muestra" value={mode} options={modes.map(item => ({ value: item.id, label: item.label }))} onChange={value => onChange(value as Mode)} />;
}
export function PrimitivePalettes({ families = ['Valle', 'Blue', 'Green', 'Yellow', 'Orange', 'Red', 'Purple', 'Neutral', 'Slate', 'Transparent'], selectable = false }: { families?: string[]; selectable?: boolean }) {
  const { message, copy } = useCopy();
  const [palette, setPalette] = useState(families[0]);
  const shownFamilies = selectable ? [palette] : families;
  const groups = shownFamilies.flatMap(family => family === 'Transparent' ? ['Transparent/White', 'Transparent/Black'] : [family]);
  return <div className="foundation-reference sb-unstyled">
    {selectable && <div className="foundation-tools"><FoundationSelect label="Paleta" value={palette} options={families.map(value => ({ value, label: value }))} onChange={setPalette} /></div>}
    <p className="foundation-caption">Selecciona una muestra para copiar su valor HEX. Los colores transparentes se muestran sobre blanco.</p>
    <div className="foundation-palette-grid">
      {groups.map(family => <section className="foundation-palette" key={family} aria-label={`Paleta ${family.replaceAll('/', ' / ')}`}>
        <h3>{family.replaceAll('/', ' / ')}</h3>
        <div>{primitives.filter(token => token.path.startsWith(`Color/${family}/`))
          .sort((a, b) => {
            const whiteFirst = Number(b.path.endsWith('/White')) - Number(a.path.endsWith('/White'));
            if (whiteFirst) return whiteFirst;
            const left = Number(a.path.split('/').at(-1));
            const right = Number(b.path.split('/').at(-1));
            return Number.isFinite(left) && Number.isFinite(right) ? left - right : 0;
          })
          .map(token => {
          const value = token.value as ColorValue;
          const css = colorCSS(value);
          return <button key={token.path} type="button" className="foundation-swatch" style={{ background: swatchBackground(value), color: swatchText(value) }}
            aria-label={`Copiar ${css} de ${token.path}`} onClick={() => void copy(css)}>
            <span>{token.path.slice(`Color/${family}/`.length).replaceAll('/', ' / ')}</span><span>{css}</span>
          </button>;
        })}</div>
      </section>)}
    </div>
    <p className="foundation-copy-status" role="status">{message}</p>
  </div>;
}
export function SemanticColorExplorer() {
  const [mode, setMode] = useFoundationMode();
  const [family, setFamily] = useState('Primary');
  const [query, setQuery] = useState('');
  const { message, copy } = useCopy();
  const searchId = useId();
  const colors = semantic.filter(token => token.type === 'color');
  const families = [...new Set(colors.map(token => token.path.split('/')[1]))];
  const visible = colors.filter(token => token.path.startsWith(`Color/${family}/`) &&
    `${token.path} ${variable(token.path)} ${resolveToken(token.path, mode).source} ${resolvedColor(token.path, mode)}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="foundation-reference sb-unstyled">
    <div className="foundation-tools foundation-color-tools">
      <div className="foundation-component-field foundation-search-field">
        <label className="foundation-control-label" htmlFor={searchId}>Buscar tokens</label>
        <SearchInput id={searchId} size="M" aria-label="Buscar tokens" label="Nombre, variable, alias o HEX…"
          value={query} onChange={event => setQuery(event.target.value)} onClear={() => setQuery('')} />
      </div>
      <FoundationSelect label="Familia" value={family} options={families.map(value => ({ value, label: value }))} onChange={setFamily} />
      <ModeSelect mode={mode} onChange={setMode} />
    </div>
    <p className="foundation-caption" role="status">{visible.length} tokens de {family} · {modes.find(item => item.id === mode)!.label}</p>
    <p className="foundation-caption">Elige una familia para comparar sus roles. Pulsa una banda para copiar la variable CSS. Las transparencias se muestran sobre blanco.</p>
    <div className="foundation-palette-grid foundation-semantic-grid">
      {[...new Set(visible.map(token => token.path.split('/').slice(1, 3).join('/')))].map(group =>
        <section className="foundation-palette" key={group} aria-label={`Roles ${group.replaceAll('/', ' / ')}`}>
          <h3>{group.replaceAll('/', ' / ')}</h3>
          <div>{visible.filter(token => token.path.startsWith(`Color/${group}/`) || token.path === `Color/${group}`).map(token => {
            const value = resolveToken(token.path, mode).token.value as ColorValue;
            const css = colorCSS(value);
            return <button type="button" key={token.path} className="foundation-swatch" style={{ background: swatchBackground(value), color: swatchText(value) }}
              title={`${token.path} · ${resolveToken(token.path, mode).source} · var(${variable(token.path)})`}
              aria-label={`Copiar variable ${token.path}`} onClick={() => void copy(`var(${variable(token.path)})`)}>
              <span>{token.path.split('/').slice(3).join(' / ') || token.path.split('/').at(-1)}</span><span>{css}</span>
            </button>;
          })}</div>
        </section>)}
    </div>
    {!visible.length && <div className="foundation-empty"><p>No hay tokens con esos criterios.</p><span className="foundation-component-field"><Button size="M" label="Limpiar búsqueda" onClick={() => setQuery('')} /></span></div>}
    <p className="foundation-copy-status" role="status">{message.startsWith('Copiado:') ? 'Variable CSS copiada.' : message}</p>
  </div>;
}
