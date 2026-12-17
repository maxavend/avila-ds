// ============================================================================
// IMPORTS
// ============================================================================

import * as React from 'react';
import { cn } from '../../../lib/utils';
import { AnimatedCount } from './AnimatedCount';

// ============================================================================
// TYPES
// ============================================================================

export type BadgeVariant = 'Secondary' | 'Danger' | 'Success' | 'Warning' | 'Accent' | 'Neutral' | 'Disabled';

export interface BadgeProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Variante de color del badge. */
  variant?: BadgeVariant;
  /** Estilo sutil (fondo avila, texto oscuro). */
  isSoft?: boolean;
  /** Si se muestra sobre otro elemento (añade borde blanco de contraste). */
  isOverlay?: boolean;
  /** Modo punto (sin texto, 12px fix). */
  isUndefined?: boolean;
  /** Valor numérico o texto corto a mostrar. */
  label?: string | number;
  /** Clases adicionales. */
  className?: string;
}

// ============================================================================
// STYLES
// ============================================================================

/** Mapeo de estilos por variante (Solid vs Soft) */
const VARIANT_STYLES: Record<BadgeVariant, { solid: string; soft: string }> = {
  Secondary: {
    solid: "bg-info-background-default text-neutral-text-contrast",
    soft: "bg-info-background-soft text-info-text-default",
  },
  Danger: {
    solid: "bg-danger-background-default text-neutral-text-contrast",
    soft: "bg-danger-background-soft text-danger-text-default",
  },
  Success: {
    solid: "bg-success-background-default text-neutral-text-contrast",
    soft: "bg-success-background-soft text-success-text-default",
  },
  Warning: {
    solid: "bg-warning-background-default text-[var(--ds-warning-foreground)]",
    soft: "bg-warning-background-soft text-warning-text-default",
  },
  Accent: {
    solid: "bg-accent-background-default text-neutral-text-contrast",
    soft: "bg-accent-background-soft text-accent-text-default",
  },
  Neutral: {
    solid: "bg-neutral-background-default text-neutral-text-contrast",
    soft: "bg-neutral-background-soft text-neutral-text-headline",
  },
  Disabled: {
    solid: "bg-neutral-background-state-disabled text-neutral-text-state-disabled",
    soft: "bg-neutral-background-state-disabled text-neutral-text-state-disabled",
  },
};

// ============================================================================
// COMPONENT
// ============================================================================

/**
 * Badge — componente para mostrar indicadores de estado o recuentos.
 */
export const Badge = React.memo(({
  variant = 'Secondary',
  isSoft = false,
  isOverlay = false,
  isUndefined = false,
  label,
  className,
  ref,
  ...props
}: BadgeProps) => {
  const styles = VARIANT_STYLES[variant] || VARIANT_STYLES['Secondary'];
  const appliedStyles = isSoft ? styles.soft : styles.solid;

  return (
    <div
      ref={ref}
      role="status"
      aria-label={label?.toString() || 'Notification'}
      className={cn(
        // Base
        "t-data-colors inline-flex items-center justify-center rounded-full overflow-hidden",
        isOverlay && variant !== 'Disabled' && 't-badge-entry',
        // Color
        appliedStyles,
        // Sizing
        isUndefined ? "size-3" : "h-[18px] min-w-[18px] px-1 py-0.5",
        // Overlay (Contrast border)
        isOverlay && "border-2 border-neutral-border-contrast",
        className
      )}
      {...props}
    >
      {!isUndefined && label !== undefined && (
        <span className="font-sans text-[12px] font-medium leading-[14px] whitespace-nowrap">
          {typeof label === 'number' ? <AnimatedCount value={label} /> : label}
        </span>
      )}
    </div>
  );
});

Badge.displayName = 'Badge';
