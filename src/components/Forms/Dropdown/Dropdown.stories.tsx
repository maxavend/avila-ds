import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dropdown } from './Dropdown';


const meta = {
  title: 'Components/Forms/Dropdown',
  component: Dropdown,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { size: "M", variant: "Few Results" },
} satisfies Meta<typeof Dropdown>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const Empty: Story = { name: 'Empty State', args: { variant: 'Empty State', emptyText: 'No encontramos resultados. Prueba otra búsqueda.' } };
export const ManyResults: Story = { name: 'Many Results', args: { variant: 'Many Results' } };

export const Custom: Story = { name: 'Custom', args: { variant: 'Custom', role: 'region', 'aria-label': 'Resumen de búsqueda', children: <p>No encontramos proyectos. Prueba con otro nombre.</p> } };
export const AutoHeight: Story = { name: 'Auto Height', args: { variant: 'Auto Height' } };
