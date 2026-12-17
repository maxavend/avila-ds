import type { Meta, StoryObj } from '@storybook/react-vite';
import { PasswordInput } from './PasswordInput';

/** Implementación reutilizada y adaptada del código fuente, no un mock estático. */
const meta = {
  title: 'Components/Forms/PasswordInput',
  component: PasswordInput,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: {"label": "Contraseña"},
} satisfies Meta<typeof PasswordInput>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const WithHelp: Story = { name: 'With Requirements', args: { autoComplete: 'new-password', helpText: 'Usa al menos 12 caracteres.' } };
export const Error: Story = { name: 'With Error', args: { state: 'Error', helpText: 'La contraseña no coincide. Vuelve a intentarlo.' } };
export const Disabled: Story = { name: 'Disabled', args: { disabled: true } };

export const Compact: Story = { name: 'Compact', args: { size: 'M' } };
export const ReadOnly: Story = { name: 'Read Only', args: { defaultValue: 'Ejemplo-de-contraseña', readOnly: true, helpText: 'Puedes revisar la visibilidad de este valor de ejemplo.' } };
