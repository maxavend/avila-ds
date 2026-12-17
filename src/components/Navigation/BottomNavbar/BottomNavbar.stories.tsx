import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { BottomNavbar } from './BottomNavbar';
import { Home, Search, UserRound } from "lucide-react";

const meta = {
  title: 'Components/Navigation/BottomNavbar',
  component: BottomNavbar,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { items: [{ id: "inicio", label: "Inicio", icon: <Home size={20} aria-hidden="true" /> }, { id: "buscar", label: "Buscar", icon: <Search size={20} aria-hidden="true" /> }, { id: "cuenta", label: "Cuenta", icon: <UserRound size={20} aria-hidden="true" /> }] },
} satisfies Meta<typeof BottomNavbar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const InitialSelection: Story = {
  args: { defaultActiveId: 'cuenta' },
};

export const Controlled: Story = {
  render: function ControlledNavigation(args) {
    const [activeId, setActiveId] = useState(args.defaultActiveId ?? args.items[0]?.id ?? '');
    const destination = args.items.find(item => item.id === activeId)?.label;
    return (
      <div style={{ width: 360, maxWidth: '100%' }}>
        <BottomNavbar {...args} activeId={activeId} onSelect={setActiveId} />
        <p role="status" style={{ textAlign: 'center', marginTop: 16 }}>Destino seleccionado: {destination}</p>
      </div>
    );
  },
};
