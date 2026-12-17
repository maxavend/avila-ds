import type { Meta, StoryObj } from '@storybook/react-vite';
import { MotionShowcase } from './docs/foundations/MotionShowcase';

const meta = {
  title: 'Foundations/Motion',
  component: MotionShowcase,
  tags: ['!autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof MotionShowcase>;
export default meta;
type Story = StoryObj<typeof meta>;
// Keep the interactive example in MDX without a duplicate sidebar entry.
export const Playground: Story = { tags: ['!dev'] };
