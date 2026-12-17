import { Minus } from 'lucide-react';
import { cn } from '../../../../lib/utils';

/** Estado visual. Los valores 'Hover' y 'Pressed' quedan obsoletos: se retiran en 4.0; usa los selectores CSS `hover:`/`active:`. */
export type CheckboxState = 'Default' | 'Hover' | 'Pressed' | 'Disabled';

export interface CheckboxAtomProps {
  /** Muestra la marca de selección. */
  isActive?: boolean;
  /** Muestra el indicador de selección parcial. */
  isIndeterminate?: boolean;
  /** Estado visual de interacción del control. */
  state?: CheckboxState;
  /** Clases adicionales opcionales. */
  className?: string;
}

export const CheckboxAtom = ({ isActive, isIndeterminate, state = 'Default', className }: CheckboxAtomProps) => {
  const isChecked = isActive || isIndeterminate;
  const isDisabled = state === 'Disabled';

  return (
    <div className={cn(
      // Fixed Box Geometry (20x20px, 4px rounding)
      // border-box ensures size includes border, preventing layout shifts
      "t-check t-checkbox-atom size-5 rounded-extra-small flex items-center justify-center shrink-0 box-border",
      "border border-solid   ",
      
      // UNCHECKED
      !isChecked && [
        "bg-transparent border-neutral-border-default",
        state === 'Hover' && "border-primary-background-state-hover"
      ],
      
      // CHECKED / INDETERMINATE
      isChecked && [
        "bg-primary-background-default border-transparent",
        state === 'Hover' && "bg-primary-background-state-hover",
        // Active state token assumed from system
        "active:bg-primary-background-state-pressed"
      ],
      
      // DISABLED OVERRIDES
      isDisabled && [
        "bg-neutral-background-state-disabled border-transparent text-neutral-text-state-disabled cursor-not-allowed",
        "group-hover/checkbox:bg-neutral-background-state-disabled"
      ],
      // Keyboard focus only
      "peer-focus-visible:shadow-focus",
      
      className
    )}
      data-checked={isActive || undefined}
      aria-hidden="true"
      data-indeterminate={isIndeterminate || undefined}
      data-disabled={isDisabled || undefined}
    >
      <svg
        width={16}
        height={16}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={cn(
          "t-checkbox-mark t-checkbox-mark-check shrink-0",
          isDisabled ? "text-neutral-text-state-disabled" : "text-neutral-text-contrast",
        )}
      >
        {/* Normalized length makes the library draw independent of icon size. */}
        <path d="m20 6-11 11-5-5" pathLength={1} style={{ '--check-len': 1 } as import('react').CSSProperties} />
      </svg>
      <Minus
        size={16}
        strokeWidth={3}
        aria-hidden="true"
        className={cn(
          "t-checkbox-mark t-checkbox-mark-indeterminate shrink-0",
          isDisabled ? "text-neutral-text-state-disabled" : "text-neutral-text-contrast",
        )}
      />
    </div>
  );
};

CheckboxAtom.displayName = 'CheckboxAtom';
