import { useId, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs } from './Tabs';
import { TabItem } from "./Atoms/TabItem";

const meta = {
  title: 'Components/Navigation/Tabs',
  component: Tabs,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { defaultValue: "primero", children: <><TabItem label="General" value="primero" /><TabItem label="Detalle" value="segundo" /><TabItem label="Historial" value="tercero" /></> },
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const Contained: Story = {
  args: { styleType: 'Contained' },
};
export const WithPanels: Story = {
  render: function TabsWithPanels(args) {
    const id = useId();
    const [active, setActive] = useState('general');
    const views = [
      { value: 'general', label: 'General', content: 'Resumen del proyecto' },
      { value: 'detalle', label: 'Detalle', content: 'Información del proyecto' },
    ];
    return (
      <div style={{ width: 360, maxWidth: '100%' }}>
        <Tabs {...args} aria-label="Información del proyecto" value={active} onValueChange={setActive}>
          {views.map((view) => (
            <button
              key={view.value}
              type="button"
              role="tab"
              id={`${id}-tab-${view.value}`}
              aria-controls={`${id}-panel-${view.value}`}
              aria-selected={active === view.value}
              tabIndex={active === view.value ? 0 : -1}
              onClick={() => setActive(view.value)}
              className="px-4 py-3 aria-selected:text-primary-text-default focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {view.label}
            </button>
          ))}
        </Tabs>
        {views.map((view) => (
          <div
            key={view.value}
            role="tabpanel"
            id={`${id}-panel-${view.value}`}
            aria-labelledby={`${id}-tab-${view.value}`}
            hidden={active !== view.value}
            tabIndex={0}
            className="p-4"
          >
            {view.content}
          </div>
        ))}
      </div>
    );
  },
};
