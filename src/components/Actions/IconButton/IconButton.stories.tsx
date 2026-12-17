import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from './IconButton';


const meta = {
  title: 'Components/Actions/IconButton',
  component: IconButton,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { type: 'button', icon: "Search", "aria-label": "Buscar" },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const Loading: Story = {
  args: { loading: true, 'aria-label': 'Buscando' },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Variants: Story = {
  render: args => (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
      {(['Primary', 'Secondary', 'Tertiary', 'Subtle', 'Neutral', 'Shadowed', 'Danger'] as const).map(variant => (
        <div key={variant} style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
          <IconButton {...args} variant={variant} aria-label={`Buscar: variante ${variant}`} />
          <span>{variant}</span>
        </div>
      ))}
    </div>
  ),
};
