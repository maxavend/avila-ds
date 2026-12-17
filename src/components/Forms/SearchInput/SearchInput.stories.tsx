import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchInput, type SearchInputProps } from './SearchInput';

/** Implementación reutilizada y adaptada del código fuente, no un mock estático. */
const meta = {
  title: 'Components/Forms/SearchInput',
  component: SearchInput,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { label: 'Buscar proyectos', 'aria-label': 'Buscar proyectos' },
} satisfies Meta<typeof SearchInput>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const Disabled: Story = { name: 'Disabled', args: { disabled: true } };

export const Compact: Story = { name: 'Compact', args: { size: 'M' } };
export const Controlled: Story = { name: 'Controlled', args: { value: 'Informe' }, render: (args) => <ControlledSearch {...args} /> };
function ControlledSearch(args: SearchInputProps) {
  const [query, setQuery] = useState(String(args.value ?? ''));
  useEffect(() => { setQuery(String(args.value ?? '')); }, [args.value]);
  return <SearchInput {...args} value={query}
    onChange={(event) => { setQuery(event.target.value); args.onChange?.(event); }}
    onClear={() => { setQuery(''); args.onClear?.(); }} />;
}
