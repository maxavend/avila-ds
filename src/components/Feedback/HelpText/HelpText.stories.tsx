import type { Meta, StoryObj } from '@storybook/react-vite';
import { HelpText } from './HelpText';


const meta = {
  title: 'Components/Forms/HelpText',
  component: HelpText,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { children: "Puedes editar esta información más adelante" },
} satisfies Meta<typeof HelpText>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const Error: Story = {
  name: 'Error',
  args: { state: 'Error', children: 'Introduce los seis dígitos del código.' },
};

export const Success: Story = {
  name: 'Success',
  args: { state: 'Success', children: 'El código se ha verificado.' },
};

export const WithoutIcon: Story = { name: 'Without Icon', args: { hasIcon: false } };
export const Disabled: Story = { name: 'Disabled', args: { state: 'Disabled', children: 'Podrás cambiar este dato al verificar tu cuenta.' } };
