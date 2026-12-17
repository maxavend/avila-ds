import { useEffect, useState } from 'react';
import { Button } from '../../Actions/Button/Button';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spinner } from './Spinner';

/** Implementación reutilizada y adaptada del código fuente, no un mock estático. */
const meta = {
  title: 'Components/Feedback/Spinner',
  component: Spinner,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { 'aria-label': 'Cargando resultados', 'aria-hidden': false },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const WithLabel: Story = {
  render: (args) => (
    <div role="status" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <Spinner {...args} aria-hidden="true" />
      <span>Cargando resultados…</span>
    </div>
  ),
};

export const Sizes: Story = {
  render: args => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['XL', 'L', 'M', 'S'] as const).map(size => (
        <div key={size} style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
          <Spinner {...args} size={size} aria-label={`Cargando: tamaño ${size}`} />
          <span>{size}</span>
        </div>
      ))}
    </div>
  ),
};

export const Colors: Story = {
  render: args => (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
      {(['Primary', 'Secondary', 'Neutral', 'White'] as const).map(color => (
        <div key={color} style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
          <div style={{ padding: 16, borderRadius: 8, background: color === 'White' ? 'var(--avila-semantic-color-neutral-background-default)' : 'var(--avila-semantic-color-neutral-background-surface-level-0)' }}>
            <Spinner {...args} color={color} aria-label={`Cargando: color ${color}`} />
          </div>
          <span>{color}</span>
        </div>
      ))}
    </div>
  ),
};

export const LoadingCycle: Story = {
  render: function LoadingCycleExample(args) {
    const [phase, setPhase] = useState<'idle' | 'loading' | 'complete'>('idle');
    useEffect(() => {
      if (phase !== 'loading') return;
      const timeout = window.setTimeout(() => setPhase('complete'), 1800);
      return () => window.clearTimeout(timeout);
    }, [phase]);
    return (
      <div style={{ display: 'grid', gap: 16 }}>
        <Button type="button" label={phase === 'complete' ? 'Volver a cargar' : 'Cargar resultados'} disabled={phase === 'loading'} onClick={() => setPhase('loading')} />
        <div role="status" style={{ display: 'flex', gap: 8, alignItems: 'center', minHeight: 24 }}>
          {phase === 'loading' && <Spinner {...args} size="S" aria-hidden="true" />}
          <span>{phase === 'loading' ? 'Cargando resultados…' : phase === 'complete' ? 'Resultados cargados.' : 'Inicia la carga para ver el indicador.'}</span>
        </div>
      </div>
    );
  },
};
