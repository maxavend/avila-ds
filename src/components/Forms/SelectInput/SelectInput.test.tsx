// @vitest-environment happy-dom
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SelectInput, type SelectInputProps, type SelectInputSearchOption } from './SelectInput';

afterEach(cleanup);

const countries: SelectInputSearchOption[] = [
  { value: 'cl', label: 'Chile' },
  { value: 'pe', label: 'Perú', searchText: 'Lima' },
  { value: 'ar', label: 'Argentina' },
];

function ControlledChoice({ initialSelection = 'cl', ...props }: SelectInputProps & { initialSelection?: string | null }) {
  const [selected, setSelected] = useState<string | null>(initialSelection);
  return <SelectInput label="País" options={countries} {...props} selectedValue={selected}
    onOptionSelect={option => { setSelected(option.value); props.onOptionSelect?.(option); }} />;
}
const submittedValue = (form: HTMLFormElement, name = 'country') => new FormData(form).get(name);
const selectedText = (control: HTMLElement) => control instanceof HTMLInputElement ? control.value : control.textContent;
async function expectClosed(control: HTMLElement) {
  await waitFor(() => expect(control.getAttribute('aria-expanded')).toBe('false'));
  await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull());
}

for (const searchable of [false, true]) {
  describe(searchable ? 'Select Input — searchable Combobox' : 'Select Input — simple Select', () => {
    it('associates label, help, error and required with the actual control', () => {
      const { container } = render(<form>
        <SelectInput searchable={searchable} label="País" options={countries} name="country" inputId="country-field"
          selectedValue={null} required state="Error" helperText="Selecciona el país de residencia." />
      </form>);
      const control = screen.getByRole('combobox', { name: 'País' });
      expect(control.id).toBe('country-field');
      // getByLabelText includes the aria-hidden visual asterisk in raw text;
      // the role query above verifies the accessible name, and labels verifies
      // the native label association independently of that decoration.
      const labels = (control as HTMLInputElement | HTMLButtonElement).labels;
      expect(Array.from(labels ?? []).some(label => label.htmlFor === control.id)).toBe(true);
      expect(control.getAttribute('aria-required')).toBe('true');
      expect(control.getAttribute('aria-invalid')).toBe('true');
      const descriptions = control.getAttribute('aria-describedby')?.split(/\s+/).map(id => document.getElementById(id)?.textContent).join(' ');
      expect(descriptions).toContain('Selecciona el país de residencia.');
      expect(container.querySelector('form')!.checkValidity()).toBe(false);
    });

    it('passes an explicit accessible name from the root to the control', () => {
      render(<SelectInput searchable={searchable} aria-label="País de envío" options={countries} />);
      const control = screen.getByRole('combobox', { name: 'País de envío' });
      expect(control.getAttribute('aria-label')).toBe('País de envío');
    });

    it('uses option identity for duplicate labels and native form submission', async () => {
      const user = userEvent.setup();
      const onSelect = vi.fn();
      const duplicates = [{ value: 'north', label: 'Oficina' }, { value: 'south', label: 'Oficina' }];
      const { container } = render(<form>
        <ControlledChoice searchable={searchable} options={duplicates} initialSelection="south" name="office" onOptionSelect={onSelect} />
      </form>);
      const form = container.querySelector('form')!;
      expect(submittedValue(form, 'office')).toBe('south');
      await user.click(screen.getByRole('combobox', { name: 'País' }));
      const options = await screen.findAllByRole('option', { name: 'Oficina' });
      expect(options).toHaveLength(2);
      expect(options[0].getAttribute('aria-selected')).toBe('false');
      expect(options[1].getAttribute('aria-selected')).toBe('true');
      await user.click(options[0]);
      await waitFor(() => expect(submittedValue(form, 'office')).toBe('north'));
      expect(onSelect.mock.calls.at(-1)?.[0].value).toBe('north');
    });

    it('closes on Escape without committing a highlighted alternative', async () => {
      const user = userEvent.setup();
      const onSelect = vi.fn();
      const { container } = render(<form><ControlledChoice searchable={searchable} name="country" onOptionSelect={onSelect} /></form>);
      const control = screen.getByRole('combobox', { name: 'País' });
      await user.click(control);
      await screen.findByRole('listbox');
      await user.keyboard('{ArrowDown}{Escape}');
      await expectClosed(control);
      expect(onSelect).not.toHaveBeenCalled();
      expect(submittedValue(container.querySelector('form')!)).toBe('cl');
      expect(selectedText(control)).toContain('Chile');
    });

    it('tabs past the popup once and does not restore focus over the next control', async () => {
      const user = userEvent.setup();
      render(<><ControlledChoice searchable={searchable} /><button type="button">Siguiente campo</button></>);
      const control = screen.getByRole('combobox', { name: 'País' });
      await user.click(control);
      const options = await screen.findAllByRole('option');
      // Simple Select may use one roving tab stop; a Combobox keeps virtual focus.
      expect(options.filter(option => option.tabIndex >= 0).length).toBeLessThanOrEqual(searchable ? 0 : 1);
      await user.tab();
      const next = screen.getByRole('button', { name: 'Siguiente campo' });
      await expectClosed(control);
      await waitFor(() => expect(document.activeElement).toBe(next));
    });

    it('does not open or change a readonly selection', async () => {
      const user = userEvent.setup();
      const onSelect = vi.fn();
      const { container } = render(<form><ControlledChoice searchable={searchable} name="country" readOnly onOptionSelect={onSelect} /></form>);
      const control = screen.getByRole('combobox', { name: 'País' });
      expect(control.getAttribute('aria-readonly')).toBe('true');
      await user.click(control);
      await user.keyboard('{ArrowDown}{Enter}');
      expect(control.getAttribute('aria-expanded')).toBe('false');
      expect(screen.queryByRole('listbox')).toBeNull();
      expect(selectedText(control)).toContain('Chile');
      expect(submittedValue(container.querySelector('form')!)).toBe('cl');
      expect(onSelect).not.toHaveBeenCalled();
    });

    it('omits disabled fields from keyboard focus and form data', async () => {
      const user = userEvent.setup();
      const { container } = render(<form><ControlledChoice searchable={searchable} disabled name="country" /><button type="button">Continuar</button></form>);
      const control = screen.getByRole('combobox', { name: 'País' });
      expect((control as HTMLInputElement | HTMLButtonElement).disabled).toBe(true);
      await user.tab();
      expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Continuar' }));
      expect(submittedValue(container.querySelector('form')!)).toBeNull();
    });
  });
}

describe('Select Input — keyboard and pointer behavior', () => {
  it('opens a simple Select with the keyboard and submits the selected ID', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const { container } = render(<form><ControlledChoice name="country" onOptionSelect={onSelect} /></form>);
    const control = screen.getByRole('combobox', { name: 'País' });
    await user.tab();
    expect(document.activeElement).toBe(control);
    await user.keyboard('{ArrowDown}');
    await screen.findByRole('listbox');
    await user.keyboard('{ArrowDown}{Enter}');
    await expectClosed(control);
    expect(selectedText(control)).toContain('Perú');
    expect(submittedValue(container.querySelector('form')!)).toBe('pe');
    expect(onSelect.mock.calls.at(-1)?.[0]).toMatchObject({ value: 'pe', label: 'Perú' });
  });

  it('preserves the selected label when opening searchable options', async () => {
    const user = userEvent.setup();
    render(<ControlledChoice searchable />);
    const input = screen.getByRole<HTMLInputElement>('combobox', { name: 'País' });
    expect(input.value).toBe('Chile');
    await user.click(input);
    await screen.findByRole('listbox');
    expect(input.value).toBe('Chile');
    expect(screen.getByRole('option', { name: 'Chile' }).getAttribute('aria-selected')).toBe('true');
    expect(screen.getAllByRole('option')).toHaveLength(countries.length);
  });

  it('filters without accents, supports searchText and communicates empty results', async () => {
    const user = userEvent.setup();
    render(<ControlledChoice searchable />);
    const input = screen.getByRole<HTMLInputElement>('combobox', { name: 'País' });
    await user.click(input);
    const emptyStatus = screen.getByRole('status');
    expect(emptyStatus.childNodes.length).toBe(0);
    await user.clear(input);
    await user.type(input, 'peru');
    expect(await screen.findAllByRole('option')).toHaveLength(1);
    expect(screen.getByRole('option', { name: 'Perú' })).toBeDefined();
    await user.clear(input);
    await user.type(input, 'Lima');
    expect(await screen.findAllByRole('option')).toHaveLength(1);
    expect(screen.getByRole('option', { name: 'Perú' })).toBeDefined();
    await user.clear(input);
    await user.type(input, 'zzzz');
    await waitFor(() => expect(screen.queryAllByRole('option')).toHaveLength(0));
    expect(await screen.findByText(/no encontramos opciones/i)).toBeDefined();
    expect(screen.getByRole('status')).toBe(emptyStatus);
    await user.clear(input);
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(countries.length));
    expect(screen.getByRole('status')).toBe(emptyStatus);
    expect(emptyStatus.childNodes.length).toBe(0);
  });

  it('does not select a disabled match by pointer or keyboard', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const options = [{ value: 'cl', label: 'Chile' }, { value: 'ar', label: 'Argentina', disabled: true }];
    const { container } = render(<form><ControlledChoice searchable name="country" options={options} onOptionSelect={onSelect} /></form>);
    const input = screen.getByRole('combobox', { name: 'País' });
    await user.click(input);
    await user.clear(input);
    await user.type(input, 'Argentina');
    const unavailable = await screen.findByRole('option', { name: 'Argentina' });
    expect(unavailable.getAttribute('aria-disabled')).toBe('true');
    await user.click(unavailable);
    await user.keyboard('{ArrowDown}{Enter}');
    expect(onSelect).not.toHaveBeenCalled();
    expect(submittedValue(container.querySelector('form')!)).toBe('cl');
  });

  for (const searchable of [false, true]) {
    it(`toggles and reopens with repeated clicks on the same ${searchable ? 'chevron' : 'trigger'}`, async () => {
      const user = userEvent.setup();
      render(<ControlledChoice searchable={searchable} />);
      const control = screen.getByRole('combobox', { name: 'País' });
      const trigger = searchable ? screen.getByRole('button', { name: 'Mostrar opciones' }) : control;
      await user.click(trigger);
      await screen.findByRole('listbox');
      expect(control.getAttribute('aria-expanded')).toBe('true');
      await user.click(trigger);
      await expectClosed(control);
      await user.click(trigger);
      await screen.findByRole('listbox');
      expect(control.getAttribute('aria-expanded')).toBe('true');
    });
  }

  it('honors controlled opening instead of maintaining an independent popup state', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    const { rerender } = render(<SelectInput label="País" options={countries} isOpen={false} onOpenChange={onOpenChange} />);
    const control = screen.getByRole('combobox', { name: 'País' });
    await user.click(control);
    expect(onOpenChange.mock.calls.some(([open]) => open === true)).toBe(true);
    expect(control.getAttribute('aria-expanded')).toBe('false');
    rerender(<SelectInput label="País" options={countries} isOpen onOpenChange={onOpenChange} />);
    await screen.findByRole('listbox');
    expect(control.getAttribute('aria-expanded')).toBe('true');
    await user.keyboard('{Escape}');
    expect(onOpenChange.mock.calls.some(([open]) => open === false)).toBe(true);
  });
});
