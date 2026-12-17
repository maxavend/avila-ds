import type { Meta, StoryObj } from '@storybook/react-vite';
import { Divider } from './Divider';

/** Implementación reutilizada y adaptada del código fuente, no un mock estático. */
const meta = {
  title: 'Components/Data Display/Divider',
  component: Divider,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: {},
  decorators: [(Story) => <div style={{ width: 320, maxWidth: '100%' }}><Story /></div>],
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const WithLabel: Story = {
  args: { text: 'O bien' },
};
export const Vertical: Story = {
  args: { position: 'Vertical' },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'stretch', gap: 16, height: 64 }}>
      <span>Grupo anterior</span>
      <Divider {...args} />
      <span>Grupo siguiente</span>
    </div>
  ),
};
