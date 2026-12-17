import type { Meta, StoryObj } from '@storybook/react-vite';
import { ActionIcon } from './ActionIcon';


const meta = {
  title: 'Components/Actions/ActionIcon',
  component: ActionIcon,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { type: 'button', icon: "Plus", "aria-label": "Agregar" },
} satisfies Meta<typeof ActionIcon>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const WithBadge: Story = {
  args: { icon: 'Bell', 'aria-label': 'Notificaciones: 3 sin leer', badge: { label: '3', isUndefined: false } },
};

export const Disabled: Story = {
  args: { disabled: true, 'aria-label': 'Agregar elemento' },
};

export const Variants: Story = {
  render: args => (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
      {(['Neutral', 'Theme', 'Danger'] as const).map(variant => (
        <div key={variant} style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
          <ActionIcon {...args} variant={variant} aria-label={`Agregar elemento: variante ${variant}`} />
          <span>{variant}</span>
        </div>
      ))}
    </div>
  ),
};
