import type { Meta, StoryObj } from '@storybook/react-vite';
import { LoginPattern } from './Login';

const simulate = () => new Promise<void>(resolve => window.setTimeout(resolve, 900));
const meta = {
  title: 'Patterns/Login',
  component: LoginPattern,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: {
    onSubmit: { control: false },
    onRequestPasswordReset: { control: false },
    initialView: { control: 'select', options: ['login', 'recovery'] },
  },
  args: { onSubmit: simulate, onRequestPasswordReset: simulate },
  decorators: [Story => (
    <div>
      <p className="m-0 bg-primary-background-subtle px-medium py-small text-center font-sans text-body-small text-primary-text-default">Demostración local. Usa datos ficticios: no se autentica ni se envían correos.</p>
      <Story />
    </div>
  )],
} satisfies Meta<typeof LoginPattern>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithError: Story = {
  args: {
    initialEmail: 'persona@ejemplo.com',
    error: 'No se pudo verificar el acceso. Comprueba tus datos e inténtalo de nuevo.',
    onSubmit: async () => { await simulate(); throw new Error('Simulated authentication failure'); },
  },
};
export const Loading: Story = { args: { loading: true, initialEmail: 'persona@ejemplo.com' } };
export const Success: Story = {
  parameters: { docs: { description: { story: 'Completa el formulario con datos ficticios. Tras el envío se muestra el resultado local; no se crea ninguna sesión.' } } },
  args: { initialEmail: 'persona@ejemplo.com' },
};
export const Recovery: Story = { args: { initialView: 'recovery', initialEmail: 'persona@ejemplo.com' } };
