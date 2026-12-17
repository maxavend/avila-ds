import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppShellPattern } from './AppShell';
const meta = { title: 'Patterns/App Shell', component: AppShellPattern, tags: ['!autodocs'], parameters: { layout: 'fullscreen' } } satisfies Meta<typeof AppShellPattern>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Dashboard: Story = { args: { initialSection: 'dashboard' } };
export const Settings: Story = { args: { initialSection: 'settings' } };
