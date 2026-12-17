import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextArea, type TextAreaProps } from './TextArea';

/** Implementación reutilizada y adaptada del código fuente, no un mock estático. */
const meta = {
  title: 'Components/Forms/TextArea',
  component: TextArea,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: {"label": "Descripción"},
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const WithCounter: Story = { name: 'With Counter', args: { label: 'Descripción del proyecto', maxLength: 120, helpText: 'Describe el propósito en un máximo de 120 caracteres.' } };
export const Error: Story = { name: 'With Error', args: { state: 'Error', helpText: 'Añade una descripción del proyecto.' } };
export const Disabled: Story = { name: 'Disabled', args: { disabled: true } };

export const OverLimit: Story = { name: 'Over Limit', args: { maxLength: 30, defaultValue: 'Este texto supera el máximo de treinta caracteres.', helpText: 'Reduce la descripción a un máximo de 30 caracteres.' } };
export const Controlled: Story = { name: 'Controlled', args: { maxLength: 120 }, render: (args) => <ControlledTextArea {...args} /> };
function ControlledTextArea(args: TextAreaProps) {
  const [value, setValue] = useState(String(args.value ?? ''));
  useEffect(() => { setValue(String(args.value ?? '')); }, [args.value]);
  return <TextArea {...args} value={value} onChange={(event) => { setValue(event.target.value); args.onChange?.(event); }} />;
}
