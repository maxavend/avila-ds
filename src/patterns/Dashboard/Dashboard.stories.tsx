import type { Meta, StoryObj } from '@storybook/react-vite';
import { DashboardPattern } from './Dashboard';

const meta = {
  title: 'Patterns/Dashboard',
  component: DashboardPattern,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
  args: { loading: false, embedded: false },
} satisfies Meta<typeof DashboardPattern>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Empty: Story = { args: { projects: [] } };
export const Loading: Story = { args: { loading: true } };
