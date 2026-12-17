// Guards the Figma → code token contract. Run with `npm run check:tokens`.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { aliasPath, canonical, cssLiteral, cssVar, loadEffectiveTokens, loadLocalTokens, loadSemanticOverrides, loadTokens, MODES } from './tokens-lib.mjs';

// Fingerprint of the Figma variables (non-legacy) computed inside the Figma file.
// Update it only when re-syncing the snapshot from Figma; see docs/tokens.md.
const FIGMA = { file: 'RVWrmLTShZ3UuEg2nzmqrg', syncedAt: '2026-10-26', variables: 346, hash: '5825f3e0' };

const tokens = loadTokens();
const { count, hash } = canonical(tokens);
assert.equal(tokens.primitive.length, 193, 'Primitive must contain 193 variables');
for (const m of MODES) assert.equal(tokens.semantic[m.id].length, 153, `Semantic/${m.name} must contain 153 variables`);
assert.equal(count, FIGMA.variables);
assert.equal(hash, FIGMA.hash, `Snapshot differs from Figma ${FIGMA.file} (${FIGMA.syncedAt}). Re-sync before editing the JSON.`);
const effectiveTokens = loadEffectiveTokens(tokens);
const overrides = loadSemanticOverrides();
const primarySubtle = 'Color/Primary/Text/Subtle';
const primarySoft = 'Color/Primary/Text/Soft';
const localPrimaryRoles = [primarySubtle, 'Color/Primary/Border/Soft', 'Color/Primary/Border/Subtle'];
const effectivePrimitiveByPath = new Map(effectiveTokens.primitive.map(token => [token.path, token]));
const luminance = ({ hex, alpha }) => {
  assert.equal(alpha, 1, 'Text contrast checks require opaque palette colors');
  const [red, green, blue] = hex.slice(1).match(/../g).map(channel => {
    const srgb = parseInt(channel, 16) / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};
// The whitelist is limited by both semantic role and original alias family.
// Numeric Neutral aliases in Base move to the matching Slate step; White,
// Black and Transparent aliases, Avila neutrals and unrelated roles stay intact.
const isNumericNeutral = token => token.path.startsWith('Color/Neutral/') && /^Color\/Neutral\/\d+$/.test(aliasPath(token.$value));
const expectedSlate = new Map([
  ['50', '#f8fafc'], ['100', '#f1f5f9'], ['200', '#e2e8f0'], ['300', '#cbd5e1'],
  ['400', '#94a3b8'], ['500', '#64748b'], ['600', '#475569'], ['700', '#334155'],
  ['800', '#1e293b'], ['900', '#0f172a'], ['950', '#020617'],
]);
const slate = loadLocalTokens().filter(token => token.path.startsWith('Color/Slate/'));
assert.equal(slate.length, expectedSlate.size, 'The local Slate ramp must contain all eleven canonical stops');
let previousSlateLuminance = Infinity;
for (const [step, hex] of expectedSlate) {
  const color = effectivePrimitiveByPath.get(`Color/Slate/${step}`)?.$value;
  assert.ok(color, `Missing local Slate ${step}`);
  assert.equal(color.hex, hex, `Slate ${step}: preserve the requested canonical sRGB value`);
  assert.ok(luminance(color) < previousSlateLuminance, 'Slate luminance must decrease continuously from 50 to 950');
  previousSlateLuminance = luminance(color);
}
// Dark pastel fills (requested 2026-10-27): in dark modes, filled roles sit on their 300/200/100 stops and
// the text on them (Text/Contrast) is the darkest neutral; the Tooltip's Opacity/Strong becomes a light frosted fill.
const FILL_RAMPS = { Info: 'Blue', Success: 'Green', Warning: 'Yellow', Caution: 'Orange', Danger: 'Red', Accent: 'Purple' };
const darkFills = mode => {
  if (mode.appearance !== 'dark') return new Map();
  const neutral = mode.brand === 'base' ? 'Slate' : 'Neutral';
  const ramps = { Primary: mode.brand === 'base' ? 'Blue' : 'Valle', ...FILL_RAMPS, Neutral: neutral };
  const steps = [['Default', 300], ['State/Hover', 200], ['State/Pressed', 100]];
  const fills = new Map();
  for (const [role, ramp] of Object.entries(ramps)) for (const [state, step] of steps) {
    fills.set(`Color/${role}/Background/${state}`, `{Color.${ramp}.${role === 'Neutral' ? { 300: 200, 200: 100, 100: 50 }[step] : step}}`);
  }
  // Brand surfaces (Login, Home and Dashboard feature panels) carry Text/Contrast too, so Strong turns pastel as well.
  fills.set('Color/Primary/Background/Strong', `{Color.${ramps.Primary}.200}`);
  fills.set('Color/Neutral/Background/Opacity/Strong', '{Color.Transparent.White.900}');
  fills.set('Color/Neutral/Text/Contrast', `{Color.${neutral}.900}`);
  return fills;
};
assert.deepEqual(Object.keys(overrides).sort(), ['avila', 'avila-dark', 'base', 'base-dark'], 'Only the requested Primary light overrides, Base neutral overrides and dark pastel fills are allowed');
for (const mode of MODES) {
  const effectiveByPath = new Map(effectiveTokens.semantic[mode.id].map(token => [token.path, token]));
  const neutralRoles = mode.brand === 'base' ? tokens.semantic[mode.id].filter(isNumericNeutral) : [];
  const fills = darkFills(mode);
  const localRoles = [...new Set([...(mode.appearance === 'light' ? localPrimaryRoles : []), ...neutralRoles.map(token => token.path), ...fills.keys()])];
  assert.equal(effectiveByPath.size, tokens.semantic[mode.id].length, `${mode.name}: semantic paths must remain unchanged`);
  assert.deepEqual((overrides[mode.id] ?? []).map(token => token.path).sort(), [...localRoles].sort(), `${mode.name}: only the requested Primary light roles, Base numeric Neutral roles and dark pastel fills may be locally overridden`);
  for (const [path, alias] of fills) assert.equal(effectiveByPath.get(path).$value, alias, `${mode.name}/${path}: dark pastel fills use ${alias}`);
  if (fills.size) {
    const contrast = effectivePrimitiveByPath.get(aliasPath(effectiveByPath.get('Color/Neutral/Text/Contrast').$value)).$value;
    for (const path of fills.keys()) {
      if (!/\/Background\/(Default|Strong|State\/(Hover|Pressed))$/.test(path)) continue;
      const fill = effectivePrimitiveByPath.get(aliasPath(effectiveByPath.get(path).$value)).$value;
      const [low, high] = [luminance(fill), luminance(contrast)].sort((x, y) => x - y);
      const ratio = (high + 0.05) / (low + 0.05);
      assert.ok(ratio >= 4.5, `${mode.name}: Text/Contrast on ${path} is ${ratio.toFixed(2)}:1, below 4.5:1`);
    }
  }
  for (const token of tokens.semantic[mode.id]) {
    if (localRoles.includes(token.path)) continue;
    assert.deepEqual(effectiveByPath.get(token.path), token, `${mode.name}/${token.path}: unrelated Figma tokens must remain unchanged`);
  }
  for (const token of neutralRoles) {
    if (fills.has(token.path)) continue;
    assert.equal(effectiveByPath.get(token.path).$value, token.$value.replace('{Color.Neutral.', '{Color.Slate.'), `${mode.name}/${token.path}: Slate must preserve the snapshot's numeric stop`);
  }
  if (mode.brand === 'base') {
    const ratios = [];
    for (const surface of ['Canvas', 'Surface/Level 0', 'Surface/Level 1']) {
      const background = effectivePrimitiveByPath.get(aliasPath(effectiveByPath.get(`Color/Neutral/Background/${surface}`).$value)).$value;
      for (const role of ['Default', 'Soft']) {
        const foreground = effectivePrimitiveByPath.get(aliasPath(effectiveByPath.get(`Color/Neutral/Text/${role}`).$value)).$value;
        const [low, high] = [luminance(background), luminance(foreground)].sort((a, b) => a - b);
        const ratio = (high + 0.05) / (low + 0.05);
        assert.ok(ratio >= 4.5, `${mode.name}: Neutral Text ${role} on ${surface} is ${ratio.toFixed(2)}:1, below 4.5:1`);
        ratios.push(ratio);
      }
    }
    console.log(`Local Slate / ${mode.name}: ${neutralRoles.length} matching numeric aliases; body text minimum ${Math.min(...ratios).toFixed(2)}:1 across Canvas and Surface 0/1.`);
  }
  const subtle = effectiveByPath.get(primarySubtle);
  const soft = effectiveByPath.get(primarySoft);
  const subtleColor = effectivePrimitiveByPath.get(aliasPath(subtle.$value)).$value;
  const softColor = effectivePrimitiveByPath.get(aliasPath(soft.$value)).$value;
  assert.ok(luminance(subtleColor) > luminance(softColor), `${mode.name}: Primary Text Subtle must be lighter than Soft`);
  if (mode.appearance === 'light') {
    const palette = mode.brand === 'avila' ? 'Valle' : 'Blue';
    assert.equal(subtle.$value, `{Color.${palette}.500}`, `${mode.name}: use the existing 500 palette step for the requested distinction`);
    const white = effectivePrimitiveByPath.get('Color/Neutral/White').$value;
    const contrast = (luminance(white) + 0.05) / (luminance(subtleColor) + 0.05);
    assert.ok(contrast >= 3, `${mode.name}: Primary Text Subtle on white is ${contrast.toFixed(2)}:1, below the 3:1 large-text threshold`);
    console.log(`Local Primary/Text/Subtle / ${mode.name}: ${subtle.$value} (${contrast.toFixed(2)}:1 on white; large text only, Soft unchanged).`);
    for (const [role, step] of [['Soft', '400'], ['Subtle', '200']]) {
      assert.equal(effectiveByPath.get(`Color/Primary/Border/${role}`).$value, `{Color.${palette}.${step}}`, `${mode.name}: requested ${role} border step`);
    }
    const borderColors = ['Strong', 'Default', 'Soft', 'Subtle'].map(role => effectivePrimitiveByPath.get(aliasPath(effectiveByPath.get(`Color/Primary/Border/${role}`).$value)).$value);
    for (let index = 1; index < borderColors.length; index++) assert.ok(luminance(borderColors[index]) > luminance(borderColors[index - 1]), `${mode.name}: border scale must become lighter from Strong to Subtle`);
    for (const role of ['Default', 'Soft']) {
      const color = effectivePrimitiveByPath.get(aliasPath(effectiveByPath.get(`Color/Primary/Text/${role}`).$value)).$value;
      assert.ok((luminance(white) + 0.05) / (luminance(color) + 0.05) >= 4.5, `${mode.name}: body text roles retain AA contrast`);
    }

  }
}
assert.equal(canonical(tokens).hash, FIGMA.hash, 'Applying local overrides must not mutate the verified snapshot');

execFileSync(process.execPath, [new URL('./build-tokens.mjs', import.meta.url).pathname, '--check'], { stdio: 'inherit' });

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

/** A declared custom property can still be invalid if any dependency is cyclic. */
function assertResolvableGraph(declarations, scope) {
  const resolved = new Set();
  const stack = [];
  function visit(name) {
    assert.ok(declarations.has(name), `${scope}: unresolved CSS variable ${name}`);
    const cycleStart = stack.indexOf(name);
    assert.equal(cycleStart, -1, `${scope}: CSS variable cycle: ${[...stack.slice(cycleStart), name].join(' -> ')}`);
    if (resolved.has(name)) return;
    stack.push(name);
    for (const [, dependency] of declarations.get(name).matchAll(/var\(\s*(--[\w-]+)/g)) visit(dependency);
    stack.pop();
    resolved.add(name);
  }
  for (const name of declarations.keys()) visit(name);
}

// Exercise both failure paths so the regression guard also catches indirect
// cycles, rather than only comparing Radius.Full with its own name.
assert.throws(() => assertResolvableGraph(new Map([
  ['--avila-test-a', 'var(--avila-test-a)'],
]), 'direct cycle fixture'), /CSS variable cycle/);
assert.throws(() => assertResolvableGraph(new Map([
  ['--avila-test-a', 'var(--avila-test-b)'],
  ['--avila-test-b', 'var(--avila-test-a)'],
]), 'indirect cycle fixture'), /CSS variable cycle/);

// Evaluate every emitted mode with its shared primitives and composite styles.
// Parsing the generated declarations catches a generator bug even when the
// snapshot fingerprint and generated-file freshness checks both pass.
const tokenCss = read('src/design-tokens/avila-tokens.css');
const blocks = [...tokenCss.matchAll(/([^{}]+)\{([^{}]*)\}/g)];
const declarationsFor = (marker) => {
  const block = blocks.find(([, selector]) => selector.includes(marker));
  assert.ok(block, `Generated CSS block missing: ${marker}`);
  return new Map([...block[2].matchAll(/^\s*(--avila-[\w-]+):\s*([^;]*);/gm)].map(([, name, value]) => [name, value.trim()]));
};
const primitives = declarationsFor('/* Primitive / Root');
const local = declarationsFor('/* Local primitive extensions');
for (const token of loadLocalTokens()) {
  assert.ok(!tokens.primitive.some(item => item.path === token.path), `Local extension overrides Figma: ${token.path}`);
  assert.equal(local.get(cssVar('primitive', token.path)), cssLiteral(token), `Local extension not emitted: ${token.path}`);
}
const styles = declarationsFor('/* Text & effect styles:');
const primitiveFull = tokens.primitive.find((token) => token.path === 'Radius/Full');
assert.ok(primitiveFull, 'Primitive Radius/Full must exist');
for (const mode of MODES) {
  const semantic = declarationsFor(`/* Semantic / ${mode.name} */`);
  const effectiveByPath = new Map(effectiveTokens.semantic[mode.id].map(token => [token.path, token]));
  for (const token of effectiveByPath.values()) {
    const target = aliasPath(token.$value);
    const collection = effectiveByPath.has(target) && target !== token.path ? 'semantic' : 'primitive';
    assert.equal(semantic.get(cssVar('semantic', token.path)), `var(${cssVar(collection, target)})`, `${mode.name}/${token.path}: generated CSS must reflect the effective alias`);
  }
  const declarations = new Map([...primitives, ...local, ...semantic, ...styles]);
  assertResolvableGraph(declarations, `Semantic/${mode.name}`);
  assert.equal(semantic.get(cssVar('semantic', 'Radius/Full')), `var(${cssVar('primitive', 'Radius/Full')})`, `${mode.name}: full radius must reference its primitive namesake`);
  assert.equal(primitives.get(cssVar('primitive', 'Radius/Full')), cssLiteral(primitiveFull), `${mode.name}: full radius must preserve the Figma primitive value`);
}
const walk = (dir) => readdirSync(new URL(`../${dir}`, import.meta.url)).flatMap((name) => {
  const path = `${dir}/${name}`;
  return statSync(new URL(`../${path}`, import.meta.url)).isDirectory() ? walk(path) : [path];
});
const sources = walk('src').filter((p) => /\.(tsx?|css)$/.test(p) && !p.startsWith('src/design-tokens/'));
// Motion extends the Figma snapshot. Missing custom properties silently discard
// entire transition declarations, so validate their dependencies as well.
const motionTokens = read('src/styles/motion/tokens.css');
assertResolvableGraph(new Map([...motionTokens.matchAll(/^\s*(--[\w-]+):\s*([^;]*);/gm)]
  .map(([, name, value]) => [name, value.trim()])), 'Motion scale');
const localProperties = new Set(sources.flatMap(file => [...read(file).matchAll(/(--[\w-]+)['"]?\s*:/g)]
  .map(([, name]) => name)));
const declared = new Set([...read('src/design-tokens/avila-tokens.css').matchAll(/^\s*(--avila-[\w-]+):/gm)].map((m) => m[1]));
const colorKeys = new Set([...read('src/design-tokens/tailwind-theme.css').matchAll(/--color-([\w-]+):/g)].map((m) => m[1]));
const shadowKeys = new Set(['none', ...[...read('src/design-tokens/tailwind-theme.css').matchAll(/--shadow-([\w-]+):/g)].map((m) => m[1])]);

const LEGACY = [
  [/\(--(color|size|typography|radius)-/, 'pre-Figma CSS variable'],
  [/\bdata-theme\b/, 'data-theme (use data-brand + data-appearance)'],
  [/-(primary|secondary|neutral|info|success|warning|danger|accent)-bg-/, 'legacy "-bg-" utility (use "-background-")'],
  [/-secondary-(text|border|background)-/, 'legacy "secondary" role (Primary or Info)'],
  [/rounded(-[trblse]{1,2})?-(container|input|icon-button|button)-/, 'legacy radius utility'],
];
const errors = [];
// Measured by the installed Base UI Select/Combobox Positioner at runtime.
// Keep this exception local: these are layout measurements, not design tokens.
const runtimeProperties = new Map([
  ['src/components/Forms/SelectInput/select-input.css', new Set(['--anchor-width', '--available-width', '--available-height'])],
]);
for (const file of sources) {
  const text = read(file);
  for (const [, name] of text.matchAll(/var\(\s*(--[\w-]+)\s*\)/g)) {
    if (!name.startsWith('--avila-') && !localProperties.has(name) && !runtimeProperties.get(file)?.has(name)) errors.push(`${file}: unresolved custom property ${name}`);
  }
  for (const [pattern, label] of LEGACY) if (pattern.test(text)) errors.push(`${file}: ${label}`);
  if (/#[0-9a-f]{3,8}\b/i.test(text.replace(/\/\/.*$|\/\*[\s\S]*?\*\//gm, '')) && !file.endsWith('.stories.tsx')) errors.push(`${file}: hard-coded hex color`);
  // Names ending in "-" are prefixes completed at runtime (e.g. Foundations).
  for (const [, name] of text.matchAll(/var\((--avila-[\w-]+)/g)) if (!name.endsWith('-') && !declared.has(name)) errors.push(`${file}: unknown token ${name}`);
  if (file.endsWith('.tsx')) {
    const utility = /(?<![\w-])(?:[\w-]+:)*(?:bg|text|border(?:-[trblxy])?|ring|caret|fill|stroke|outline|divide|decoration)-((?:primary|info|success|warning|caution|danger|accent|neutral|effect)-[a-z0-9-]+)/g;
    for (const [, key] of text.matchAll(utility)) if (!colorKeys.has(key)) errors.push(`${file}: unknown color utility "${key}"`);
    for (const [, key] of text.matchAll(/(?<![\w-])(?:[\w-]+:)*shadow-([a-z][a-z0-9-]*)/g)) {
      if (!key.endsWith('-') && !shadowKeys.has(key)) errors.push(`${file}: unknown shadow utility "shadow-${key}"`);
    }
  }
}
assert.deepEqual(errors, [], `Token contract violations:\n${errors.join('\n')}`);

console.log(`Figma snapshot ${FIGMA.file} OK: ${tokens.primitive.length} primitives + 153 semantic × ${MODES.length} modes (hash ${hash}); generated CSS up to date; CSS references resolve without cycles in every mode; ${sources.length} source files use only Figma tokens.`);
