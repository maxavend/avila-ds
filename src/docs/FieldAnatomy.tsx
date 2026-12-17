import { useEffect, useId, useRef, useState } from 'react';
import { PasswordInput, ToggleButton, type PasswordInputSize, type PasswordInputState } from '../components';
import './FieldAnatomy.css';

type Part = 'label' | 'field' | 'action' | 'message';
type DemoState = Extract<PasswordInputState, 'Default' | 'Error' | 'Success' | 'ReadOnly' | 'Disabled'>;
type Bounds = { x: number; y: number; width: number; height: number };
type Measurement = {
  canvas: { width: number; height: number };
  bounds: Record<Part, Bounds>;
  typography: { family: string; size: string; weight: string; lineHeight: string };
  field: { radius: string; border: string; padding: string };
  labelGap: number;
  actionGap: number;
  messageGap: number;
  messageIcon: number;
  messageIconGap: string;
};

const PARTS: readonly { id: Part; label: string; description: string }[] = [
  { id: 'label', label: 'Label', description: 'La etiqueta identifica el dato y se vincula al input. El asterisco comunica que el campo es obligatorio.' },
  { id: 'field', label: 'Field', description: 'La superficie agrupa el valor y la acción. El tamaño cambia el espacio vertical; el estado determina borde y disponibilidad.' },
  { id: 'action', label: 'Action', description: 'El botón real de Password Input alterna la visibilidad. Se puede activar con Enter o Espacio y conserva su propio nombre accesible.' },
  { id: 'message', label: 'Message', description: 'La ayuda se relaciona con el campo mediante aria-describedby. Su altura depende del contenido y del ancho disponible.' },
];
const STATES: readonly DemoState[] = ['Default', 'Error', 'Success', 'ReadOnly', 'Disabled'];
const MESSAGES: Record<DemoState, string> = {
  Default: 'Usa la contraseña de tu cuenta.',
  Error: 'La contraseña no coincide. Vuelve a intentarlo.',
  Success: 'La contraseña cumple los requisitos del ejemplo.',
  ReadOnly: 'Puedes consultar el valor sin editarlo.',
  Disabled: 'El campo no está disponible en este ejemplo.',
};
const px = (value: number) => `${Number(value.toFixed(1))} px`;

/** Inspector documental: todas las cotas proceden del componente renderizado. */
export function FieldAnatomy() {
  const uid = useId();
  const canvas = useRef<HTMLDivElement>(null);
  const specimen = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [part, setPart] = useState<Part>('field');
  const [size, setSize] = useState<PasswordInputSize>('L');
  const [state, setState] = useState<DemoState>('Error');
  const [value, setValue] = useState('ClaveDeEjemplo');
  const [measurement, setMeasurement] = useState<Measurement | null>(null);

  useEffect(() => {
    const root = canvas.current;
    const sample = specimen.current;
    if (!root || !sample) return;
    let active = true;
    let frame = 0;
    function measure() {
      if (!active || !root || !sample) return;
      const nativeInput = input.current;
      const field = nativeInput?.parentElement;
      const label = sample.querySelector('label');
      const action = field?.querySelector('button');
      const helpId = nativeInput?.getAttribute('aria-describedby');
      const message = helpId ? document.getElementById(helpId) : null;
      const outer = root.getBoundingClientRect();
      // Docs panels stay mounted while hidden; measure after they become visible.
      if (!nativeInput || !field || !label || !action || !message || !sample.contains(message) || outer.width === 0) return;
      const bounds = (element: Element): Bounds => {
        const box = element.getBoundingClientRect();
        return { x: box.left - outer.left, y: box.top - outer.top, width: box.width, height: box.height };
      };
      const labelBox = bounds(label);
      const fieldBox = bounds(field);
      const actionBox = bounds(action);
      const messageBox = bounds(message);
      const inputBox = bounds(nativeInput);
      const labelStyle = getComputedStyle(label);
      const fieldStyle = getComputedStyle(field);
      const messageStyle = getComputedStyle(message);
      const icon = message.querySelector('svg');
      const next: Measurement = {
        canvas: { width: outer.width, height: outer.height },
        bounds: { label: labelBox, field: fieldBox, action: actionBox, message: messageBox },
        typography: { family: labelStyle.fontFamily.split(',')[0].replace(/["']/g, ''), size: labelStyle.fontSize, weight: labelStyle.fontWeight, lineHeight: labelStyle.lineHeight },
        field: { radius: fieldStyle.borderTopLeftRadius, border: fieldStyle.borderTopWidth, padding: `${fieldStyle.paddingTop} / ${fieldStyle.paddingRight}` },
        labelGap: fieldBox.y - labelBox.y - labelBox.height,
        actionGap: actionBox.x - inputBox.x - inputBox.width,
        messageGap: messageBox.y - fieldBox.y - fieldBox.height,
        messageIcon: icon?.getBoundingClientRect().width ?? 0,
        messageIconGap: messageStyle.columnGap,
      };
      setMeasurement(previous => JSON.stringify(previous) === JSON.stringify(next) ? previous : next);
    }
    function schedule() { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); }
    const resize = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    resize?.observe(root);
    resize?.observe(sample);
    // HelpText mounts through a presence hook; observe its arrival and content.
    const mutation = new MutationObserver(schedule);
    mutation.observe(sample, { childList: true, subtree: true, characterData: true });
    window.addEventListener('resize', schedule);
    document.fonts?.addEventListener('loadingdone', schedule);
    void document.fonts?.ready.then(() => { if (active) schedule(); });
    schedule();
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      resize?.disconnect();
      mutation.disconnect();
      window.removeEventListener('resize', schedule);
      document.fonts?.removeEventListener('loadingdone', schedule);
    };
  }, [size, state]);

  const selected = PARTS.find(item => item.id === part)!;
  const box = measurement?.bounds[part];
  const metrics: [string, string][] = !measurement || !box ? [] : [
    ['Ancho × alto', `${px(box.width)} × ${px(box.height)}`],
    ...(part === 'label' ? [
      ['Tipografía', `${measurement.typography.family} · ${measurement.typography.size} · peso ${measurement.typography.weight}`],
      ['Interlineado', measurement.typography.lineHeight],
      ['Separación al campo', px(measurement.labelGap)],
    ] as [string, string][] : []),
    ...(part === 'field' ? [
      ['Radio', measurement.field.radius],
      ['Borde', measurement.field.border],
      ['Padding vertical / horizontal', measurement.field.padding],
    ] as [string, string][] : []),
    ...(part === 'action' ? [['Separación al input', px(measurement.actionGap)]] as [string, string][] : []),
    ...(part === 'message' ? [
      ['Separación al campo', px(measurement.messageGap)],
      ['Ancho del icono', px(measurement.messageIcon)],
      ['Separación icono / texto', measurement.messageIconGap],
    ] as [string, string][] : []),
  ];

  return (
    <section className="field-anatomy sb-unstyled" aria-labelledby={`${uid}-title`}>
      <header className="field-anatomy__header">
        <div>
          <p className="field-anatomy__kicker">Interactive anatomy</p>
          <h3 id={`${uid}-title`}>Un campo, cuatro partes</h3>
          <p>Selecciona una parte para inspeccionarla. El campo es editable y el control de visibilidad funciona.</p>
        </div>
        <span className="field-anatomy__scale">1:1 · px CSS</span>
      </header>

      <div className="field-anatomy__settings">
        <div role="group" aria-label="Tamaño del campo" className="field-anatomy__control-group">
          <span className="field-anatomy__control-label">Size</span>
          {(['L', 'M'] as const).map(option => <ToggleButton key={option} type="button" size="S" label={option} isActive={size === option} aria-pressed={size === option} onClick={() => setSize(option)} />)}
        </div>
        <div role="group" aria-label="Estado del campo" className="field-anatomy__control-group">
          <span className="field-anatomy__control-label">State</span>
          {STATES.map(option => <ToggleButton key={option} type="button" size="S" label={option === 'ReadOnly' ? 'Read only' : option} isActive={state === option} aria-pressed={state === option} onClick={() => setState(option)} />)}
        </div>
      </div>

      <div className="field-anatomy__layout">
        <div ref={canvas} className="field-anatomy__canvas">
          <div ref={specimen} className="field-anatomy__specimen">
            <PasswordInput ref={input} id={`${uid}-password`} label="Contraseña" name={`${uid}-demo-password`} autoComplete="new-password" isMandatory required size={size} state={state} value={value} onChange={event => setValue(event.target.value)} helpText={MESSAGES[state]} />
          </div>
          {measurement && box && <svg className="field-anatomy__drawing" viewBox={`0 0 ${measurement.canvas.width} ${measurement.canvas.height}`} preserveAspectRatio="none" aria-hidden="true">
            <g className="field-anatomy__guides">
              {Object.entries(measurement.bounds).filter(([key]) => key !== 'action').map(([key, bounds]) => <g key={key}>
                <line x1="0" x2={measurement.canvas.width} y1={bounds.y} y2={bounds.y} />
                <line x1="0" x2={measurement.canvas.width} y1={bounds.y + bounds.height} y2={bounds.y + bounds.height} />
              </g>)}
              <line x1={measurement.bounds.field.x} x2={measurement.bounds.field.x} y1="0" y2={measurement.canvas.height} />
              <line x1={measurement.bounds.field.x + measurement.bounds.field.width} x2={measurement.bounds.field.x + measurement.bounds.field.width} y1="0" y2={measurement.canvas.height} />
            </g>
            <rect className="field-anatomy__outline" x={box.x - 3} y={box.y - 3} width={box.width + 6} height={box.height + 6} rx={part === 'field' ? parseFloat(measurement.field.radius) + 3 : 3} />
            <g className="field-anatomy__dimension">
              <line x1={box.x} x2={box.x + box.width} y1="28" y2="28" />
              <line x1={box.x} x2={box.x} y1="23" y2="33" />
              <line x1={box.x + box.width} x2={box.x + box.width} y1="23" y2="33" />
              <line x1={measurement.canvas.width - 18} x2={measurement.canvas.width - 18} y1={box.y} y2={box.y + box.height} />
              <line x1={measurement.canvas.width - 23} x2={measurement.canvas.width - 13} y1={box.y} y2={box.y} />
              <line x1={measurement.canvas.width - 23} x2={measurement.canvas.width - 13} y1={box.y + box.height} y2={box.y + box.height} />
            </g>
            <text className="field-anatomy__measure" x={box.x + box.width / 2} y="19" textAnchor="middle">{px(box.width)}</text>
            <text className="field-anatomy__measure" x={measurement.canvas.width - 8} y={box.y + box.height / 2} textAnchor="middle" dominantBaseline="middle" transform={`rotate(-90 ${measurement.canvas.width - 8} ${box.y + box.height / 2})`}>{px(box.height)}</text>
          </svg>}
        </div>

        <div className="field-anatomy__inspector">
          <div role="group" aria-label="Parte del campo" className="field-anatomy__parts">
            {PARTS.map((item, index) => <ToggleButton key={item.id} type="button" variant="Outline" size="S" label={`${index + 1} ${item.label}`} isActive={part === item.id} aria-pressed={part === item.id} aria-controls={`${uid}-details`} onClick={() => setPart(item.id)} />)}
          </div>
          <div id={`${uid}-details`} className="field-anatomy__details">
            <h4>{selected.label}</h4>
            <p>{selected.description}</p>
            <dl>{metrics.map(([name, detail]) => <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>)}</dl>
            {!measurement && <p>Las medidas aparecen al mostrar el componente.</p>}
          </div>
        </div>
      </div>
      <p className="field-anatomy__note">Cotas leídas del DOM y de los estilos calculados. Cambian con el tamaño, el texto, las fuentes y el ancho disponible. Los estados de validación de este ejemplo se seleccionan manualmente.</p>
    </section>
  );
}
