import { createElement } from 'react';
import { addons } from 'storybook/manager-api';
import { storybookThemes } from './theme';
import { initialThemeMode, type Mode } from './theme-state';
import { connectManagerTheme } from './manager-theme';
import { formatComponentName, navigationLabels } from '../src/docs/componentLabels';

// Keep previously shared guide URLs usable after reorganizing the sidebar.
const legacyGuidePaths: Record<string, string> = {
  '/story/ávila-introducción--bienvenida': '/story/get-started-welcome--bienvenida',
  '/story/design-system-overview--bienvenida': '/story/get-started-welcome--bienvenida',
  '/docs/design-system-principles--docs': '/docs/get-started-principles--docs',
  '/docs/ávila-primeros-pasos--docs': '/docs/get-started-for-developers--docs',
  '/docs/ávila-catálogo--docs': '/docs/components-overview--docs',
  '/docs/ávila-foundations-tokens--docs': '/docs/foundations-design-tokens--docs',
  '/story/ávila-foundations-tokens--galería': '/story/foundations-design-tokens--galería',
  '/docs/ávila-accesibilidad--docs': '/docs/resources-accessibility--docs',
  '/docs/ávila-contribuir--docs': '/docs/resources-contributing--docs',
};
if (typeof window !== 'undefined') {
  const url = new URL(window.location.href);
  const previous = url.searchParams.get('path');
  const destination = previous && legacyGuidePaths[previous];
  if (destination) {
    url.searchParams.set('path', destination);
    window.location.replace(url.toString());
  }
}

addons.setConfig({
  theme: storybookThemes[initialThemeMode()],
  layoutCustomisations: {
    showPanel: (state, defaultValue) => state.storyId === 'get-started-welcome--bienvenida' ? false : defaultValue,
  },
  sidebar: {
    collapsedRoots: ['components', 'patterns'],
    renderLabel: item => createElement('span', { title: item.name, className: item.type === 'root' ? 'avila-sidebar-root-label' : undefined },
      item.type === 'root' ? item.name.toLocaleUpperCase('en') : navigationLabels[item.name] ?? (item.type === 'component' ? formatComponentName(item.name) : item.name)),
  },
});


addons.register('avila/global-theme', api => {
  const configure = (mode: Mode) => addons.setConfig({ theme: storybookThemes[mode] });
  connectManagerTheme(addons.getChannel(), api, configure);
});
