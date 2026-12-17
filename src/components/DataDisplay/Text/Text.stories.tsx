import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from './Text';


const meta = {
  title: 'Components/Data Display/Text',
  component: Text,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { children: "Tipografía de interfaz para textos legibles y consistentes." },
} satisfies Meta<typeof Text>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const Heading: Story = {
  args: { as: 'h2', variant: 'heading-lg', children: 'Preferencias de notificación' },
};
export const Truncated: Story = {
  args: { truncate: 2, style: { maxWidth: 280 }, children: 'Elige las novedades que quieres recibir y revisa las preferencias de cada canal. Puedes cambiarlas en cualquier momento desde tu cuenta.' },
};
