import { useEffect, useId, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Radiobutton, type RadiobuttonProps } from './Radiobutton';

function DeliveryOptions(args: RadiobuttonProps) {
  const groupName = useId();
  const [selection, setSelection] = useState(args.isActive === false ? 'pickup' : 'standard');
  useEffect(() => { setSelection(args.isActive === false ? 'pickup' : 'standard'); }, [args.isActive]);
  return <fieldset className="flex flex-col gap-3"><legend className="mb-3">Tipo de entrega</legend>
    <Radiobutton {...args} name={groupName} label={args.label ?? 'Entrega estándar'} isActive={selection === 'standard'} onChange={() => setSelection('standard')} />
    <Radiobutton name={groupName} label="Retiro en tienda" disabled={args.disabled || args.state === 'Disabled'} isActive={selection === 'pickup'} onChange={() => setSelection('pickup')} />
  </fieldset>;
}

const meta = {
  title: 'Components/Forms/Radiobutton', component: Radiobutton, tags: ['!autodocs'],
  args: { label: 'Entrega estándar' },
  render: (args) => <DeliveryOptions {...args} />,
} satisfies Meta<typeof Radiobutton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Disabled: Story = { name: 'Disabled', args: { disabled: true } };

export const Unselected: Story = { name: 'Unselected', args: { isActive: false } };
