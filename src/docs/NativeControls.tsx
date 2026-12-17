import type { ComponentProps } from 'react';
import { Controls as StorybookControls } from '@storybook/addon-docs/blocks';
import { convert, ThemeProvider, themes, useTheme } from 'storybook/theming';

const defaults = { light: convert(themes.light), dark: convert(themes.dark) };

/** Keep Storybook's native props table and controls outside the Avila Docs theme. */
export function Controls(props: ComponentProps<typeof StorybookControls>) {
  const parent = useTheme();
  const theme = defaults[parent.base === 'dark' ? 'dark' : 'light'];
  return (
    <ThemeProvider theme={theme}>
      <div className="sb-native-controls sb-unstyled" style={{ fontFamily: theme.typography.fonts.base, fontSize: theme.typography.size.s3 }}>
        <StorybookControls {...props} />
      </div>
    </ThemeProvider>
  );
}
