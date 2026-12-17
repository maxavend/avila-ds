import { useState } from 'react';
import { Button } from '../../components/Actions/Button/Button';
import './motion-comparison.css';

const DURATIONS = [
  ['--duration-stagger', '40 ms'],
  ['--duration-micro', '80 ms'],
  ['--duration-quick', '150 ms'],
  ['--duration-fast', '250 ms'],
  ['--duration-medium', '350 ms'],
  ['--duration-slow', '400 ms'],
  ['--duration-very-slow', '500 ms'],
] as const;

const EASINGS = [
  ['--ease-smooth-out', 'Desaceleración marcada'],
  ['--ease-in-out', 'Inicio y final suaves'],
  ['--ease-out', 'Salida suave'],
  ['--ease-linear', 'Velocidad constante'],
] as const;

/** Documentation-only comparison; the bars read the same tokens as the DS. */
export function MotionComparison({ kind }: { kind: 'duration' | 'easing' }) {
  const [expanded, setExpanded] = useState(false);
  const rows = kind === 'duration' ? DURATIONS : EASINGS;
  return (
    <div className="motion-comparison sb-unstyled">
      <div className="motion-comparison-toolbar">
        <p>{kind === 'duration'
          ? 'Misma distancia y curva; cambia la duración.'
          : 'Misma distancia y duración de 400 ms; cambia la curva.'}</p>
        <Button size="S" variant="Secondary" label={expanded ? 'Volver al inicio' : 'Comparar'} onClick={() => setExpanded(value => !value)} />
      </div>
      <ul className="motion-comparison-list">
        {rows.map(([token, label]) => (
          <li key={token}>
            <div className="motion-comparison-label"><code>{token}</code><span>{label}</span></div>
            <div className="motion-comparison-track" aria-hidden="true">
              <span style={{
                transform: `scaleX(${expanded ? 1 : 0.04})`,
                transitionDuration: `var(${kind === 'duration' ? token : '--duration-slow'})`,
                transitionTimingFunction: `var(${kind === 'easing' ? token : '--ease-smooth-out'})`,
              }} />
            </div>
          </li>
        ))}
      </ul>
      <p className="motion-comparison-status" role="status">{expanded ? 'Las barras están expandidas.' : 'Las barras están en su posición inicial.'} Con movimiento reducido, el cambio es inmediato.</p>
    </div>
  );
}
