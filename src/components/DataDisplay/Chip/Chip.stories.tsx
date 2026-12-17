import { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip } from './Chip';

/** Implementación reutilizada y adaptada del código fuente, no un mock estático. */
const meta = {
  title: 'Components/Data Display/Chip',
  component: Chip,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { label: 'Seleccionado', variant: 'Solid', color: 'Neutral', size: 'L', isClosable: false },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const Soft: Story = {
  args: { variant: 'Soft', color: 'Primary', label: 'Diseño' },
};
export const Removable: Story = {
  args: { label: 'Diseño', isClosable: true },
  render: function RemovableChip(args) {
    const [visible, setVisible] = useState(true);
    const addButton = useRef<HTMLButtonElement>(null);
    useEffect(() => {
      if (!visible) addButton.current?.focus();
    }, [visible]);
    return (
      <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
        <button ref={addButton} type="button" disabled={visible} onClick={() => setVisible(true)}>Añadir filtro</button>
        {visible && <Chip {...args} onClose={() => { setVisible(false); }} />}
        <span role="status">{visible ? '' : 'Filtro retirado'}</span>
      </div>
    );
  },
};

export const WithIcon: Story = {
  args: { label: 'Favoritos', variant: 'Soft', color: 'Primary', leftIcon: <Star size={16} aria-hidden="true" /> },
};
