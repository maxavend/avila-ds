import type { Preview } from '@storybook/react-vite';
import { createElement, lazy, Suspense, type ComponentProps } from 'react';
import '../src/index.css';
import './editorial.css';
import { initialThemeMode, applyDocumentTheme, asThemeMode, modes } from './theme-state';
import type { ThemedDocsContainer } from './ThemedDocsContainer';
import type { DocsCode, DocsSource } from './DocsCode';

// Keep the documentation renderer and syntax highlighter out of Welcome's startup.
const LazyDocsContainer = lazy(() => import('./ThemedDocsContainer').then(module => ({ default: module.ThemedDocsContainer })));
const LazyDocsCode = lazy(() => import('./DocsCode').then(module => ({ default: module.DocsCode })));
const LazyDocsSource = lazy(() => import('./DocsCode').then(module => ({ default: module.DocsSource })));
const docsContainer = (props: ComponentProps<typeof ThemedDocsContainer>) => createElement(Suspense,
  { fallback: createElement('p', { role: 'status' }, 'Cargando documentación…') }, createElement(LazyDocsContainer, props));
const docsCode = (props: ComponentProps<typeof DocsCode>) => createElement(Suspense,
  { fallback: createElement('code', null, props.children) }, createElement(LazyDocsCode, props));
const docsSource = (props: ComponentProps<typeof DocsSource>) => createElement(Suspense,
  { fallback: createElement('pre', null, props.code) }, createElement(LazyDocsSource, props));

applyDocumentTheme(initialThemeMode());

const preview: Preview = {
  initialGlobals: { theme: initialThemeMode() },
  globalTypes: {
    theme: {
      description: 'Modo de la colección Semantic del Figma',
      toolbar: {
        icon: 'paintbrush',
        dynamicTitle: true,
        items: modes.map(({ id, label }) => ({ value: id, title: label })),
      },
    },
  },
  decorators: [
    (Story, context) => {
      applyDocumentTheme(asThemeMode(context.globals.theme) ?? initialThemeMode());
      return Story();
    },
  ],
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: {
      expanded: true,
      matchers: { color: /^(background|backgroundColor|.+Color)$/i, date: /Date$/i },
    },
    a11y: { test: 'todo' },
    docs: {
      lang: 'es',
      toc: { headingSelector: 'h2', title: 'En esta página' },
      container: docsContainer,
      source: { dark: true },
      components: { code: docsCode, Source: docsSource },
      codePanel: true,
      canvas: { sourceState: 'hidden' },
    },
    options: {
      storySort: {
        order: [
          'Get started', ['Welcome', 'Overview', 'Principles', 'For designers', 'For developers', 'For content designers'],
          'Foundations', ['Overview', 'Colors', 'Typography', 'Spacing', 'Radius', 'Elevation', 'Motion', 'Design tokens'],
          'Components', ['Overview', 'Actions', 'Data Display', 'Feedback', 'Forms', 'Navigation'],
          'Patterns', ['Overview', 'Login', 'Home', 'App Shell', 'Dashboard'],
          'Resources', ['Accessibility', 'Contributing'],
        ],
        method: 'alphabetical',
        locales: 'es',
      },
    },
  },
};
export default preview;
