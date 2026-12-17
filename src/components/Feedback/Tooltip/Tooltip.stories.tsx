import { useId, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tooltip } from './Tooltip';


const meta = {
  title: 'Components/Data Display/Tooltip',
  component: Tooltip,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { open: true, title: "Información", bodyText: "Puedes consultar más detalles aquí" },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  render: function TooltipSurface(args) {
    const id = useId();
    return (
      <span style={{ position: 'relative', display: 'inline-flex', margin: '48px 100px' }}>
        <button type="button" aria-describedby={(args.open ?? args.defaultOpen) ? id : undefined}>Información</button>
        <Tooltip {...args} id={id} />
      </span>
    );
  },
};

export const WithTrigger: Story = {
  render: function TooltipTrigger(args) {
    const id = useId();
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const [dismissed, setDismissed] = useState(false);
    const open = (hovered || focused) && !dismissed;
    return (
      <span
        style={{ position: 'relative', display: 'inline-flex', margin: '48px 100px' }}
        onPointerEnter={() => { setHovered(true); setDismissed(false); }}
        onPointerLeave={() => setHovered(false)}
        onKeyDown={event => { if (event.key === 'Escape') setDismissed(true); }}
      >
        <button
          type="button"
          aria-describedby={open ? id : undefined}
          onFocus={() => { setFocused(true); setDismissed(false); }}
          onBlur={() => setFocused(false)}
        >
          Guardar
        </button>
        <Tooltip {...args} id={id} open={open} position="Bottom" align="Center" title="Guarda los cambios del documento" bodyText="" />
      </span>
    );
  },
};
