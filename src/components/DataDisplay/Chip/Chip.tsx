import * as React from 'react';
import { X } from 'lucide-react';
import { cn } from '../../../lib/utils';
import { Icon, type IconName } from '../Icon/Icon';

export type ChipVariant = 'Solid' | 'Soft';
export type ChipSize = 'L' | 'M' | 'S';
export type ChipColor = 
  | 'Neutral' 
  | 'Primary' 
  | 'Secondary' 
  | 'Accent' 
  | 'Info' 
  | 'Success' 
  | 'Warning' 
  | 'Error' 
  | 'Disabled';

export interface ChipProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Texto que se muestra dentro del chip. */
  label: string;
  /** Variante visual del chip. */
  variant?: ChipVariant;
  /** Color semántico del chip. */
  color?: ChipColor;
  /** Tamaño del chip. */
  size?: ChipSize;
  /** Icono izquierdo opcional; acepta un nombre de Lucide o un ReactNode. */
  leftIcon?: IconName | React.ReactNode;
  /** Muestra una acción para cerrar el chip. */
  isClosable?: boolean;
  /** Callback ejecutado al hacer clic en la acción de cierre. */
  onClose?: () => void;
}

const SIZE_STYLES: Record<ChipSize, string> = {
  L: "h-7 px-2 py-1 gap-1 text-body-base leading-[20px] font-medium rounded-small",
  M: "h-6 px-2 py-1 gap-1 text-body-small leading-[16px] font-medium rounded-small",
  S: "h-[22px] px-2 py-1 gap-1 text-body-caption leading-[14px] font-medium rounded-small",
};

const L_ICON_SIZE: Record<ChipSize, number> = {
  L: 16,
  M: 14,
  S: 14,
};

const CLOSE_ICON_SIZE: Record<ChipSize, number> = {
  L: 16,
  M: 16,
  S: 14,
};

const COLOR_STYLES: Record<ChipColor, Record<ChipVariant, string>> = {
  Neutral: {
    Solid: "bg-neutral-background-default text-neutral-text-contrast",
    Soft: "bg-neutral-background-subtle text-neutral-text-default",
  },
  Primary: {
    Solid: "bg-primary-background-default text-neutral-text-contrast",
    Soft: "bg-primary-background-soft text-primary-text-default",
  },
  Secondary: {
    Solid: "bg-info-background-default text-neutral-text-contrast",
    Soft: "bg-info-background-soft text-info-text-strong",
  },
  Accent: {
    Solid: "bg-accent-background-default text-neutral-text-contrast",
    Soft: "bg-accent-background-soft text-accent-text-default",
  },
  Info: {
    Solid: "bg-info-background-default text-neutral-text-contrast",
    Soft: "bg-info-background-soft text-info-text-default",
  },
  Success: {
    Solid: "bg-success-background-default text-neutral-text-contrast",
    Soft: "bg-success-background-subtle text-success-text-default",
  },
  Warning: {
    Solid: "bg-warning-background-default text-[var(--ds-warning-foreground)]",
    Soft: "bg-warning-background-soft text-warning-text-default",
  },
  Error: {
    Solid: "bg-danger-background-soft border border-danger-border-default text-primary-text-default",
    Soft: "bg-neutral-background-surface-level-0 border border-danger-border-default text-danger-text-default",
  },
  Disabled: {
    Solid: "bg-neutral-background-state-disabled text-neutral-text-state-disabled",
    Soft: "bg-neutral-background-state-disabled text-neutral-text-state-disabled opacity-disabled",
  },
};

export const Chip = React.memo(({
  label,
  variant = 'Solid',
  color = 'Neutral',
  size = 'L',
  leftIcon,
  isClosable = false,
  onClose,
  className,
  ref,
  ...props
}: ChipProps & { ref?: React.Ref<HTMLDivElement> }) => {
  const canClose = isClosable;
  // En S el ícono es opcional: los estados publicados de Figma lo usan a 14 px.
  const showLeftIcon = Boolean(leftIcon);

  return (
    <div
      ref={ref}
      className={cn(
        "t-data-colors inline-flex items-center justify-center",
        SIZE_STYLES[size],
        COLOR_STYLES[color][variant],
        className
      )}
      {...props}
    >
      {showLeftIcon && (
        <span className="shrink-0 flex items-center justify-center">
          {leftIcon ? (
            typeof leftIcon === 'string' ? (
              <Icon name={leftIcon as IconName} size={L_ICON_SIZE[size]} />
            ) : (
              leftIcon
            )
          ) : (
            <span className="block" style={{ width: L_ICON_SIZE[size], height: L_ICON_SIZE[size] }} />
          )}
        </span>
      )}
      
      <span className="whitespace-nowrap overflow-hidden text-ellipsis">
        {label}
      </span>

      {canClose && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose?.();
          }}
          className={cn(
            "shrink-0 flex items-center justify-center hover:opacity-70 t-control-opacity p-0",
            "focus:transition-none focus-visible:transition-none",
            "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-effect-focus rounded-full"
          )}
          aria-label={`Close ${label}`}
        >
          <X size={CLOSE_ICON_SIZE[size]} strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
});

Chip.displayName = 'Chip';
