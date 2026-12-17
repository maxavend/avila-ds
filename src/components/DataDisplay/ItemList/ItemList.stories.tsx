import { useState } from 'react';
import { Checkbox } from '../../Forms/Checkbox/Checkbox';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ItemList } from './ItemList';


const meta = {
  title: 'Components/Data Display/ItemList',
  component: ItemList,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { title: "Preferencias de usuario", bodyText: "Configura cómo quieres recibir notificaciones" },
} satisfies Meta<typeof ItemList>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const Informative: Story = {
  args: { title: 'Andrea Pérez', bodyText: 'Responsable del proyecto', trailingItem: null, variant: 'Outline' },
};
export const WithAction: Story = {
  args: { variant: 'Outline', trailingItem: <a href="./?path=/docs/patterns-app-shell--docs" target="_top">Ver patrón</a> },
};

export const Selectable: Story = {
  args: { title: 'Actualizaciones del proyecto', bodyText: 'Recibe las novedades de este proyecto', hasSelector: true, trailingItem: null, variant: 'Outline' },
  render: function SelectableItem(args) {
    const [checked, setChecked] = useState(false);
    return (
      <div style={{ width: 420, maxWidth: '100%' }}>
        <ItemList
          {...args}
          selector={<Checkbox checked={checked} onChange={event => setChecked(event.target.checked)} aria-label={args.title} />}
        />
        <p role="status">{checked ? 'Suscripción activada' : 'Suscripción desactivada'}</p>
      </div>
    );
  },
};
