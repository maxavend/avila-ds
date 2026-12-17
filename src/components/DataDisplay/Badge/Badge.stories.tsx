import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

/** Implementación reutilizada y adaptada del código fuente, no un mock estático. */
const meta = {
  title: 'Components/Data Display/Badge',
  component: Badge,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: {"label": "Activo"},
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const Soft: Story = {
  args: { variant: 'Success', isSoft: true, label: 'Activo' },
};
export const Dot: Story = {
  args: { isUndefined: true, 'aria-label': 'Mensajes sin leer' },
};

export const Count: Story = {
  args: { label: 12, 'aria-label': '12 solicitudes pendientes' },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span>Solicitudes pendientes</span>
      <Badge {...args} />
    </div>
  ),
};
