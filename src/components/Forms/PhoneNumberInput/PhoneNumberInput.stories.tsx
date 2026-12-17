import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { PhoneNumberInput, type PhoneNumberInputProps } from './PhoneNumberInput';

function InteractivePhone(args: PhoneNumberInputProps) {
  const [value, setValue] = useState(args.value ?? '');
  const [code, setCode] = useState(args.code ?? '+56');
  useEffect(() => { setValue(args.value ?? ''); }, [args.value]);
  useEffect(() => { setCode(args.code ?? '+56'); }, [args.code]);
  return <PhoneNumberInput {...args} value={value} code={code} onChange={(next) => { setValue(next); args.onChange?.(next); }} onCodeChange={(next) => { setCode(next); args.onCodeChange?.(next); }} />;
}

const meta = {
  title: 'Components/Forms/PhoneNumberInput', component: PhoneNumberInput, tags: ['!autodocs'],
  args: { label: 'Número de teléfono', code: '+56' },
  render: (args) => <InteractivePhone {...args} />,
} satisfies Meta<typeof PhoneNumberInput>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const FixedCountry: Story = { name: 'Fixed Country', args: { hasDropdown: false, helpText: 'Número de Chile, incluido el prefijo +56.' } };
export const Error: Story = { name: 'With Error', args: { state: 'Error', helpText: 'Revisa el prefijo y el número de teléfono.' } };
export const Disabled: Story = { name: 'Disabled', args: { disabled: true } };

export const Compact: Story = { name: 'Compact', args: { size: 'M' } };
