import primitiveSource from '../../design-tokens/figma/primitive.tokens.json';
import avila from '../../design-tokens/figma/semantic.avila.tokens.json';
import avilaDark from '../../design-tokens/figma/semantic.avila-dark.tokens.json';
import base from '../../design-tokens/figma/semantic.base.tokens.json';
import baseDark from '../../design-tokens/figma/semantic.base-dark.tokens.json';
import stylesSource from '../../design-tokens/figma/styles.tokens.json';
import localSource from '../../design-tokens/local.tokens.json';
import overrideSource from '../../design-tokens/semantic-overrides.json';

export type Token = { path: string; type: string; value: unknown };
export type ColorValue = { hex: string; alpha: number };
export type Dimension = { value: number; unit: string };
export type TextStyle = { fontFamily: string; fontWeight: number; fontSize: Dimension; lineHeight: number; letterSpacing: Dimension };
export const modes = [
  { id: 'avila', label: 'Avila', brand: 'avila', appearance: 'light' },
  { id: 'avila-dark', label: 'Avila Dark', brand: 'avila', appearance: 'dark' },
  { id: 'base', label: 'Base', brand: 'base', appearance: 'light' },
  { id: 'base-dark', label: 'Base Dark', brand: 'base', appearance: 'dark' },
] as const;
export type Mode = typeof modes[number]['id'];

function flatten(group: unknown, prefix = ''): Token[] {
  if (!group || typeof group !== 'object') return [];
  return Object.entries(group).flatMap(([key, child]) => {
    if (key.startsWith('$') || !child || typeof child !== 'object') return [];
    const node = child as Record<string, unknown>;
    const path = prefix ? `${prefix}/${key}` : key;
    return '$value' in node ? [{ path, type: String(node.$type), value: node.$value }] : flatten(child, path);
  });
}
export const localPrimitives = flatten(localSource);
export const primitives = [...flatten(primitiveSource), ...localPrimitives];
export const styles = flatten(stylesSource);
const primitiveMap = new Map(primitives.map(token => [token.path, token]));
const overrideGroups = overrideSource.modes as Partial<Record<Mode, unknown>>;
for (const mode of Object.keys(overrideGroups)) if (!modes.some(item => item.id === mode)) throw new Error(`Unknown semantic override mode: ${mode}`);
export const semanticOverrides = Object.fromEntries(modes.map(mode => [mode.id, flatten(overrideGroups[mode.id])])) as Record<Mode, Token[]>;
const themeMaps = Object.fromEntries(Object.entries({ avila, 'avila-dark': avilaDark, base, 'base-dark': baseDark })
  .map(([mode, source]) => {
    const tokens = new Map(flatten(source).map(token => [token.path, token]));
    for (const override of semanticOverrides[mode as Mode]) {
      const existing = tokens.get(override.path);
      if (!existing) throw new Error(`Unknown semantic override path: ${mode}/${override.path}`);
      if (override.type !== existing.type || override.type !== 'color') throw new Error(`Semantic override must preserve a color token type: ${mode}/${override.path}`);
      if (typeof override.value !== 'string' || !/^\{.+\}$/.test(override.value)) throw new Error(`Semantic override must use a palette alias: ${mode}/${override.path}`);
      const target = primitiveMap.get(override.value.slice(1, -1).replaceAll('.', '/'));
      if (!target || target.type !== 'color' || !target.path.startsWith('Color/') || typeof target.value === 'string') throw new Error(`Unknown primitive palette override: ${override.value}`);
      tokens.set(override.path, { ...existing, ...override });
    }
    return [mode, tokens];
  })) as Record<Mode, Map<string, Token>>;
/** The public reference and resolver expose the same effective values as CSS. */
export const semantic = [...themeMaps.avila.values()];
export const kebab = (path: string) => path.toLowerCase().replaceAll('/', '-').replaceAll(' ', '-');
export const variable = (path: string) => `--avila-semantic-${kebab(path)}`;
export const semanticCSS = (path: string) => `var(${variable(path)})`;

/** Resolve aliases with the same collection precedence as the CSS generator. */
export function resolveToken(path: string, mode: Mode = 'avila'): { token: Token; source: string } {
  const visited = new Set<string>();
  function resolve(current: string, collection: 'semantic' | 'primitive'): { token: Token; source: string } {
    const key = `${collection}:${current}`;
    if (visited.has(key)) throw new Error(`Cyclic token: ${key}`);
    visited.add(key);
    const token = (collection === 'semantic' ? themeMaps[mode] : primitiveMap).get(current);
    if (!token) throw new Error(`Unknown token: ${key}`);
    if (typeof token.value !== 'string' || !/^\{.+\}$/.test(token.value)) return { token, source: current };
    const target = token.value.slice(1, -1).replaceAll('.', '/');
    const next = collection === 'primitive' && primitiveMap.has(target) ? 'primitive'
      : themeMaps[mode].has(target) && target !== current ? 'semantic' : 'primitive';
    return resolve(target, next);
  }
  return resolve(path, 'semantic');
}
export function colorCSS(value: ColorValue) {
  return value.alpha < 1 ? `${value.hex}${Math.round(value.alpha * 255).toString(16).padStart(2, '0')}` : value.hex;
}
export const resolvedColor = (path: string, mode: Mode = 'avila') => colorCSS(resolveToken(path, mode).token.value as ColorValue);
export function swatchText(value: ColorValue) {
  const [r, g, b] = value.hex.slice(1).match(/../g)!.map(channel => {
    const s = (parseInt(channel, 16) / 255) * value.alpha + 1 - value.alpha;
    return s <= .04045 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4;
  });
  const path = .2126 * r + .7152 * g + .0722 * b > .179 ? 'Color/Neutral/Black' : 'Color/Neutral/White';
  return colorCSS(primitiveMap.get(path)!.value as ColorValue);
}
