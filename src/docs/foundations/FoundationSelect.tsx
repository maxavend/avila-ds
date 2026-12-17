import { useState } from 'react';
import { SelectInput } from '../../components/Forms/SelectInput/SelectInput';

/** Shared DS control for the interactive Foundation references. */
export function FoundationSelect({ label, value, options, onChange }: {
  label: string;
  value: string;
  options: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return <div className="foundation-component-field">
    <SelectInput size="M" label={label} options={options}
      selectedValue={value}
      isOpen={open} onOpenChange={setOpen} onOptionSelect={option => onChange(option.value)} />
  </div>;
}
