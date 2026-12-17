import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowDownRight, ArrowUpRight, Layers3, Palette, BookOpen } from 'lucide-react';
import { BrandArtwork } from './patterns/BrandArtwork';
import { HeroShader } from './patterns/HeroShader';
import './introduction.css';

const FIGMA_URL = 'https://www.figma.com/community/file/1696942908191373710';

const links = [
  { number: '01', title: 'Foundations', description: 'Colores, tipografía, espaciado y sus valores en código.', href: './?path=/docs/foundations-overview--docs', icon: Palette, label: 'Explorar fundamentos' },
  { number: '02', title: 'Components', description: 'Componentes que puedes probar, con ejemplos de código y recomendaciones.', href: './?path=/docs/components-overview--docs', icon: Layers3, label: 'Explorar componentes' },
  { number: '03', title: 'Patterns', description: 'Ejemplos de acceso, inicio, navegación y seguimiento de proyectos.', href: './?path=/docs/patterns-overview--docs', icon: BookOpen, label: 'Explorar patterns' },
];

const Introduction = () => {
  return (
  <main className="intro-page">
      <section className="intro-hero" aria-labelledby="intro-title">
        <div className="intro-hero-art" aria-hidden="true">
          <BrandArtwork tone="light" rotation={30} offsetX={110} />
          <HeroShader />
        </div>
        <div className="intro-hero-copy intro-shell">
          <p className="intro-eyebrow">Design System</p>
          <h1 id="intro-title">Explora<br /><em>Avila Design</em></h1>
          <p className="intro-lead">Componentes React, tokens y ejemplos de pantalla. Prueba cómo funcionan y revisa cómo usarlos desde diseño, desarrollo o contenido.</p>
          <div className="intro-hero-actions">
            <a href="./?path=/docs/get-started-overview--docs" target="_top" className="intro-primary-link">Get started <ArrowUpRight size={18} aria-hidden="true" /></a>
            <a href="./?path=/docs/components-overview--docs" target="_top" className="intro-text-link">Components <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a href={FIGMA_URL} target="_blank" rel="noreferrer" className="intro-text-link">Abrir en Figma <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>

      </section>

    <div className="intro-shell">
      <section className="intro-explore" aria-labelledby="explore-title">
        <div className="intro-section-heading"><div><p className="intro-eyebrow">Explorar el sistema</p><h2 id="explore-title">¿Qué necesitas construir?</h2></div><p>Elige qué necesitas consultar: estilos, componentes o ejemplos de pantalla.</p></div>
        <div className="intro-link-grid">
          {links.map(({ number, title, description, href, icon: Icon, label }) => (
            <a className="intro-link-card" key={number} href={href} target="_top">
              <div className="intro-card-top"><span>{number} /</span><Icon size={23} strokeWidth={1.6} aria-hidden="true" /></div>
              <div><h3>{title}</h3><p>{description}</p></div>
              <span className="intro-card-action">{label}<ArrowUpRight size={17} aria-hidden="true" /></span>
            </a>
          ))}
        </div>
      </section>
      <section className="intro-footer"><div><p className="intro-eyebrow">Diseño y código</p><h2>De Figma a React.</h2><p>Los valores de Figma se convierten en variables CSS y utilidades Tailwind que usan los componentes React.</p></div><ArrowDownRight size={38} strokeWidth={1.2} aria-hidden="true" /></section>
    </div>
  </main>
  );
};

const meta = { title: 'Get started/Welcome', component: Introduction, parameters: { layout: 'fullscreen' }, tags: ['!autodocs'] } satisfies Meta<typeof Introduction>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Bienvenida: Story = { name: 'Welcome' };
