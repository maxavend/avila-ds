// API pública: componentes incluidos en el catálogo seleccionado de Figma.
// Mantén internos los átomos, hooks y utilidades que no tengan un contrato propio.

export { ActionIcon } from './Actions/ActionIcon/ActionIcon';
export type { ActionIconProps, ActionIconSize, ActionIconState, ActionIconVariant } from './Actions/ActionIcon/ActionIcon';

export { Button } from './Actions/Button/Button';
export type { ButtonProps, ButtonSize, ButtonState, ButtonVariant } from './Actions/Button/Button';

export { IconButton } from './Actions/IconButton/IconButton';
export type { IconButtonProps, IconButtonSize, IconButtonVariant } from './Actions/IconButton/IconButton';

export { IconToggleButton } from './Actions/IconToggleButton/IconToggleButton';
export type { IconToggleButtonProps } from './Actions/IconToggleButton/IconToggleButton';

export { KeyButton } from './Actions/KeyButton/KeyButton';
export type { KeyButtonProps, KeyButtonState, KeyButtonVariant } from './Actions/KeyButton/KeyButton';

export { ToggleButton } from './Actions/ToggleButton/ToggleButton';
export type { ToggleButtonProps, ToggleButtonSize, ToggleButtonState, ToggleButtonVariant } from './Actions/ToggleButton/ToggleButton';

export { Spinner } from './Feedback/Spinner/Spinner';
export type { SpinnerColor, SpinnerProps, SpinnerSize } from './Feedback/Spinner/Spinner';

export { Tooltip } from './Feedback/Tooltip/Tooltip';
export type { TooltipAlignment, TooltipPosition, TooltipProps } from './Feedback/Tooltip/Tooltip';

export { HelpText } from './Feedback/HelpText/HelpText';
export type { HelpTextProps, HelpTextState } from './Feedback/HelpText/HelpText';

export { Toast } from './Feedback/Toast/Toast';
export type { ToastColor, ToastProps } from './Feedback/Toast/Toast';

export { Badge } from './DataDisplay/Badge/Badge';
export type { BadgeProps, BadgeVariant } from './DataDisplay/Badge/Badge';

export { Chip } from './DataDisplay/Chip/Chip';
export type { ChipColor, ChipProps, ChipSize, ChipVariant } from './DataDisplay/Chip/Chip';

export { Avatar } from './DataDisplay/Avatar/Avatar';
export type { AvatarFilled, AvatarProps, AvatarSize } from './DataDisplay/Avatar/Avatar';

export { Text } from './DataDisplay/Text/Text';
export type { TextProps, TextTone, TextVariant, TextWeight } from './DataDisplay/Text/Text';

export { Image } from './DataDisplay/Image/Image';
export type { ImageProps, ImageSize } from './DataDisplay/Image/Image';

export { ItemList } from './DataDisplay/ItemList/ItemList';
export type { ItemListProps, ItemListState, ItemListVariant } from './DataDisplay/ItemList/ItemList';

// Icon es un detalle interno; IconName es parte de las props de varios componentes.
export type { IconName } from './DataDisplay/Icon/Icon';

export { Calendar } from './Forms/Calendar/Calendar';
export type { CalendarProps, CalendarView } from './Forms/Calendar/Calendar';

export { Checkbox } from './Forms/Checkbox/Checkbox';
export type { CheckboxProps } from './Forms/Checkbox/Checkbox';

export { DatePicker } from './Forms/DatePicker/DatePicker';
export type { DatePickerProps, DatePickerSize, DatePickerState } from './Forms/DatePicker/DatePicker';

export { Dropdown } from './Forms/Dropdown/Dropdown';
export type { DropdownProps, DropdownVariant } from './Forms/Dropdown/Dropdown';

export { PasswordInput } from './Forms/PasswordInput/PasswordInput';
export type { PasswordInputProps, PasswordInputSize, PasswordInputState } from './Forms/PasswordInput/PasswordInput';

export { PhoneNumberInput } from './Forms/PhoneNumberInput/PhoneNumberInput';
export type { CountryOption, PhoneNumberInputProps, PhoneNumberInputSize, PhoneNumberInputState } from './Forms/PhoneNumberInput/PhoneNumberInput';

export { Radiobutton } from './Forms/Radiobutton/Radiobutton';
export type { RadiobuttonProps } from './Forms/Radiobutton/Radiobutton';

export { SearchInput } from './Forms/SearchInput/SearchInput';
export type { SearchInputProps, SearchInputSize, SearchInputState } from './Forms/SearchInput/SearchInput';

export { SelectInput } from './Forms/SelectInput/SelectInput';
export type { SelectInputProps, SelectInputSearchOption, SelectInputSize, SelectInputState } from './Forms/SelectInput/SelectInput';

export { TextArea } from './Forms/TextArea/TextArea';
export type { TextAreaProps, TextAreaState } from './Forms/TextArea/TextArea';

export { TextInput } from './Forms/TextInput/TextInput';
export type { TextInputProps, TextInputSize, TextInputState } from './Forms/TextInput/TextInput';

export { Switch } from './Forms/Switch/Switch';
export type { SwitchProps, SwitchState } from './Forms/Switch/Switch';

export { Breadcrumb } from './Navigation/Breadcrumb/Breadcrumb';
export type { BreadcrumbProps } from './Navigation/Breadcrumb/Breadcrumb';

export { BottomNavbar } from './Navigation/BottomNavbar/BottomNavbar';
export type { BottomNavbarItem, BottomNavbarProps } from './Navigation/BottomNavbar/BottomNavbar';

export { Tabs } from './Navigation/Tabs/Tabs';
export type { TabsProps } from './Navigation/Tabs/Tabs';

export { Divider } from './Layout/Divider/Divider';
export type { DividerPosition, DividerProps } from './Layout/Divider/Divider';
