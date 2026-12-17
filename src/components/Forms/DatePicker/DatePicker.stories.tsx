import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { DatePicker, type DatePickerProps } from './DatePicker';

const InteractiveDatePicker = (args: DatePickerProps) => {
  const [date, setDate] = useState<Date | undefined>(args.selectedDate);
  const [range, setRange] = useState<{ from: Date | undefined; to: Date | undefined } | undefined>(args.selectedRange);
  useEffect(() => { setDate(args.selectedDate); }, [args.selectedDate]);
  useEffect(() => { setRange(args.selectedRange); }, [args.selectedRange]);
  return <DatePicker {...args} selectedDate={date} onDateChange={(next) => { setDate(next); args.onDateChange?.(next); }} selectedRange={range} onRangeChange={(next) => { setRange(next); args.onRangeChange?.(next); }} />;
};


const meta = {
  title: 'Components/Forms/DatePicker',
  component: DatePicker,
  tags: ['!autodocs'],
  parameters: { layout: 'centered' },
  args: { label: "Fecha de inicio" },
  render: (args) => <InteractiveDatePicker {...args} />,
} satisfies Meta<typeof DatePicker>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};

export const Range: Story = {
  name: 'Range',
  args: { mode: 'range', label: 'Fechas del viaje', placeholder: 'Selecciona un rango' },
};

export const WithError: Story = {
  name: 'With Error',
  args: { label: 'Fecha de inicio', state: 'Error', helpText: 'Selecciona una fecha de inicio.' },
};

export const ReadOnly: Story = { name: 'Read Only', args: { readOnly: true, selectedDate: new Date(2026, 9, 26), helpText: 'La fecha ya está confirmada.' } };
export const Disabled: Story = { name: 'Disabled', args: { disabled: true, selectedDate: new Date(2026, 9, 26) } };
