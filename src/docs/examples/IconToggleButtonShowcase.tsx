import { useState } from 'react';
import { Bell, Bookmark, Heart } from 'lucide-react';
import { IconToggleButton } from '../../components/Actions/IconToggleButton/IconToggleButton';
import './icon-toggle-showcase.css';

const options = [
  { label: 'Favorito', description: 'Ten cerca lo que más te gusta.', Icon: Heart, variant: 'Primary' },
  { label: 'Guardado', description: 'Vuelve a este contenido después.', Icon: Bookmark, variant: 'Secondary' },
  { label: 'Notificaciones', description: 'Recibe avisos sobre las novedades.', Icon: Bell, variant: 'Outline' },
] as const;

export function IconToggleButtonShowcase() {
  const [active, setActive] = useState([true, false, false]);
  return <div className="toggle-demo sb-unstyled" role="group" aria-label="Opciones de selección independientes">
      {options.map(({ label, description, Icon, variant }, index) => <div className="toggle-demo-card" data-active={active[index]} key={label}>
        <div className="toggle-demo-action"><IconToggleButton size="L" aria-label={label} variant={variant} isActive={active[index]}
          icon={<Icon size={20} fill={active[index] ? 'currentColor' : 'none'} strokeWidth={1.75} />}
          onClick={() => setActive(values => values.map((value, i) => i === index ? !value : value))} /></div>
        <div className="toggle-demo-copy"><strong>{label}</strong><p>{description}</p></div>
        <span className="toggle-demo-state">{active[index] ? 'Seleccionado' : 'Sin seleccionar'}</span>
      </div>)}
  </div>;
}
