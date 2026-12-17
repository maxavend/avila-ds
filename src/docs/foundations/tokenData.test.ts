import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { colorCSS, modes, primitives, resolvedColor, resolveToken, semantic, swatchText, variable } from './tokenData';
import type { ColorValue } from './tokenData';

const primitive = (path: string) => primitives.find(token => token.path === path)!;
describe('Foundation reference against the Figma snapshot', () => {
  it('resolves every semantic token in all four modes, including primitive namesakes', () => {
    for (const mode of modes) for (const token of semantic) {
      const resolved = resolveToken(token.path, mode.id);
      expect(resolved.token.type).toBe(token.type);
      expect(typeof resolved.token.value === 'string' && resolved.token.value.startsWith('{')).toBe(false);
    }
    expect(resolveToken('Radius/Full').token.value).toEqual({ value: 9999, unit: 'px' });
  });
  it('changes brand references while retaining the informational palette', () => {
    expect(resolveToken('Color/Primary/Background/Default', 'avila').source).toBe('Color/Valle/600');
    expect(resolveToken('Color/Primary/Background/Default', 'base').source).toBe('Color/Blue/600');
    expect(resolveToken('Color/Primary/Text/Default', 'base-dark').source).toBe('Color/Blue/300');
    expect(resolvedColor('Color/Info/Background/Default', 'avila')).toBe(resolvedColor('Color/Info/Background/Default', 'base'));
  });
  it('retains alpha for transparent swatches rather than displaying an opaque HEX', () => {
    const color = primitive('Color/Transparent/Black/200').value as ColorValue;
    expect(color.alpha).toBeLessThan(1);
    expect(colorCSS(color)).toBe(color.hex + Math.round(color.alpha * 255).toString(16).padStart(2, '0'));
    expect(resolvedColor('Color/Effect/Shadow/Soft')).toBe(colorCSS(color));
  });
  it('selects legible labels for both ends of the palette', () => {
    const white = primitive('Color/Neutral/White').value as ColorValue;
    const black = primitive('Color/Neutral/Black').value as ColorValue;
    expect(swatchText(white)).toBe(colorCSS(black));
    expect(swatchText(black)).toBe(colorCSS(white));
    expect(swatchText(primitive('Color/Transparent/Black/200').value as ColorValue)).toBe(colorCSS(black));
  });
  it('does not silently invent values for unknown tokens', () => {
    expect(() => resolveToken('Color/Missing/Role')).toThrow('Unknown token');
  });
  it('keeps Valle 25 as a lighter local extension without replacing snapshot colors', () => {
    const light = primitive('Color/Valle/25').value as ColorValue;
    const source = primitive('Color/Valle/50').value as ColorValue;
    const expected = '#' + source.hex.slice(1).match(/../g)!.map(channel =>
      Math.round((parseInt(channel, 16) + 255) / 2).toString(16).padStart(2, '0')).join('');
    expect(light.hex).toBe(expected);
    expect(light.alpha).toBe(1);
    expect(primitives.filter(token => token.path === 'Color/Valle/25')).toHaveLength(1);
  });

  it('remaps only numeric Base neutral aliases to matching Slate stops', () => {
    // Dark pastel fills (2026-10-27): in dark modes the neutral fill and the text on it move to fixed stops.
    const darkFills = (neutral: string): Record<string, string> => ({
      'Color/Neutral/Background/Default': `Color/${neutral}/200`,
      'Color/Neutral/Background/State/Hover': `Color/${neutral}/100`,
      'Color/Neutral/Background/State/Pressed': `Color/${neutral}/50`,
      'Color/Neutral/Background/Opacity/Strong': 'Color/Transparent/White/900',
      'Color/Neutral/Text/Contrast': `Color/${neutral}/900`,
    });
    for (const mode of modes) {
      const fills = mode.appearance === 'dark' ? darkFills(mode.brand === 'base' ? 'Slate' : 'Neutral') : {};
      const snapshot: unknown = JSON.parse(readFileSync(new URL(`../../design-tokens/figma/semantic.${mode.id}.tokens.json`, import.meta.url), 'utf8'));
      for (const token of semantic.filter(item => item.path.startsWith('Color/Neutral/'))) {
        let source = snapshot;
        for (const part of token.path.split('/')) source = (source as Record<string, unknown>)[part];
        const alias = (source as { $value: string }).$value.slice(1, -1).replaceAll('.', '/');
        const expected = fills[token.path] ?? (mode.brand === 'base' && /^Color\/Neutral\/\d+$/.test(alias)
          ? alias.replace('Color/Neutral/', 'Color/Slate/') : alias);
        const resolved = resolveToken(token.path, mode.id);
        expect(resolved.source, `${mode.id}/${token.path}`).toBe(expected);
        expect(resolved.token.value).toEqual(primitive(expected).value);
      }
    }
    expect(resolveToken('Color/Neutral/Background/Surface/Level 0', 'base').source).toBe('Color/Neutral/White');
    expect(resolveToken('Color/Neutral/Background/Surface/Level 0', 'base-dark').source).toBe('Color/Slate/800');
    expect(primitives.filter(token => token.path.startsWith('Color/Slate/'))).toHaveLength(11);
  });

  it('retains AA body-text contrast on Base light and dark reading surfaces', () => {
    const luminance = (color: ColorValue) => {
      expect(color.alpha).toBe(1);
      const [red, green, blue] = color.hex.slice(1).match(/../g)!.map(channel => {
        const srgb = parseInt(channel, 16) / 255;
        return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    };
    for (const mode of ['base', 'base-dark'] as const) {
      for (const surface of ['Canvas', 'Surface/Level 0', 'Surface/Level 1']) {
        const background = resolveToken(`Color/Neutral/Background/${surface}`, mode).token.value as ColorValue;
        for (const role of ['Default', 'Soft']) {
          const foreground = resolveToken(`Color/Neutral/Text/${role}`, mode).token.value as ColorValue;
          const [low, high] = [luminance(background), luminance(foreground)].sort((a, b) => a - b);
          expect((high + 0.05) / (low + 0.05), `${mode}/${role} on ${surface}`).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  });

  it('distinguishes Primary text and border strengths without changing dark aliases', () => {
    const luminance = ({ hex }: ColorValue) => {
      const [red, green, blue] = hex.slice(1).match(/../g)!.map(channel => {
        const srgb = parseInt(channel, 16) / 255;
        return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    };
    for (const mode of modes) {
      const snapshot = JSON.parse(readFileSync(new URL(`../../design-tokens/figma/semantic.${mode.id}.tokens.json`, import.meta.url), 'utf8'));
      const subtle = resolveToken('Color/Primary/Text/Subtle', mode.id);
      const soft = resolveToken('Color/Primary/Text/Soft', mode.id);
      const rawPath = (alias: string) => alias.slice(1, -1).replaceAll('.', '/');
      expect(soft.source).toBe(rawPath(snapshot.Color.Primary.Text.Soft.$value));
      expect(subtle.source).not.toBe(soft.source);
      expect(luminance(subtle.token.value as ColorValue)).toBeGreaterThan(luminance(soft.token.value as ColorValue));
      if (mode.appearance === 'light') {
        expect(subtle.source).toBe(`Color/${mode.brand === 'avila' ? 'Valle' : 'Blue'}/500`);
        expect(resolveToken('Color/Primary/Border/Soft', mode.id).source).toBe(`Color/${mode.brand === 'avila' ? 'Valle' : 'Blue'}/400`);
        expect(resolveToken('Color/Primary/Border/Subtle', mode.id).source).toBe(`Color/${mode.brand === 'avila' ? 'Valle' : 'Blue'}/200`);
        const white = primitive('Color/Neutral/White').value as ColorValue;
        const contrast = (luminance(white) + 0.05) / (luminance(subtle.token.value as ColorValue) + 0.05);
        expect(contrast).toBeGreaterThanOrEqual(3);
      } else {
        expect(subtle.source).toBe(rawPath(snapshot.Color.Primary.Text.Subtle.$value));
        for (const role of ['Soft', 'Subtle']) expect(resolveToken(`Color/Primary/Border/${role}`, mode.id).source).toBe(rawPath(snapshot.Color.Primary.Border[role].$value));
      }
    }
    expect(semantic.find(token => token.path === 'Color/Primary/Text/Subtle')?.value).toBe('{Color.Valle.500}');
  });

  it('shows the same effective colors as the emitted CSS in every mode', () => {
    const css = readFileSync(new URL('../../design-tokens/avila-tokens.css', import.meta.url), 'utf8');
    const blocks = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)];
    const declarationsFor = (marker: string) => {
      const block = blocks.find(([, selector]) => selector.includes(marker));
      expect(block, `Missing generated block ${marker}`).toBeDefined();
      return [...block![2].matchAll(/^\s*(--avila-[\w-]+):\s*([^;]*);/gm)]
        .map(([, name, value]) => [name, value.trim()] as const);
    };
    for (const mode of modes) {
      const declarations = new Map([
        ...declarationsFor('/* Primitive / Root'),
        ...declarationsFor('/* Local primitive extensions'),
        ...declarationsFor(`/* Semantic / ${mode.label} */`),
      ]);
      for (const token of semantic.filter(item => item.type === 'color')) {
        const visited = new Set<string>();
        let name = variable(token.path);
        while (true) {
          expect(visited.has(name), `Cyclic generated color ${mode.id}/${token.path}`).toBe(false);
          visited.add(name);
          const value = declarations.get(name);
          expect(value, `Missing generated value ${name}`).toBeDefined();
          const alias = value!.match(/^var\((--avila-[\w-]+)\)$/);
          if (alias) { name = alias[1]; continue; }
          expect(resolvedColor(token.path, mode.id), `${mode.id}/${token.path}`).toBe(value);
          break;
        }
      }
    }
  });
});
