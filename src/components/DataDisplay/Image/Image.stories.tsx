import type { Meta, StoryObj } from '@storybook/react-vite';
import { Image } from './Image';


const meta = {
  title: 'Components/Data Display/Image',
  component: Image,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { isFilled: false, alt: "Imagen de muestra" },
} satisfies Meta<typeof Image>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

// Recurso embebido para que los ejemplos funcionen sin peticiones externas.
const sampleImage = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160" viewBox="0 0 240 160"><rect width="240" height="160" fill="#e9edf2"/><path d="M0 160 85 50l65 70 40-45 50 85" fill="#46656f"/><circle cx="180" cy="38" r="16" fill="#e6ad53"/></svg>')}`;
export const Filled: Story = {
  args: { isFilled: true, src: sampleImage, size: '4XL', alt: 'Ilustración de montañas y sol' },
};
export const Contained: Story = {
  args: { ...Filled.args, objectFit: 'contain' },
};
