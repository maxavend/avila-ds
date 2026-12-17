import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumb } from './Breadcrumb';


const meta = {
  title: 'Components/Navigation/Breadcrumb',
  component: Breadcrumb,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { 'aria-label': 'Ruta de navegación', items: [{ label: "Inicio", href: "?path=/story/get-started-welcome--bienvenida" }, { label: "Biblioteca", href: "?path=/docs/get-started-overview--docs" }, { label: "Botones", isActive: true, 'aria-current': 'page' }] },
} satisfies Meta<typeof Breadcrumb>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const Short: Story = {
  args: { items: [{ label: 'Inicio', href: '?path=/story/get-started-welcome--bienvenida' }, { label: 'Biblioteca', isActive: true, 'aria-current': 'page' }] },
};
