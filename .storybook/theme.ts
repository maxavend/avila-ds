import { create } from 'storybook/theming';
import { resolvedColor, type Mode } from '../src/docs/foundations/tokenData';
import { modes } from './theme-state';

/** Manager and Docs use the same effective semantic aliases as the component CSS. */
export function createStorybookTheme(mode: Mode) {
  const selected = modes.find(item => item.id === mode)!;
  const color = (path: string) => resolvedColor(`Color/${path}`, mode);
  return create({
    base: selected.appearance,
    brandTitle: 'Avila · Design System',
    brandImage: selected.appearance === 'dark' ? './avila-wordmark-dark.svg?brand=figma-21971' : './avila-wordmark.svg?brand=figma-21971',
    brandUrl: './?path=/story/get-started-welcome--bienvenida',
    brandTarget: '_self',
    colorPrimary: color('Primary/Background/Default'),
    colorSecondary: color('Primary/Background/Default'),
    appBg: color('Neutral/Background/Canvas'),
    appContentBg: color('Neutral/Background/Surface/Level 0'),
    appPreviewBg: color('Neutral/Background/Canvas'),
    appHoverBg: color('Neutral/Background/Subtle'),
    appBorderColor: color('Neutral/Border/Subtle'),
    appBorderRadius: 16,
    textColor: color('Neutral/Text/Headline'),
    textMutedColor: color('Neutral/Text/Soft'),
    textInverseColor: color('Neutral/Text/Contrast'),
    barBg: color('Neutral/Background/Surface/Level 0'),
    barTextColor: color('Neutral/Text/Default'),
    barHoverColor: color('Primary/Text/Default'),
    barSelectedColor: color('Primary/Text/Default'),
    buttonBg: color('Neutral/Background/Surface/Level 0'),
    buttonBorder: color('Neutral/Border/Soft'),
    booleanBg: color('Neutral/Background/Subtle'),
    booleanSelectedBg: color('Primary/Background/Subtle'),
    inputBg: color('Neutral/Background/Surface/Level 0'),
    inputBorder: color('Neutral/Border/Soft'),
    inputTextColor: color('Neutral/Text/Default'),
    fontBase: 'Poppins, sans-serif',
    fontCode: 'ui-monospace, SFMono-Regular, monospace',
    inputBorderRadius: 8,
  });
}

export const storybookThemes = Object.fromEntries(modes.map(mode => [mode.id, createStorybookTheme(mode.id)])) as Record<Mode, ReturnType<typeof createStorybookTheme>>;
export default storybookThemes.avila;
