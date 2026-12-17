import { ArrowUpRight } from 'lucide-react';
import { useFoundationMode } from './foundations/useFoundationMode';
import './figma-library.css';

export const figmaCommunityUrl = 'https://www.figma.com/community/file/1696942908191373710';
const referenceFileUrl = 'https://www.figma.com/design/3IuxjCM3ArdXR09yEU3qul/Avila-Design-System?node-id=0-1';


/** Published library and official embed URL supplied by the library owner. */
export function FigmaLibrary() {
  const [mode] = useFoundationMode();
  const theme = mode.endsWith('-dark') ? 'dark' : 'light';
  const embedUrl = `https://embed.figma.com/design/3IuxjCM3ArdXR09yEU3qul/Avila-Design-System?node-id=0-1&embed-host=avila-design-system&theme=${theme}&page-selector=true&viewport-controls=true`;
  return <figure className="figma-library sb-unstyled">
    <div className="figma-library-toolbar"><div><strong>Avila Design System</strong><p>Explora las páginas, los componentes y sus variantes.</p></div><a href={figmaCommunityUrl} target="_blank" rel="noreferrer">Ver en Figma Community <ArrowUpRight size={18} aria-hidden="true" /></a></div>
    <iframe src={embedUrl} title="Avila Design System en Figma" loading="lazy" allowFullScreen className="figma-library-embed" />
    <figcaption>Recorre las páginas y amplía los componentes desde el visor. También puedes <a href={referenceFileUrl} target="_blank" rel="noreferrer">abrir el archivo en Figma</a> o acceder a la librería en <a href={figmaCommunityUrl} target="_blank" rel="noreferrer">Figma Community</a>.</figcaption>
  </figure>;
}
