import * as React from 'react';
import { cn } from '../../../../lib/utils';

export type RadiobuttonState = 'Default' | 'Hover' | 'Disabled';

export interface RadiobuttonAtomProps extends React.HTMLAttributes<HTMLDivElement> {
  isActive?: boolean;
  state?: RadiobuttonState;
  ref?: React.Ref<HTMLDivElement>;
}

export const RadiobuttonAtom = ({
  isActive = false,
  state = 'Default',
  className,
  ref,
  ...props
}: RadiobuttonAtomProps) => {
  const isInactive = state === 'Disabled';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-checked={isActive}
      data-disabled={isInactive || undefined}
      className={cn(
        // Base geometry: 20x20px Fixed
        "t-radio flex shrink-0 items-center justify-center size-5 rounded-full border border-solid t-control-colors",
        "  ",

        // Default Unchecked
        !isActive && !isInactive && "bg-transparent border-neutral-border-default",
        // Default Checked
        isActive && !isInactive && "bg-primary-background-default border-transparent",
        // Disabled (Checked or Unchecked)
        isInactive && "bg-neutral-background-state-disabled border-neutral-border-state-disabled !transition-none",
        
        className
      )}
      {...props}
    >
      {/* Dots Mapping */}
        <div 
          className={cn(
            "t-radio-dot size-2 rounded-full",
            isInactive ? "bg-neutral-text-state-disabled" : isActive ? "bg-neutral-text-contrast" : "bg-neutral-border-strong"
          )} 
        />
    </div>
  );
};

RadiobuttonAtom.displayName = 'RadiobuttonAtom';
