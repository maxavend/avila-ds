import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemeComparison } from './docs/foundations/FoundationSamples';

const meta = {
  title: 'Foundations/Design tokens',
  component: ThemeComparison,
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
} satisfies Meta<typeof ThemeComparison>;
export default meta;
type Story = StoryObj<typeof meta>;
// Preserve shared URLs to the former combined gallery.
export const Galería: Story = { name: 'Theme comparison', tags: ['!dev'] };
