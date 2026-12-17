import type { ReactNode } from 'react';
import { ArrowUpRight, ChevronRight, CircleHelp, Compass, Layers3, LayoutGrid, MousePointer2, TextCursorInput, BookOpen, Palette, PanelsTopLeft } from 'lucide-react';
import { categoryLabels, formatComponentName } from './componentLabels';

const categoryIcons: Record<string, typeof Layers3> = {
  Acciones: MousePointer2, Formularios: TextCursorInput, Navegación: Compass,
  'Presentación de datos': LayoutGrid, Feedback: CircleHelp,
  'Design System': Layers3, 'Get started': Compass, Foundations: Palette, Components: LayoutGrid, Patterns: PanelsTopLeft, Resources: BookOpen,
};

/** Cabecera compartida: título legible, categoría técnica y muestra opcional. */
export function DocHeader({ category, title, description, kind = 'Componente', figmaUrl, children }: {
  category: string; title: string; description: string; kind?: string; figmaUrl?: string; children?: ReactNode;
}) {
  const CategoryIcon = categoryIcons[category] ?? Layers3;
  const displayKind = kind === 'Componente' ? 'Component' : kind === 'Guía' ? 'Guide' : kind;
  const displayTitle = kind === 'Componente'
    ? formatComponentName(title)
    : title;
  return (
    <header className="avila-doc-header sb-unstyled">
      <div className="avila-doc-hero">
        <div className="avila-doc-breadcrumb"><CategoryIcon size={18} aria-hidden="true" /><span>{categoryLabels[category] ?? category}</span><ChevronRight size={14} aria-hidden="true" /><span>{displayKind}</span></div>
        <h1>{displayTitle}</h1>
        <p className="avila-doc-intro">{description}</p>
        <div className="avila-doc-meta">
          {figmaUrl && <a href={figmaUrl} target="_blank" rel="noreferrer">View in Figma <ArrowUpRight size={16} aria-hidden="true" /></a>}
        </div>
      </div>
      {children && <div className="avila-doc-specimen">{children}</div>}
    </header>
  );
}
