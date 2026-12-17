import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * Estilos de texto del Figma (Display, Headline, Body, UI) expuestos como
 * utilidades `text-<estilo>` por `src/design-tokens/tailwind-theme.css`.
 */
export const TEXT_STYLES = [
  'display-hero',
  'display-large',
  'display-small',
  'headline-h1',
  'headline-h2',
  'headline-h3',
  'body-base',
  'body-small',
  'body-caption',
  'ui-avatar-l',
  'ui-avatar-m',
  'ui-avatar-s',
  'ui-micro',
] as const;

// Sin esta extensión, twMerge lee `text-headline-h2` como color de texto y
// `font-regular` como familia, y los descarta al combinarlos.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: [...TEXT_STYLES] }],
      'font-weight': [{ font: ['regular'] }],
    },
  },
});

/**
 * Utilidad para combinar clases de Tailwind y resolver clases condicionales.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
