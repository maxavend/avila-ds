import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from './Avatar';


const meta = {
  title: 'Components/Data Display/Avatar',
  component: Avatar,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { size: 'L', isFilled: 'Name', initials: 'AP', role: 'img', 'aria-label': 'Andrea Pérez' },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const Fallback: Story = {
  args: { initials: '', 'aria-label': 'Perfil sin imagen' },
};

const profileImage = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" fill="#e6edf1"/><circle cx="80" cy="58" r="30" fill="#527481"/><path d="M22 160a58 58 0 0 1 116 0" fill="#527481"/></svg>')}`;
export const ProfileImage: Story = {
  args: { isFilled: 'Img', src: profileImage, alt: 'Andrea Pérez', role: undefined, 'aria-label': undefined },
};
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      {(['L', 'M', 'S'] as const).map(size => (
        <div key={size} style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
          <Avatar {...args} size={size} />
          <span>{size}</span>
        </div>
      ))}
    </div>
  ),
};
