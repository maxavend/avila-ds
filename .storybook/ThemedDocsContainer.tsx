import { useEffect, useState, type PropsWithChildren } from 'react';
import { DocsContainer, type DocsContainerProps } from '@storybook/addon-docs/blocks';
import { GLOBALS_UPDATED, SET_GLOBALS, UPDATE_GLOBALS } from 'storybook/internal/core-events';
import { applyDocumentTheme, asThemeMode, initialThemeMode, themeFromGlobals, type Mode } from './theme-state';
import { storybookThemes } from './theme';

export function ThemedDocsContainer({ context, children }: PropsWithChildren<DocsContainerProps>) {
  const [mode, setMode] = useState<Mode>(() => {
    const story = context.componentStories()[0];
    const selected = story ? asThemeMode(context.getStoryContext(story).globals.theme) : undefined;
    const initial = selected ?? initialThemeMode();
    applyDocumentTheme(initial);
    return initial;
  });

  useEffect(() => {
    const update = (payload: { globals?: Record<string, unknown> }) => {
      const next = themeFromGlobals(payload);
      if (!next) return;
      applyDocumentTheme(next);
      setMode(next);
    };
    for (const event of [GLOBALS_UPDATED, SET_GLOBALS, UPDATE_GLOBALS]) context.channel.on(event, update);
    return () => {
      for (const event of [GLOBALS_UPDATED, SET_GLOBALS, UPDATE_GLOBALS]) context.channel.off(event, update);
    };
  }, [context.channel]);

  return <DocsContainer context={context} theme={storybookThemes[mode]}>{children}</DocsContainer>;
}
