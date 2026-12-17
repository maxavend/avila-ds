// ============================================================================
// IMPORTS
// ============================================================================

import * as React from 'react';
import { cn } from '../../../lib/utils';
import { Icon, type IconName } from '../../DataDisplay/Icon/Icon';
import { Loader2 } from 'lucide-react';

// ============================================================================
// TYPES
// ============================================================================

export type IconButtonVariant = 'Primary' | 'Secondary' | 'Tertiary' | 'Subtle' | 'Neutral' | 'Shadowed' | 'Danger';
export type IconButtonSize = 'L' | 'M' | 'S';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** La variante visual del componente. */
  variant?: IconButtonVariant;
  /** El tamaño del componente. L=52px, M=44px, S=32px. */
  size?: IconButtonSize;
  /** El icono a mostrar. Puede ser el nombre de un icono de Lucide o un nodo React. */
  icon?: IconName | React.ReactNode;
  /** Muestra un spinner de carga y deshabilita la interacción. */
  loading?: boolean;
  /** Etiqueta accesible obligatoria para lectores de pantalla. Este componente es solo-icono, por lo que el texto descriptivo es requerido. */
  "aria-label": string;
}

// ============================================================================
// STYLES
// ============================================================================

const SIZE_STYLES: Record<IconButtonSize, string> = {
  L: "p-4 rounded-large",
  M: "p-3 rounded-medium",
  S: "p-2 rounded-small",
};

const VARIANT_STYLES: Record<IconButtonVariant, string> = {
  Primary: cn(
    "bg-primary-background-default text-neutral-text-contrast",
    "hover:bg-primary-background-state-hover",
    "active:bg-primary-background-state-pressed"
  ),
  Secondary: cn(
    "bg-primary-background-soft text-primary-text-default",
    "hover:bg-primary-background-subtle",
    "active:bg-primary-background-soft"
  ),
  Tertiary: cn(
    "bg-transparent text-neutral-text-default",
    "hover:bg-neutral-background-subtle hover:shadow-[0px_2px_2px_0px_var(--avila-semantic-color-effect-shadow-soft),0px_0px_4px_0px_var(--avila-semantic-color-effect-shadow-soft)]",
    "active:bg-neutral-background-soft active:shadow-none"
  ),
  Subtle: cn(
    "bg-neutral-background-subtle text-neutral-text-default",
    "hover:bg-neutral-background-subtle hover:shadow-[0px_2px_2px_0px_var(--avila-semantic-color-effect-shadow-soft),0px_0px_4px_0px_var(--avila-semantic-color-effect-shadow-soft)]",
    "active:bg-neutral-background-soft active:shadow-none"
  ),
  Neutral: cn(
    "bg-neutral-background-default text-neutral-text-contrast",
    "hover:bg-neutral-background-state-hover",
    "active:bg-neutral-background-state-pressed"
  ),
  Shadowed: cn(
    "bg-neutral-background-surface-level-0 text-neutral-text-default shadow-[0px_0px_8px_0px_var(--avila-semantic-color-effect-shadow-soft),0px_0px_12px_0px_var(--avila-semantic-color-effect-shadow-soft)]",
    "hover:bg-neutral-background-subtle hover:shadow-none",
    "active:bg-neutral-background-soft active:shadow-none"
  ),
  Danger: cn(
    "bg-transparent text-danger-text-default",
    "hover:bg-danger-background-subtle",
    "active:bg-danger-background-soft"
  ),
};

// ============================================================================
// COMPONENT
// ============================================================================

export const IconButton = React.memo(({
  variant = 'Primary',
  size = 'L',
  icon,
  loading = false,
  className,
  disabled,
  ref,
  ...props
}: IconButtonProps & { ref?: React.Ref<HTMLButtonElement> }) => {
  const isInactive = disabled || loading;
  const iconSize = size === 'S' ? 16 : 20;

  return (
    <button
      ref={ref}
      disabled={isInactive}
      aria-busy={loading}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap t-control-colors",
        "shrink-0",
        SIZE_STYLES[size],
        "  ",
        "cursor-pointer",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-effect-focus disabled:transition-none",
        VARIANT_STYLES[variant],
        isInactive && cn(
          "text-neutral-text-state-disabled cursor-not-allowed pointer-events-none shadow-none",
          variant === 'Danger' ? "bg-transparent" : "bg-neutral-background-state-disabled"
        ),
        className
      )}
      {...props}
    >
      <span className="flex-shrink-0 flex items-center justify-center pointer-events-none relative" style={{ width: iconSize, height: iconSize }}>
        {loading ? (
          <Loader2 size={iconSize} className=" absolute inset-0 m-auto" />
        ) : typeof icon === 'string' ? (
          <Icon name={icon as IconName} size={iconSize} />
        ) : (
          icon
        )}
      </span>
    </button>
  );
});

IconButton.displayName = 'IconButton';
