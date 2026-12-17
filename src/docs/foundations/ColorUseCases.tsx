import { useId, useState } from 'react';
import { useFoundationMode } from './useFoundationMode';
import { Folder, Info, CircleCheck, TriangleAlert, ShieldAlert, CircleAlert, Sparkles } from 'lucide-react';
import { Button, Divider, TextInput } from '../../components';
import { FoundationSelect } from './FoundationSelect';
import { modes, resolveToken, resolvedColor, semanticCSS, variable, type Mode } from './tokenData';
import './color-use-cases.css';

function ExampleTheme({ mode, onChange }: { mode: Mode; onChange: (value: Mode) => void }) {
  return <div className="color-usage-theme"><FoundationSelect label="Tema del ejemplo" value={mode} options={modes.map(item => ({ value: item.id, label: item.label }))} onChange={value => onChange(value as Mode)} /></div>;
}

const intentions = [
  { family: 'Info', Icon: Info, title: 'Tu exportación está en curso', message: 'Te avisaremos cuando el archivo esté listo para descargar.', purpose: 'Dar contexto', guidance: 'Explica lo que ocurre sin pedir una decisión inmediata.' },
  { family: 'Success', Icon: CircleCheck, title: 'Cambios guardados', message: 'El equipo ya puede ver la nueva versión del documento.', purpose: 'Confirmar un resultado', guidance: 'Úsalo después de completar la operación, cuando el resultado esté confirmado.' },
  { family: 'Warning', Icon: TriangleAlert, title: 'Hay cambios sin guardar', message: 'Guarda el documento antes de salir para conservar tu trabajo.', purpose: 'Pedir atención', guidance: 'Señala una condición que la persona debería revisar antes de continuar.' },
  { family: 'Caution', Icon: ShieldAlert, title: 'Tu espacio está casi lleno', message: 'Libera archivos o amplía la capacidad antes de subir contenido.', purpose: 'Anticipar un límite', guidance: 'En esta composición, Caution señala una precaución. Mantén un criterio estable entre Yellow y Orange en tu producto.' },
  { family: 'Danger', Icon: CircleAlert, title: 'No pudimos subir el archivo', message: 'Tu archivo sigue disponible. Comprueba la conexión y vuelve a intentarlo.', purpose: 'Explicar un error', guidance: 'Describe qué falló y ofrece un siguiente paso que permita recuperarse.' },
  { family: 'Accent', Icon: Sparkles, title: 'Nuevo en tu espacio', message: 'Ahora puedes organizar tus archivos en colecciones compartidas.', purpose: 'Destacar contenido', guidance: 'Llama la atención sobre una novedad sin presentarla como un resultado o una alerta.' },
] as const;
const intentIcons = ['Info', 'CircleCheck', 'TriangleAlert', 'ShieldAlert', 'CircleAlert', 'Sparkles'] as const;

export function FunctionalColors() {
  const [mode, setMode] = useFoundationMode();
  const [selected, setSelected] = useState(0);
  const titleId = useId();
  const theme = modes.find(item => item.id === mode)!;
  const intent = intentions[selected];
  const Icon = intent.Icon;
  return <div className="color-usage sb-unstyled">
    <ExampleTheme mode={mode} onChange={setMode} />
    <div className="color-intent-layout">
      <div className="color-intent-choices" role="group" aria-label="Intención del mensaje">
        {intentions.map(({ family }, index) => <Button key={family} size="M" variant="Tertiary" label={family} aria-pressed={selected === index} className="color-intent-choice" leftIcon={intentIcons[index]} onClick={() => setSelected(index)} />)}
      </div>
      <div className="color-intent-content">
        <div className="color-usage-stage" data-brand={theme.brand} data-appearance={theme.appearance}>
          <div className="color-usage-surface">
            <div className="color-example-toolbar"><Folder size={20} aria-hidden="true" /><span>Archivos del equipo</span></div>
            <div className="color-example-file"><div className="color-example-file-icon"><Folder size={24} aria-hidden="true" /></div><div><strong>Documentos compartidos</strong><p>Todo lo que tu equipo necesita, en un lugar.</p></div></div>
            <section className="color-intent-message" aria-labelledby={titleId} aria-live="polite" style={{ background: semanticCSS(`Color/${intent.family}/Background/Subtle`), color: semanticCSS(`Color/${intent.family}/Text/Default`) }}>
              <Icon size={24} aria-hidden="true" /><div><h3 id={titleId}>{intent.title}</h3><p>{intent.message}</p></div>
            </section>
          </div>
        </div>
        <div className="color-usage-explanation"><h3>{intent.purpose}</h3><p>{intent.guidance}</p></div>
      </div>
    </div>
  </div>;
}

export function NeutralColors() {
  const [mode, setMode] = useFoundationMode();
  const theme = modes.find(item => item.id === mode)!;
  return <div className="color-usage sb-unstyled">
    <ExampleTheme mode={mode} onChange={setMode} />
    <div className="color-neutral-layout">
      <div className="color-usage-stage color-neutral-stage" data-brand={theme.brand} data-appearance={theme.appearance}>
        <p className="color-neutral-canvas-label">1 · Fondo de la página</p>
        <div className="color-usage-surface">
          <header className="color-neutral-header"><span>2 · Superficie de trabajo</span><h3>Biblioteca del equipo</h3><p>Organiza los archivos que comparten las personas de tu espacio.</p></header>
          <Divider />
          <div className="color-neutral-fields"><TextInput size="M" label="Nombre de la biblioteca" defaultValue="Recursos de diseño" helpText="Este nombre será visible para tu equipo." /><TextInput size="M" label="Enlace de invitación" defaultValue="Disponible al publicar" disabled /></div>
        </div>
      </div>
      <ol className="color-neutral-notes">
        <li><h3>El fondo contiene la página</h3><p>Canvas es el plano general. Avila usa Neutral; Base usa Slate, una escala más fría. Cambia el tema para compararlas.</p><code>Background / Canvas</code></li>
        <li><h3>La superficie reúne una tarea</h3><p>Surface aloja el contenido y los controles. En dark se eleva respecto al fondo.</p><code>Background / Surface / Level 0</code></li>
        <li><h3>El texto establece la jerarquía</h3><p>Headline destaca el título. Default y Soft sostienen la lectura y el contexto. Disabled identifica lo que aún no está disponible.</p><code>Text / Headline · Default · Soft</code></li>
      </ol>
    </div>
  </div>;
}

export function TokenExample() {
  const [mode, setMode] = useFoundationMode();
  const [message, setMessage] = useState('');
  const theme = modes.find(item => item.id === mode)!;
  const path = 'Color/Primary/Background/Default';
  const source = resolveToken(path, mode).source.replace('Color/', '').replaceAll('/', ' ');
  const css = `var(${variable(path)})`;
  return <div className="color-usage sb-unstyled">
    <ExampleTheme mode={mode} onChange={next => { setMode(next); setMessage(''); }} />
    <div className="color-token-example">
      <ol className="color-token-steps">
        <li><span>1</span><div><h3>Un valor de la paleta</h3><p><i style={{ background: resolvedColor(path, mode) }} aria-hidden="true" />{source} <code>{resolvedColor(path, mode)}</code></p></div></li>
        <li><span>2</span><div><h3>Una función en la interfaz</h3><p>Fondo de la acción principal</p><code>Primary / Background / Default</code></div></li>
        <li><span>3</span><div><h3>Un componente que lo consume</h3><p>Button usa ese rol para su variante Primary.</p></div></li>
      </ol>
      <div className="color-usage-stage color-token-preview" data-brand={theme.brand} data-appearance={theme.appearance}>
        <span>{theme.label}</span><div className="color-token-button"><Button size="M" label="Continuar" onClick={() => setMessage(`Acción principal activada en ${theme.label}.`)} /></div><p>El tema cambia el valor.<br />La función del botón se mantiene.</p>
      </div>
    </div>
    <div className="color-token-copy"><code>{css}</code><Button size="S" variant="Tertiary" label="Copiar variable" leftIcon="Copy" onClick={async () => { try { await navigator.clipboard.writeText(css); setMessage('Variable CSS copiada.'); } catch { setMessage(`No se pudo copiar. Selecciona la variable que aparece arriba.`); } }} /></div>
    <p className="color-usage-status" role="status">{message}</p>
  </div>;
}
