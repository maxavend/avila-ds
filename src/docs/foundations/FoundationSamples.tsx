import { useState } from 'react';
import { SelectInput } from '../../components/Forms/SelectInput/SelectInput';
import { TextInput } from '../../components/Forms/TextInput/TextInput';
import { Spinner } from '../../components/Feedback/Spinner/Spinner';
import { modes, resolveToken, semantic, semanticCSS, styles, kebab, primitives, localPrimitives, semanticOverrides } from './tokenData';
import type { Dimension, TextStyle } from './tokenData';
import './foundations.css';

export function ThemeComparison() {
  return <div className="foundation-reference sb-unstyled">
    <div className="foundation-theme-grid">{modes.map(mode => <section key={mode.id} data-brand={mode.brand} data-appearance={mode.appearance} className="foundation-theme">
      <h3>{mode.label}</h3><div><strong>Un espacio compartido</strong><p>La misma intención cambia de valor según el tema.</p><span className="foundation-example-action">Primary / Default</span></div>
      <code>data-brand="{mode.brand}"<br />data-appearance="{mode.appearance}"</code>
    </section>)}</div>
  </div>;
}
export function TypographySpecimen() {
  const [sample, setSample] = useState('Diseña con intención');
  const [weight, setWeight] = useState('Regular');
  const [weightOpen, setWeightOpen] = useState(false);
  const examples = styles.filter(token => token.type === 'typography' && (!/\/(Medium|Semibold)$/.test(token.path)));
  return <div className="foundation-reference sb-unstyled">
    <div className="foundation-tools foundation-typography-tools">
      <div className="foundation-component-field foundation-sample-field">
        <TextInput size="M" label="Texto de muestra" value={sample} onChange={event => setSample(event.target.value)} />
      </div>
      <div className="foundation-component-field">
        <SelectInput size="M" label="Peso de Poppins" selectedValue={weight}
          options={['Regular', 'Medium', 'Semibold'].map(label => ({ value: label, label }))}
          isOpen={weightOpen} onOpenChange={setWeightOpen} onOptionSelect={option => setWeight(option.value)} />
      </div>
    </div>
    <table className="foundation-type-table">
      <caption className="sr-only">Escala tipográfica con nombres, medidas resueltas y muestra editable</caption>
      <colgroup><col className="foundation-type-name-column" /><col className="foundation-type-size-column" /><col /></colgroup>
      <thead><tr><th scope="col">Estilo</th><th scope="col">Tamaño / Interlineado</th><th scope="col">Muestra</th></tr></thead>
      <tbody>{examples.map(token => {
      const path = token.path.replace(/^Typography\//, '').replace(/\/Regular$/, '');
      const variant = styles.find(item => item.path === token.path.replace(/\/Regular$/, `/${weight}`)) ?? token;
      const value = variant.value as TextStyle;
      return <tr className="foundation-type-row" key={token.path}>
        <th scope="row"><span className="foundation-type-name">{path.replaceAll('/', ' / ')}</span><code>text-{kebab(path)}</code></th>
        <td className="foundation-type-measures"><span>{value.fontSize.value}px / {Number((value.fontSize.value * value.lineHeight).toFixed(2))}px</span><small>{value.fontFamily} {value.fontWeight}</small></td>
        <td className="foundation-type-preview">
          <span title={sample || 'Diseña con intención'} style={{ font: `var(--avila-text-${kebab(variant.path.replace(/^Typography\//, ''))})` }}>{sample || 'Diseña con intención'}</span>
        </td>
      </tr>;
    })}</tbody></table>
  </div>;
}
export function DimensionScale({ kind }: { kind: 'Spacing' | 'Radius' }) {
  const tokens = semantic.filter(token => token.path.startsWith(`${kind}/`));
  if (kind === 'Spacing') return <div className="foundation-reference sb-unstyled">
    <div className="foundation-scale-scroll" role="region" aria-label="Escala de espaciado; desplazamiento horizontal disponible" tabIndex={0}>
      <table className="foundation-scale-table" aria-label="Tokens de espaciado y sus valores">
        <thead><tr><th scope="col">Token</th><th scope="col">Valor</th><th scope="col">Muestra</th><th scope="col">Utilidades</th></tr></thead>
        <tbody>{tokens.map(token => {
          const value = resolveToken(token.path).token.value as Dimension;
          const name = kebab(token.path.split('/')[1]);
          return <tr key={token.path}>
            <th scope="row">{token.path.split('/')[1]}</th>
            <td className="foundation-scale-value">{value.value}<span> {value.unit}</span></td>
            <td><div className="foundation-spacing-track" data-zero={value.value === 0 || undefined} aria-hidden="true"><span className="foundation-spacing-bar" style={{ width: semanticCSS(token.path) }} /></div></td>
            <td><div className="foundation-scale-utilities"><code>gap-{name}</code><code>p-{name}</code></div></td>
          </tr>;
        })}</tbody>
      </table>
    </div>
  </div>;
  return <div className="foundation-reference sb-unstyled">
    <div className="foundation-radius-grid">{tokens.map(token => {
      const value = resolveToken(token.path).token.value as Dimension;
      const name = kebab(token.path.split('/')[1]);
      return <article key={token.path} className="foundation-radius-card">
        <div className="foundation-radius-stage" aria-hidden="true">
          <span className="foundation-radius-frame"><span className="foundation-radius-shape" style={{ borderRadius: semanticCSS(token.path) }} /></span>
          {name === 'full' && <span className="foundation-radius-frame foundation-radius-pill-frame"><span className="foundation-radius-pill" style={{ borderRadius: semanticCSS(token.path) }} /></span>}
        </div>
        <div className="foundation-radius-copy"><div className="foundation-radius-meta"><h3>{token.path.split('/')[1]}</h3><p>{value.value}<span> {value.unit}</span></p></div><code>rounded-{name}</code></div>
      </article>;
    })}</div>
  </div>;
}
export function ElevationSamples() {
  const effects = styles.filter(token => token.path.startsWith('Effect/Elevation/'));
  return <div className="foundation-reference sb-unstyled foundation-elevation-board">
    {['Down', 'Up'].map(direction => <section className="foundation-elevation-group" key={direction} aria-label={`Elevation ${direction}`}>
      <div className="foundation-elevation-heading"><h3>{direction}</h3><p>{direction === 'Down' ? 'La sombra se proyecta debajo de la superficie.' : 'La sombra se proyecta por encima de la superficie.'}</p></div>
      <div className="foundation-elevation-grid">{effects.filter(token => token.path.includes(`/${direction}/`)).map(token => {
        const name = token.path.replace(/^Effect\//, '');
        const value = token.value as { offsetY: Dimension; blur: Dimension; spread: Dimension };
        return <article className="foundation-elevation-card" key={token.path}>
          <div className="foundation-elevation-stage" aria-hidden="true"><div className="foundation-elevation-plane" style={{ boxShadow: `var(--avila-effect-${kebab(name)})` }}>Surface / Level 1</div></div>
          <div className="foundation-elevation-copy"><h4>{name.split('/').at(-1)}</h4><code>shadow-{kebab(name)}</code>
            <dl><div><dt>Offset Y</dt><dd>{value.offsetY.value} px</dd></div><div><dt>Blur</dt><dd>{value.blur.value} px</dd></div><div><dt>Spread</dt><dd>{value.spread.value} px</dd></div></dl>
          </div>
        </article>;
      })}</div>
    </section>)}
  </div>;
}
export function FocusSample() {
  return <div className="foundation-reference sb-unstyled foundation-focus-sample">
    <p>Usa Tab para enfocar el control y ver el indicador de teclado.</p><button type="button" className="focus-ring">Control con foco visible</button><code>focus-ring · ring-effect-focus</code>
  </div>;
}
export function BlurSamples() {
  return <div className="foundation-reference sb-unstyled foundation-blur-grid">{semantic.filter(token => token.path.startsWith('Blur/')).map(token => {
    const value = resolveToken(token.path).token.value as Dimension;
    return <div key={token.path}><div className="foundation-blur-preview" aria-hidden="true"><span style={{ filter: `blur(${semanticCSS(token.path)})` }} /></div><h3>{token.path}</h3><code>blur-{kebab(token.path.slice(5))} · {value.value}px</code></div>;
  })}</div>;
}
export function MotionSample() {
  const [active, setActive] = useState(false);
  return <div className="foundation-reference sb-unstyled foundation-motion-sample">
    <button type="button" aria-pressed={active} onClick={() => setActive(value => !value)}>{active ? 'Detener ejemplo' : 'Mostrar actividad'}</button>
    <div role="status">{active ? <><Spinner aria-hidden="true" /> Procesando la solicitud…</> : 'El ejemplo está detenido.'}</div>
  </div>;
}
export function TokenSummary() {
  return <p>{primitives.length - localPrimitives.length} variables Primitive y {semantic.length} Semantic por modo, junto con {styles.length} estilos compuestos del snapshot. La referencia añade {localPrimitives.length} valores Primitive locales (Valle 25 y la paleta Slate) y aplica {Object.values(semanticOverrides).reduce((count, items) => count + items.length, 0)} ajustes locales de aliases semánticos.</p>;
}
