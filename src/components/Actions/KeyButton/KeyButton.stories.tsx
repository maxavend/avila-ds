import type { Meta, StoryObj } from '@storybook/react-vite';
import { KeyButton } from './KeyButton';


const meta = {
  title: 'Components/Actions/KeyButton',
  component: KeyButton,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { label: "Explorar", icon: "LayoutGrid" },
} satisfies Meta<typeof KeyButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const Flat: Story = { args: { variant: 'Flat' } };

export const WithChip: Story = {
  args: { label: 'Servicios', chip: 'Nuevo', 'aria-label': 'Servicios: nuevo' },
};

export const ActionGroup: Story = {
  render: args => (
    <div role="group" aria-label="Acciones del proyecto" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <KeyButton {...args} label="Agregar" icon="Plus" variant="Flat" />
      <KeyButton {...args} label="Buscar" icon="Search" variant="Flat" />
      <KeyButton {...args} label="Configurar" icon="Settings" variant="Flat" />
    </div>
  ),
};
