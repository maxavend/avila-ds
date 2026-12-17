import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { IconToggleButton } from './IconToggleButton';


const meta = {
  title: 'Components/Actions/IconToggleButton',
  component: IconToggleButton,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { icon: "Heart", "aria-label": "Favorito" },
} satisfies Meta<typeof IconToggleButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  render: function Playground(args) {
    const [, updateArgs] = useArgs();
    return <IconToggleButton {...args} onClick={event => {
      updateArgs({ isActive: !args.isActive });
      args.onClick?.(event);
    }} />;
  },
};

export const Controlled: Story = {
  render: function ControlledSelection(args) {
    const [active, setActive] = useState(false);
    return <IconToggleButton {...args} aria-label="Favorito" isActive={active} onClick={() => setActive(value => !value)} />;
  },
};

export const Disabled: Story = {
  args: { disabled: true, isActive: true },
};

export const Variants: Story = {
  render: args => (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
      {(['Primary', 'Secondary', 'Outline'] as const).map(variant => (
        <div key={variant} style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
          <span>{variant}</span>
          <IconToggleButton {...args} variant={variant} isActive={false} aria-label={`Favorito: variante ${variant}`} />
          <IconToggleButton {...args} variant={variant} isActive aria-label={`Favorito: variante ${variant}`} />
        </div>
      ))}
    </div>
  ),
};
