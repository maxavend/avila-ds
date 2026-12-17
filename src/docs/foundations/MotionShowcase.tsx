import { useId, useState } from 'react';
import { ArrowDownToLine, CheckCheck, Image as ImageIcon, ListFilter, MessageSquare, PanelTop, ToggleRight } from 'lucide-react';
import { Button, Badge, Image, SelectInput, Switch, Tabs, TextInput, Toast } from '../../components';
import { TabItem } from '../../components/Navigation/Tabs/Atoms/TabItem';
import { useFoundationMode } from './useFoundationMode';
import { brandShaderImage } from '../brandShader';
import './motion-showcase.css';

const examples = [
  { id: 'panel', Icon: PanelTop, label: 'Abrir un panel', component: 'Select Input', title: 'El panel nace desde el campo', description: 'La apertura conserva la relación entre el selector y sus opciones.', action: 'Abre País, elige una opción y vuelve a abrirlo. Pulsa Escape para cerrarlo.', observation: 'El menú gana tamaño y opacidad desde el campo. Al cerrar, se retira con una transición más breve.' },
  { id: 'selection', Icon: ToggleRight, label: 'Cambiar una selección', component: 'Switch', title: 'El movimiento explica el nuevo estado', description: 'Una sola preferencia permite comparar activado y desactivado.', action: 'Activa las notificaciones y vuelve a desactivarlas.', observation: 'El indicador recorre el track y cambia su relleno. La etiqueta permanece estable y el valor se actualiza al pulsar.' },
  { id: 'tabs', Icon: ListFilter, label: 'Mover el indicador', component: 'Tabs', title: 'La selección mantiene su continuidad', description: 'El indicador conecta la pestaña anterior con la que acabas de elegir.', action: 'Cambia de pestaña. También puedes enfocar una y usar las flechas del teclado.', observation: 'Solo el indicador se desplaza. El contenido asociado cambia al seleccionar, sin animar el texto de lectura.' },
  { id: 'validation', Icon: MessageSquare, label: 'Mostrar una ayuda', component: 'Text Input · Help Text', title: 'Un mensaje aparece junto al campo', description: 'La validación mantiene el contexto y explica cómo continuar.', action: 'Pulsa Mostrar error. Escribe un nombre o retira el mensaje para comparar la salida.', observation: 'La ayuda despliega el espacio que necesita bajo el campo. La etiqueta y el valor conservan su posición.' },
  { id: 'confirmation', Icon: CheckCheck, label: 'Confirmar una acción', component: 'Toast', title: 'Una confirmación acompaña el resultado', description: 'Un aviso breve confirma un guardado local sin cambiar el foco.', action: 'Pulsa Guardar cambios y cierra el aviso con su botón de cierre.', observation: 'El aviso entra con un desplazamiento corto y gana opacidad. Al cerrarlo, completa su salida antes de desaparecer.' },
  { id: 'count', Icon: ArrowDownToLine, label: 'Actualizar un dato', component: 'Badge', title: 'Se destaca el número que cambia', description: 'El contador conserva su lugar mientras aumenta la cantidad de solicitudes.', action: 'Añade una solicitud varias veces, incluso antes de que termine la animación.', observation: 'Se animan los dígitos actualizados. El nombre accesible comunica la cantidad completa y siempre prevalece el último valor.' },
  { id: 'media', Icon: ImageIcon, label: 'Revelar contenido', component: 'Image', title: 'La imagen nueva reemplaza a la anterior', description: 'La superficie conserva su tamaño mientras cambia el recurso.', action: 'Pulsa Cambiar imagen para alternar entre las dos composiciones.', observation: 'La imagen cargada se conserva hasta que el nuevo recurso está listo. Entonces se revela su reemplazo sin mover el contenido cercano.' },
] as const;
type Example = typeof examples[number]['id'];
const countries = [{ value: 'cl', label: 'Chile' }, { value: 'ar', label: 'Argentina' }, { value: 'pe', label: 'Perú' }];
const views = [{ value: 'overview', label: 'Resumen', text: 'Las decisiones y los recursos del proyecto, en un mismo lugar.' }, { value: 'activity', label: 'Actividad', text: 'Aquí aparecen los últimos cambios que compartió el equipo.' }, { value: 'team', label: 'Equipo', text: 'Consulta quiénes colaboran y cómo se distribuye el trabajo.' }];

/** One purposeful interaction at a time, using the production DS motion. */
export function MotionShowcase() {
  const uid = useId();
  const [selected, setSelected] = useState<Example>('panel');
  const [country, setCountry] = useState('cl');
  const [active, setActive] = useState(false);
  const [tab, setTab] = useState('overview');
  const [name, setName] = useState('');
  const [error, setError] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [count, setCount] = useState(9);
  const [alternate, setAlternate] = useState(false);
  const [mode] = useFoundationMode();
  const current = examples.find(example => example.id === selected)!;
  const image = brandShaderImage(mode, alternate);

  return <div className="motion-lab sb-unstyled">
    <div className="motion-lab-intro"><h3>Prueba un movimiento a la vez</h3><p>Elige un ejemplo, interactúa con el componente y observa qué cambia.</p></div>
    <div className="motion-lab-layout">
      <div className="motion-lab-choices" role="group" aria-label="Ejemplos de movimiento">
        {examples.map(({ id, Icon, label }) => <button type="button" key={id} className="motion-lab-choice" aria-pressed={selected === id} aria-controls={`${uid}-example`} onClick={() => setSelected(id)}><Icon size={20} aria-hidden="true" /><span>{label}</span></button>)}
      </div>
      <section id={`${uid}-example`} className="motion-lab-example" aria-labelledby={`${uid}-title`}>
        <header className="motion-lab-heading"><span className="motion-lab-component">{current.component}</span><h4 id={`${uid}-title`}>{current.title}</h4><p>{current.description}</p></header>
        <div className="motion-lab-stage">
          {selected === 'panel' && <div className="motion-lab-field"><SelectInput size="M" label="País" options={countries} selectedValue={country} onOptionSelect={option => setCountry(option.value)} /><p className="motion-lab-state">País seleccionado: {countries.find(item => item.value === country)?.label}</p></div>}
          {selected === 'selection' && <div className="motion-lab-field"><Switch label="Recibir notificaciones" isActive={active} onToggle={setActive} /><p className="motion-lab-state" role="status">Notificaciones {active ? 'activadas' : 'desactivadas'}</p></div>}
          {selected === 'tabs' && <div className="motion-lab-tabs"><Tabs value={tab} onValueChange={setTab} aria-label="Secciones del proyecto">{views.map(item => <TabItem key={item.value} value={item.value} label={item.label} id={`${uid}-tab-${item.value}`} aria-controls={`${uid}-panel-${item.value}`} />)}</Tabs>{views.map(view => <div key={view.value} id={`${uid}-panel-${view.value}`} role="tabpanel" aria-labelledby={`${uid}-tab-${view.value}`} tabIndex={0} hidden={tab !== view.value} className="motion-lab-tab-panel"><strong>{view.label}</strong><p>{view.text}</p></div>)}</div>}
          {selected === 'validation' && <div className="motion-lab-field"><div className="motion-lab-validation"><TextInput size="M" label="Nombre" value={name} onChange={event => { setName(event.target.value); setError(false); }} state={error ? 'Error' : 'Default'} helpText={error ? 'Escribe tu nombre para continuar.' : undefined} /></div><div className="motion-lab-actions"><Button size="M" variant="Secondary" label={error ? 'Retirar error' : 'Mostrar error'} onClick={() => setError(value => !value)} /></div></div>}
          {selected === 'confirmation' && <div className="motion-lab-feedback"><div className="motion-lab-toast-slot"><Toast open={toastOpen} onClose={() => setToastOpen(false)} color="Success" mainText="Cambios guardados" supportingText="Esta confirmación es una demostración local." primaryAction="" secondaryAction="" /></div><Button size="M" label="Guardar cambios" disabled={toastOpen} onClick={() => setToastOpen(true)} /></div>}
          {selected === 'count' && <div className="motion-lab-counter"><div className="motion-lab-counter-label"><span>Solicitudes pendientes</span><Badge label={count} /></div><Button size="M" label="Añadir solicitud" leftIcon="Plus" onClick={() => setCount(value => value + 1)} /></div>}
          {selected === 'media' && <div className="motion-lab-media"><Image size="4XL" src={image} alt={alternate ? 'Relieve de luz sobre el símbolo de Avila, composición diagonal' : 'Relieve de luz sobre el símbolo de Avila, composición central'} className="motion-lab-image" /><Button size="M" variant="Secondary" label="Cambiar imagen" onClick={() => setAlternate(value => !value)} /></div>}
        </div>
        <div className="motion-lab-notes"><div><strong>Cómo probar</strong><p>{current.action}</p></div><div><strong>Qué observar</strong><p>{current.observation}</p></div></div>
      </section>
    </div>
    <p className="motion-lab-footnote">Con movimiento reducido, los valores y el contenido cambian igualmente; se retiran las animaciones.</p>
  </div>;
}
