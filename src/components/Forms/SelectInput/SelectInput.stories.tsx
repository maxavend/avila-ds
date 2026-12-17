import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SelectInput, type SelectInputProps } from './SelectInput';

const countries = [{ value: 'cl', label: 'Chile' }, { value: 'ar', label: 'Argentina' }, { value: 'pe', label: 'Perú' }];
function InteractiveSelect(args: SelectInputProps) {
  const [open, setOpen] = useState(args.isOpen ?? false);
  const initialValue = args.selectedValue !== undefined ? args.selectedValue : args.options?.find(option => option.label === args.value)?.value ?? null;
  const [value, setValue] = useState(initialValue);
  useEffect(() => { setOpen(args.isOpen ?? false); }, [args.isOpen]);
  useEffect(() => { setValue(initialValue); }, [initialValue]);
  return <div className="w-80"><SelectInput {...args} isOpen={open} onOpenChange={(next) => { setOpen(next); args.onOpenChange?.(next); }} selectedValue={value} onOptionSelect={(option) => { setValue(option.value); args.onOptionSelect?.(option); }} /></div>;
}
const meta = {
  title: 'Components/Forms/SelectInput', component: SelectInput, tags: ['!autodocs'],
  argTypes: { searchable: { control: 'boolean' }, children: { control: false } },
  args: { label: 'País', placeholder: 'Selecciona un país', searchable: true, searchPlaceholder: 'Buscar país', options: countries },
  render: (args) => <InteractiveSelect {...args} />,
} satisfies Meta<typeof SelectInput>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Simple: Story = { name: 'Simple Select', args: { label: 'Tema del ejemplo', searchable: false, selectedValue: 'avila', options: [
  { value: 'avila', label: 'Avila' }, { value: 'avila-dark', label: 'Avila Dark' }, { value: 'base', label: 'Base' }, { value: 'base-dark', label: 'Base Dark' },
] } };
export const DisabledOption: Story = { name: 'Unavailable Option', args: { options: [...countries, { value: 'uy', label: 'Uruguay (no disponible)', disabled: true }] } };
export const Error: Story = { name: 'With Error', args: { state: 'Error', helperText: 'Selecciona el país de residencia.' } };
export const Disabled: Story = { name: 'Disabled', args: { state: 'Disabled' } };

export const ReadOnly: Story = { name: 'Read Only', args: { state: 'ReadOnly', selectedValue: 'cl' } };
export const Compact: Story = { name: 'Compact', args: { size: 'M' } };
