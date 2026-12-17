import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { DateRange } from 'react-day-picker';
import { Calendar, type CalendarProps } from './Calendar';

const meta = {
  title: 'Components/Forms/Calendar', component: Calendar, tags: ['!autodocs'],
} satisfies Meta<typeof Calendar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  render: (args) => <SingleCalendar {...args} />,
};
function SingleCalendar(args: CalendarProps) {
  const [date, setDate] = useState<Date>();
  return <div className="w-80"><Calendar {...args} mode="single" selected={date} onSelect={setDate} aria-label="Fecha de inicio" /></div>;
}
export const Range: Story = { name: 'Range', render: (args) => <RangeCalendar {...args} /> };
function RangeCalendar(args: CalendarProps) {
  const [range, setRange] = useState<DateRange>();
  return <div className="w-80"><Calendar {...args} mode="range" selected={range} onSelect={setRange} aria-label="Fechas del viaje" /></div>;
}

export const MonthView: Story = { name: 'Month View', args: { initialView: 'Month' }, render: (args) => <SingleCalendar {...args} /> };
export const YearView: Story = { name: 'Year View', args: { initialView: 'Year' }, render: (args) => <SingleCalendar {...args} /> };
export const UnavailableDates: Story = { name: 'Unavailable Dates', args: { disabled: { dayOfWeek: [0, 6] } }, render: (args) => <SingleCalendar {...args} /> };
