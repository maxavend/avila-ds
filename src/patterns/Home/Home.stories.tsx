import type { Meta, StoryObj } from '@storybook/react-vite';
import { HomePattern } from './Home';

const meta = {
  title: 'Patterns/Home',
  component: HomePattern,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
  args: { empty: false, embedded: false },
  render: args => <HomePattern key={String(args.empty)} {...args} />,
  argTypes: {
    empty: { description: 'Estado inicial sin proyectos ni actividad. Las acciones crean contenido local.', control: 'boolean' },
    embedded: { description: 'Integra el patrón bajo el h1 de un AppShell usando encabezado h2 y menor padding.', control: 'boolean' },
    onOpenProject: { description: 'Recibe el identificador del proyecto abierto; la vista rápida también se actualiza localmente.', control: false },
  },
} satisfies Meta<typeof HomePattern>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Empty: Story = { args: { empty: true } };
