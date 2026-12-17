import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { ToggleButton } from './ToggleButton';


const meta = {
  title: 'Components/Actions/ToggleButton',
  component: ToggleButton,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { type: 'button', label: "Notificaciones", isActive: true, 'aria-pressed': true },
} satisfies Meta<typeof ToggleButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  render: function Playground(args) {
    const [, updateArgs] = useArgs();
    return <ToggleButton {...args} aria-pressed={args.isActive ?? false} onClick={event => {
      updateArgs({ isActive: !args.isActive });
      args.onClick?.(event);
    }} />;
  },
};

export const Controlled: Story = {
  render: function ControlledSelection(args) {
    const [active, setActive] = useState(false);
    return <ToggleButton {...args} type="button" label="Solo favoritos" isActive={active} aria-pressed={active} onClick={() => setActive(value => !value)} />;
  },
};

export const Disabled: Story = { args: { disabled: true, 'aria-pressed': true } };

export const Variants: Story = {
  render: args => (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
      {(['Default', 'Outline'] as const).map(variant => (
        <div key={variant} style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
          <span>{variant}</span>
          <ToggleButton {...args} variant={variant} label="Solo favoritos" isActive={false} aria-pressed={false} />
          <ToggleButton {...args} variant={variant} label="Solo favoritos" isActive aria-pressed />
        </div>
      ))}
    </div>
  ),
};
