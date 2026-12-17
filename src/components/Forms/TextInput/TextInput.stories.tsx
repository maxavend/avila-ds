import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextInput, type TextInputProps } from './TextInput';

/** Implementación reutilizada y adaptada del código fuente, no un mock estático. */
const meta = {
  title: 'Components/Forms/TextInput',
  component: TextInput,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: {"label": "Correo electrónico", "placeholder": "nombre@ejemplo.com"},
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const WithHelp: Story = {
  name: 'With Help',
  args: { label: 'Nombre visible', placeholder: 'Ej. Andrea', helpText: 'Así te verán otras personas.' },
};

export const Error: Story = {
  name: 'With Error',
  args: { label: 'Nombre visible', defaultValue: 'A', state: 'Error', helpText: 'Escribe al menos dos caracteres.' },
};

export const Compact: Story = { name: 'Compact', args: { size: 'M' } };
export const ReadOnly: Story = { name: 'Read Only', args: { label: 'Código de cliente', defaultValue: 'AVL-1024', readOnly: true, placeholder: undefined } };
export const Controlled: Story = { name: 'Controlled', render: (args) => <ControlledTextInput {...args} /> };
function ControlledTextInput(args: TextInputProps) {
  const [value, setValue] = useState(String(args.value ?? ''));
  useEffect(() => { setValue(String(args.value ?? '')); }, [args.value]);
  return <TextInput {...args} value={value} onChange={(event) => { setValue(event.target.value); args.onChange?.(event); }} />;
}
