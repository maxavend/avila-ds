import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toast } from './Toast';

/** Implementación reutilizada y adaptada del código fuente, no un mock estático. */
const meta = {
  title: 'Components/Feedback/Toast',
  component: Toast,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: {"mainText": "Cambios guardados", "supportingText": "La configuración se actualizó", primaryAction: '', secondaryAction: '', isClosable: false},
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const Success: Story = {
  args: { color: 'Success', primaryAction: '', secondaryAction: '', isClosable: false },
};

export const Dismissible: Story = {
  render: function DismissibleToast(args) {
    const [visible, setVisible] = useState(true);
    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <button type="button" aria-expanded={visible} onClick={() => setVisible(value => !value)}>
          {visible ? 'Cerrar aviso' : 'Mostrar aviso'}
        </button>
        <Toast {...args} open={visible} isClosable onClose={() => setVisible(false)} primaryAction="" secondaryAction="" />
      </div>
    );
  },
};

export const WithAction: Story = {
  render: function UndoableToast(args) {
    const [undone, setUndone] = useState(false);
    return (
      <Toast
        {...args}
        color={undone ? 'Info' : 'Success'}
        mainText={undone ? 'Cambios deshechos' : 'Cambios guardados'}
        supportingText={undone ? 'Puedes aplicar los cambios de nuevo.' : 'Puedes restaurar la configuración anterior.'}
        primaryAction={undone ? 'Rehacer' : 'Deshacer'}
        secondaryAction=""
        isClosable={false}
        onPrimaryAction={() => setUndone(value => !value)}
      />
    );
  },
};
