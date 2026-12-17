import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox, type CheckboxProps } from './Checkbox';

function InteractiveCheckbox(args: CheckboxProps) {
  const [checked, setChecked] = useState(args.checked ?? args.isActive ?? false);
  const [indeterminate, setIndeterminate] = useState(args.isIndeterminate ?? false);
  useEffect(() => { setIndeterminate(args.isIndeterminate ?? false); }, [args.isIndeterminate]);
  useEffect(() => { setChecked(args.checked ?? args.isActive ?? false); }, [args.checked, args.isActive]);
  return <Checkbox {...args} checked={checked} isIndeterminate={indeterminate} onChange={(event) => { setChecked(event.target.checked); setIndeterminate(false); args.onChange?.(event); }} />;
}

const meta = {
  title: 'Components/Forms/Checkbox',
  component: Checkbox,
  tags: ['!autodocs'],
  args: { label: 'Acepto las condiciones', isActive: false },
  render: (args) => <InteractiveCheckbox {...args} />,
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Indeterminate: Story = { name: 'Indeterminate', args: { label: 'Seleccionar todos los documentos', isIndeterminate: true } };
export const Disabled: Story = { name: 'Disabled', args: { disabled: true } };

export const Checked: Story = { name: 'Checked', args: { isActive: true } };
