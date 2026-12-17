// Shared helpers for the Figma token pipeline (DTCG 2025.10 → CSS).
import { readFileSync } from 'node:fs';

export const TOKENS_DIR = new URL('../src/design-tokens/figma/', import.meta.url);
export const MODES = [
  { id: 'base', name: 'Base', brand: 'base', appearance: 'light' },
  { id: 'avila', name: 'Avila', brand: 'avila', appearance: 'light' },
  { id: 'base-dark', name: 'Base Dark', brand: 'base', appearance: 'dark' },
  { id: 'avila-dark', name: 'Avila Dark', brand: 'avila', appearance: 'dark' },
];
export const DEFAULT_MODE = 'avila';

const readJson = (file) => JSON.parse(readFileSync(new URL(file, TOKENS_DIR), 'utf8'));

/** Flattens a DTCG group into [{ path: 'Color/Blue/600', $type, $value, $description }]. */
export function flatten(group, prefix = []) {
  const out = [];
  for (const [key, node] of Object.entries(group)) {
    if (key.startsWith('$') || typeof node !== 'object' || node === null) continue;
    if ('$value' in node) out.push({ path: [...prefix, key].join('/'), ...node });
    else out.push(...flatten(node, [...prefix, key]));
  }
  return out;
}

export function loadTokens() {
  const primitive = flatten(readJson('primitive.tokens.json'));
  const semantic = Object.fromEntries(MODES.map((m) => [m.id, flatten(readJson(`semantic.${m.id}.tokens.json`))]));
  const styles = flatten(readJson('styles.tokens.json'));
  return { primitive, semantic, styles };
}

/** Local additions are intentionally excluded from the verified Figma fingerprint. */
export const loadLocalTokens = () => flatten(JSON.parse(readFileSync(new URL('../src/design-tokens/local.tokens.json', import.meta.url), 'utf8')));

/** Local semantic aliases are kept separate from the immutable Figma snapshot. */
export function loadSemanticOverrides() {
  const source = JSON.parse(readFileSync(new URL('../src/design-tokens/semantic-overrides.json', import.meta.url), 'utf8'));
  if (!source.modes || typeof source.modes !== 'object' || Array.isArray(source.modes)) throw new Error('Semantic overrides must contain a modes object');
  return Object.fromEntries(Object.entries(source.modes).map(([mode, group]) => [mode, flatten(group)]));
}

/** Override existing semantic paths using aliases to existing primitive colors. */
export function applySemanticOverrides(semantic, overrides, primitive) {
  const primitiveByPath = new Map(primitive.map(token => [token.path, token]));
  for (const mode of Object.keys(overrides)) if (!MODES.some(item => item.id === mode)) throw new Error(`Unknown semantic override mode: ${mode}`);
  return Object.fromEntries(MODES.map(mode => {
    const source = semantic[mode.id];
    const sourceByPath = new Map(source.map(token => [token.path, token]));
    const overridesByPath = new Map();
    for (const token of overrides[mode.id] ?? []) {
      const existing = sourceByPath.get(token.path);
      if (!existing) throw new Error(`Semantic override path does not exist in ${mode.id}: ${token.path}`);
      if (overridesByPath.has(token.path)) throw new Error(`Duplicate semantic override in ${mode.id}: ${token.path}`);
      if (token.$type !== existing.$type || token.$type !== 'color') throw new Error(`Semantic overrides must preserve a color token type: ${mode.id}/${token.path}`);
      if (!isAlias(token.$value)) throw new Error(`Semantic override must use a palette alias: ${mode.id}/${token.path}`);
      const target = primitiveByPath.get(aliasPath(token.$value));
      if (!target || target.$type !== 'color' || !target.path.startsWith('Color/') || isAlias(target.$value)) throw new Error(`Semantic override must resolve to an existing primitive palette color: ${token.$value}`);
      overridesByPath.set(token.path, token);
    }
    return [mode.id, source.map(token => overridesByPath.has(token.path) ? { ...token, ...overridesByPath.get(token.path) } : token)];
  }));
}

/** Values consumed by CSS, checks and references; loadTokens() stays snapshot-only. */
export function loadEffectiveTokens(snapshot = loadTokens()) {
  const primitive = [...snapshot.primitive, ...loadLocalTokens()];
  return { ...snapshot, primitive, semantic: applySemanticOverrides(snapshot.semantic, loadSemanticOverrides(), primitive) };
}

/** `Background/Surface/Level 0` → `background-surface-level-0` (Figma WEB code syntax). */
export const kebab = (path) => path.toLowerCase().replaceAll('/', '-').replaceAll(' ', '-');
export const cssVar = (collection, path) => `--avila-${collection}-${kebab(path)}`;

export const isAlias = (value) => typeof value === 'string' && /^\{.+\}$/.test(value);
export const aliasPath = (value) => value.slice(1, -1).replaceAll('.', '/');

const dimension = ({ value, unit }) => (value === 0 ? '0' : `${value}${unit}`);

/** Literal CSS value for a primitive token. */
export function cssLiteral(token) {
  const { $type, $value } = token;
  if ($type === 'color') return $value.alpha < 1 ? `${$value.hex}${Math.round($value.alpha * 255).toString(16).padStart(2, '0')}` : $value.hex;
  if ($type === 'dimension') return dimension($value);
  if ($type === 'fontFamily') return `"${$value}", sans-serif`;
  if ($type === 'fontWeight' || $type === 'number') return String($value);
  throw new Error(`Unsupported primitive type ${$type} at ${token.path}`);
}

/** Canonical "name=value per mode" listing; its hash is compared with the one computed inside Figma. */
export function canonical({ primitive, semantic }) {
  const lines = [];
  const lit = (t) => {
    if (t.$type === 'color') {
      const a = t.$value.alpha < 1 ? Math.round(t.$value.alpha * 255).toString(16).padStart(2, '0') : '';
      return t.$value.hex + a;
    }
    if (t.$type === 'dimension') return String(t.$value.value);
    return String(t.$value);
  };
  for (const t of primitive) lines.push(`P:${t.path}=${lit(t)}`);
  for (const t of semantic[MODES[0].id]) {
    const values = MODES.map((m) => {
      const match = semantic[m.id].find((x) => x.path === t.path);
      if (!match) throw new Error(`${t.path} missing in mode ${m.id}`);
      return `@${aliasPath(match.$value)}`;
    });
    lines.push(`S:${t.path}=${values.join('|')}`);
  }
  lines.sort();
  const text = lines.join('\n');
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return { count: lines.length, hash: h.toString(16) };
}
