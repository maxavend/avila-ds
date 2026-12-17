import * as React from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Select } from '@base-ui/react/select';
import { Combobox } from '@base-ui/react/combobox';
import { cn } from '../../../lib/utils';
import { useScrollFade } from '../../../lib/useScrollFade';
import { HelpText, type HelpTextState } from '../../Feedback/HelpText/HelpText';
import { useHelpTextPresence } from '../../Feedback/HelpText/useHelpTextPresence';
import { Icon, type IconName } from '../../DataDisplay/Icon/Icon';
import type { SelectInputSearchOption } from './selectInputTypes';
import './select-input.css';

export type { SelectInputSearchOption } from './selectInputTypes';
export type SelectInputSize = 'L' | 'M';
export type SelectInputState = 'Default' | 'Error' | 'Success' | 'Disabled' | 'ReadOnly';

export interface SelectInputProps<T extends SelectInputSearchOption = SelectInputSearchOption> extends React.HTMLAttributes<HTMLDivElement> {
  size?: SelectInputSize;
  state?: SelectInputState;
  label?: string;
  isMandatory?: boolean;
  placeholder?: string;
  /** Identificador de la opción elegida. Preferible a controlar por etiqueta. */
  selectedValue?: string | null;
  /** Compatibilidad: etiqueta del valor seleccionado. Usa selectedValue para IDs. */
  value?: string;
  helperText?: string;
  icon?: IconName | React.ReactNode;
  /** Apertura controlada opcional; sin esta prop se gestiona internamente. */
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  searchable?: boolean;
  options?: readonly T[];
  onOptionSelect?: (option: T) => void;
  searchPlaceholder?: string;
  /** Nombre y validación del campo enviado en un formulario. */
  name?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  /** ID del control nativo. id se conserva como ID del contenedor. */
  inputId?: string;
  /** Contenido avanzado con Select.Item/Combobox.Item de Base UI; prefiere options. */
  children?: React.ReactNode;
}

const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es').trim();
const popupClass = ({ open, transitionStatus }: { open: boolean; transitionStatus: string | undefined }) => cn('t-dropdown select-input-popup', open && transitionStatus !== 'starting' && 'is-open', !open && 'is-closing');

/** Select-only and editable combobox share the same visual and form contract. */
export function SelectInput<T extends SelectInputSearchOption = SelectInputSearchOption>({
  size = 'L', state = 'Default', label, isMandatory = false, placeholder = 'Selecciona una opción',
  selectedValue, value, helperText, icon, isOpen, onOpenChange, searchable = false, options = [],
  onOptionSelect, searchPlaceholder = 'Buscar una opción', name, required = false, disabled = false,
  readOnly = false, inputId, children, className, ref,
  'aria-label': ariaLabel, 'aria-labelledby': labelledBy, 'aria-describedby': describedBy,
  ...props
}: SelectInputProps<T> & { ref?: React.Ref<HTMLDivElement> }) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollRef = useScrollFade();
  const generatedId = React.useId();
  const controlId = inputId ?? `${generatedId}-control`;
  const labelId = `${generatedId}-label`;
  const helpId = `${generatedId}-help`;
  const [internalOpen, setInternalOpen] = React.useState(false);
  const [internalSelection, setInternalSelection] = React.useState<T | null>(null);
  const isDisabled = disabled || state === 'Disabled';
  const isReadOnly = readOnly || state === 'ReadOnly';
  const open = (isOpen ?? internalOpen) && !isDisabled && !isReadOnly;
  const controlled = selectedValue !== undefined || value !== undefined;
  const selected = selectedValue !== undefined
    ? options.find(option => option.value === selectedValue) ?? null
    : value !== undefined ? options.find(option => option.label === value) ?? null : internalSelection;
  const [portalTheme, setPortalTheme] = React.useState({ brand: 'avila', appearance: 'light' });
  React.useImperativeHandle(ref, () => containerRef.current!);
  React.useLayoutEffect(() => {
    if (!open) return;
    const readTheme = () => {
      const brand = containerRef.current?.closest<HTMLElement>('[data-brand]')?.dataset.brand ?? 'avila';
      const appearance = containerRef.current?.closest<HTMLElement>('[data-appearance]')?.dataset.appearance ?? 'light';
      setPortalTheme(previous => previous.brand === brand && previous.appearance === appearance ? previous : { brand, appearance });
    };
    readTheme();
    const observer = new MutationObserver(readTheme);
    observer.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['data-brand', 'data-appearance'] });
    return () => observer.disconnect();
  }, [open]);
  function changeOpen(next: boolean) {
    if (next && (isDisabled || isReadOnly)) return;
    if (isOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  }
  function changeValue(next: T | null) {
    if (isDisabled || isReadOnly) return;
    if (!controlled) setInternalSelection(next);
    if (next) onOptionSelect?.(next);
  }
  const helpState: HelpTextState = state === 'Error' ? 'Error' : state === 'Success' ? 'Success' : isDisabled ? 'Disabled' : 'Default';
  const disclosure = useHelpTextPresence({ open: Boolean(helperText), children: helperText, state: helpState });
  const controlAttributes = {
    id: controlId,
    'aria-label': ariaLabel ?? (!label && !labelledBy ? placeholder : undefined),
    'aria-labelledby': labelledBy ?? (label ? labelId : undefined),
    'aria-describedby': [describedBy, helperText ? helpId : undefined].filter(Boolean).join(' ') || undefined,
    'aria-invalid': state === 'Error' || undefined,
    'aria-required': required || isMandatory || undefined,
    'aria-readonly': isReadOnly || undefined,
  };
  const leading = icon ? <span className="select-input-leading" aria-hidden="true">{typeof icon === 'string' ? <Icon name={icon as IconName} size={20} /> : icon}</span> : null;
  const fieldLabel = label && <label htmlFor={controlId} id={labelId} className="select-input-label">{label}{(required || isMandatory) && <span aria-hidden="true" className="select-input-required"> *</span>}</label>;
  const popupTheme = { 'data-brand': portalTheme.brand, 'data-appearance': portalTheme.appearance };
  const common = { value: selected, onValueChange: changeValue, open, onOpenChange: changeOpen, name, required: required || isMandatory, disabled: isDisabled, readOnly: isReadOnly, isItemEqualToValue: (a: T, b: T) => a.value === b.value, itemToStringLabel: (item: T) => item.label, itemToStringValue: (item: T) => item.value };
  const fieldContent = searchable ? <Combobox.Root<T> {...common} items={options} autoHighlight filter={(item, query) => normalize(`${item.label} ${item.value} ${item.searchText ?? ''}`).includes(normalize(query))}>
    {fieldLabel}
    <Combobox.InputGroup className="t-input select-input-control">
      {leading}
      <Combobox.Input {...controlAttributes} placeholder={searchPlaceholder} className="select-input-text" />
      <Combobox.Trigger className="select-input-toggle" tabIndex={-1} aria-label="Mostrar opciones"><ChevronDown size={20} className="t-chevron" data-open={open} aria-hidden="true" /></Combobox.Trigger>
    </Combobox.InputGroup>
    <Combobox.Portal><Combobox.Positioner className="select-input-positioner" side="bottom" align="start" sideOffset={8} collisionPadding={8} {...popupTheme}>
      <Combobox.Popup className={popupClass} data-origin="top-left">
        <Combobox.Empty role="status"><span className="select-input-empty">No encontramos opciones</span></Combobox.Empty>
        <Combobox.List ref={scrollRef} className="select-input-list custom-scrollbar ds-scroll-fade">{children ?? ((option: T) => <Combobox.Item key={option.value} value={option} disabled={option.disabled} className="select-input-option" data-size={size}>
          <span>{option.label}</span><Combobox.ItemIndicator className="select-input-check"><Check size={18} aria-hidden="true" /></Combobox.ItemIndicator>
        </Combobox.Item>)}</Combobox.List>
      </Combobox.Popup>
    </Combobox.Positioner></Combobox.Portal>
  </Combobox.Root> : <Select.Root<T> {...common} items={options} modal={false}>
    {fieldLabel}
    <Select.Trigger {...controlAttributes} className="t-input select-input-control">
      {leading}<Select.Value className="select-input-value" placeholder={placeholder}>{selected?.label ?? value ?? placeholder}</Select.Value><Select.Icon className="select-input-leading"><ChevronDown size={20} className="t-chevron" data-open={open} aria-hidden="true" /></Select.Icon>
    </Select.Trigger>
    <Select.Portal><Select.Positioner className="select-input-positioner" side="bottom" align="start" sideOffset={8} collisionPadding={8} alignItemWithTrigger={false} {...popupTheme}>
      <Select.Popup className={popupClass} data-origin="top-left"><Select.List ref={scrollRef} className="select-input-list custom-scrollbar ds-scroll-fade">
        {children ?? options.map(option => <Select.Item key={option.value} value={option} disabled={option.disabled} label={option.label} className="select-input-option" data-size={size}>
          <Select.ItemText>{option.label}</Select.ItemText><Select.ItemIndicator className="select-input-check"><Check size={18} aria-hidden="true" /></Select.ItemIndicator>
        </Select.Item>)}
        {!children && !options.length && <p className="select-input-empty" role="status">No hay opciones disponibles</p>}
      </Select.List></Select.Popup>
    </Select.Positioner></Select.Portal>
  </Select.Root>;
  return <div {...props} ref={containerRef} data-size={size} data-state={isDisabled ? 'Disabled' : isReadOnly ? 'ReadOnly' : state} data-open={open || undefined} className={cn('select-input-field', className)}>
    {fieldContent}
    <div className="ds-disclosure-text" data-state={helperText ? 'open' : 'closed'} aria-hidden={!helperText} ref={disclosure.disclosureRef}><div className="ds-disclosure-text__content">{disclosure.isMounted && <HelpText id={helpId} state={disclosure.state} className="select-input-help">{disclosure.children}</HelpText>}</div></div>
  </div>;
}
SelectInput.displayName = 'SelectInput';
