import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch, type SwitchProps } from './Switch';


function InteractiveSwitch(args: SwitchProps) {
  const [active, setActive] = useState(args.isActive ?? false);
  useEffect(() => { setActive(args.isActive ?? false); }, [args.isActive]);
  return <Switch {...args} isActive={active} onToggle={(next) => { setActive(next); args.onToggle?.(next); }} />;
}

const meta = {
  title: 'Components/Forms/Switch',
  component: Switch,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { label: 'Recibir novedades' },
  render: (args) => <InteractiveSwitch {...args} />,
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const Disabled: Story = { name: 'Disabled', args: { disabled: true } };

export const Active: Story = { name: 'Active', args: { isActive: true } };
export const Uncontrolled: Story = { name: 'Uncontrolled', render: (args) => <Switch {...args} isActive={undefined} /> };
