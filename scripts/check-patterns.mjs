// Quantitative contrast contract for the shared Pattern color recipes.
// Run with `node scripts/check-patterns.mjs`. This checks the declared recipes,
// not arbitrary descendant overrides or a complete rendered accessibility audit.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { aliasPath, cssVar, isAlias, loadEffectiveTokens, MODES } from './tokens-lib.mjs';

const MIN_TEXT_CONTRAST = 4.5;
const brandBackground = { light: 'Color/Primary/Background/Strong', dark: 'Color/Primary/Background/Subtle' };
const brandForeground = { light: 'Color/Neutral/Text/Contrast', dark: 'Color/Neutral/Text/Headline' };
const recipes = [
  { name: 'feature', selector: '.pattern-feature', background: 'Color/Primary/Background/Strong', foreground: 'Color/Neutral/Text/Contrast' },
  { name: 'sidebar', selector: '.pattern-shell-sidebar', background: 'Color/Neutral/Background/Surface/Level 0', foreground: 'Color/Neutral/Text/Default' },
  { name: 'selection', selector: '.pattern-shell-nav button[aria-current="page"]', background: 'Color/Primary/Background/Subtle', foreground: 'Color/Primary/Text/Default' },
  { name: 'reading', selector: '.pattern-surface', background: 'Color/Neutral/Background/Surface/Level 0', foreground: 'Color/Neutral/Text/Default' },
  { name: 'accent-icon', selector: '.pattern-accent-icon', background: 'Color/Primary/Background/Strong', foreground: 'Color/Neutral/Text/Contrast' },
  { name: 'metric-icon', selector: '.pattern-dashboard-metric-icon', background: 'Color/Primary/Background/Default', foreground: 'Color/Neutral/Text/Contrast' },
  { name: 'project-detail', selector: '.pattern-dashboard-detail', background: 'Color/Primary/Background/Strong', foreground: 'Color/Neutral/Text/Contrast' },
  { name: 'home-preview', selector: '.pattern-home-preview', background: 'Color/Primary/Background/Strong', foreground: 'Color/Neutral/Text/Contrast' },
  { name: 'login-reading', selector: '.pattern-login-feature', background: brandBackground, foreground: brandForeground },
  { name: 'table-head', selector: '.pattern-dashboard-table-head', background: 'Color/Neutral/Background/Soft', foreground: 'Color/Neutral/Text/Headline' },
];

/** Read leaf rules, retaining media/supports context for conditional overrides. */
function cssRules(source) {
  const css = source.replace(/\/\*[\s\S]*?\*\//g, '');
  const stack = [];
  const rules = [];
  let cursor = 0;
  let quote;
  for (let index = 0; index < css.length; index++) {
    const char = css[index];
    if (quote) {
      if (char === '\\') index++;
      else if (char === quote) quote = undefined;
      continue;
    }
    if (char === '"' || char === "'") { quote = char; continue; }
    if (char === '{') {
      if (stack.length) stack.at(-1).nested = true;
      stack.push({ header: css.slice(cursor, index).trim(), start: index + 1, nested: false });
      cursor = index + 1;
    } else if (char === '}') {
      const block = stack.pop();
      assert.ok(block, 'Unexpected closing brace in Patterns CSS');
      if (!block.header.startsWith('@') && !block.nested) {
        const declarations = new Map();
        for (const declaration of css.slice(block.start, index).split(';')) {
          const match = declaration.match(/^\s*([\w-]+)\s*:\s*(.*?)\s*$/s);
          if (!match) continue;
          // background shorthand resets background-color too; preserve order.
          const property = match[1] === 'background-color' ? 'background' : match[1];
          declarations.set(property, match[2].replace(/\s*!important\s*$/, '').trim());
        }
        rules.push({ selectors: block.header.split(',').map(selector => selector.trim()), context: stack.map(parent => parent.header).join(' / '), declarations });
      }
      cursor = index + 1;
    }
  }
  assert.equal(stack.length, 0, 'Unclosed block in Patterns CSS');
  return rules;
}

const rules = cssRules(readFileSync(new URL('../src/patterns/patterns.css', import.meta.url), 'utf8'));
for (const [selector, mode] of [['[data-brand][data-appearance]', 'light'], ['[data-brand][data-appearance="dark"]', 'dark']]) {
  const declaration = rules.find(rule => rule.selectors.includes(selector))?.declarations.get('--pattern-brand-foreground');
  const background = rules.find(rule => rule.selectors.includes(selector))?.declarations.get('--pattern-login-background');
  assert.equal(background, `var(${cssVar('semantic', brandBackground[mode])})`, `${mode}: Login keeps a deep reading surface`);
  assert.equal(declaration, `var(${cssVar('semantic', brandForeground[mode])})`, `${mode}: deep brand surfaces retain their intended foreground`);
}
// Login's descendants must inherit the deep-surface color, not the control foreground.
const loginSource = readFileSync(new URL('../src/patterns/Login/Login.tsx', import.meta.url), 'utf8');
assert.ok(!loginSource.includes('text-neutral-text-contrast'), 'Login brand copy must inherit the deep-surface foreground');
const cssErrors = [];
for (const recipe of recipes) {
  const matching = rules.filter(rule => rule.selectors.includes(recipe.selector));
  if (!matching.length) { cssErrors.push(`${recipe.name}: missing CSS recipe ${recipe.selector}`); continue; }
  const base = new Map(matching.filter(rule => !rule.context).flatMap(rule => [...rule.declarations]));
  // Check the base cascade and every conditional override against the same pair.
  for (const context of new Set(['', ...matching.map(rule => rule.context)])) {
    const declarations = new Map([...base, ...matching.filter(rule => context && rule.context === context).flatMap(rule => [...rule.declarations])]);
    for (const [property, path] of [['background', recipe.background], ['color', recipe.foreground]]) {
      const expected = `var(${path === brandForeground ? '--pattern-brand-foreground' : path === brandBackground ? '--pattern-login-background' : cssVar('semantic', path)})`;
      if (declarations.get(property) !== expected) cssErrors.push(`${recipe.name}${context ? ` (${context})` : ''}: ${property} must use ${expected}; found ${declarations.get(property) ?? '(not declared)'}`);
    }
    // A translucent recipe cannot be evaluated against a single known backdrop.
    if (declarations.has('opacity') && Number(declarations.get('opacity')) !== 1) cssErrors.push(`${recipe.name}: opacity changes the tested color pair`);
  }
}

const { primitive, semantic } = loadEffectiveTokens();
const primitiveByPath = new Map(primitive.map(token => [token.path, token]));

/** Match the generator's collection-aware alias semantics, including namesakes. */
function colorFor(path, mode) {
  const semanticByPath = new Map(semantic[mode.id].map(token => [token.path, token]));
  const resolving = new Set();
  function resolve(collection, tokenPath) {
    const key = `${collection}:${tokenPath}`;
    assert.ok(!resolving.has(key), `${mode.name}: cyclic token alias at ${key}`);
    resolving.add(key);
    const token = (collection === 'semantic' ? semanticByPath : primitiveByPath).get(tokenPath);
    assert.ok(token, `${mode.name}: unresolved token ${key}`);
    if (isAlias(token.$value)) {
      const target = aliasPath(token.$value);
      const useSemantic = semanticByPath.has(target) && !(collection === 'semantic' && target === tokenPath);
      const nextCollection = collection === 'primitive' && primitiveByPath.has(target) ? 'primitive'
        : useSemantic ? 'semantic' : primitiveByPath.has(target) ? 'primitive' : 'semantic';
      return resolve(nextCollection, target);
    }
    assert.equal(token.$type, 'color', `${mode.name}: ${key} must resolve to a color`);
    assert.equal(token.$value.colorSpace, 'srgb', `${mode.name}: ${key} must use sRGB`);
    assert.equal(token.$value.alpha, 1, `${mode.name}: ${key} must be opaque to measure this recipe independently`);
    assert.match(token.$value.hex, /^#[0-9a-f]{6}$/i, `${mode.name}: ${key} must have an emitted RGB hex value`);
    // cssLiteral emits hex, so measure those bytes rather than rounded DTCG components.
    return token.$value.hex;
  }
  return resolve('semantic', path);
}

function luminance(hex) {
  const [red, green, blue] = hex.slice(1).match(/../g).map(channel => {
    const srgb = parseInt(channel, 16) / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}
function contrast(background, foreground) {
  const values = [luminance(background), luminance(foreground)].sort((a, b) => a - b);
  return (values[1] + 0.05) / (values[0] + 0.05);
}

const contrastErrors = [];
for (const mode of MODES) {
  const results = recipes.map(recipe => {
    const background = colorFor(typeof recipe.background === 'string' ? recipe.background : recipe.background[mode.appearance], mode);
    const foreground = colorFor(typeof recipe.foreground === 'string' ? recipe.foreground : recipe.foreground[mode.appearance], mode);
    const ratio = contrast(background, foreground);
    if (ratio < MIN_TEXT_CONTRAST) contrastErrors.push(`${mode.name}/${recipe.name}: ${foreground} on ${background} = ${ratio.toFixed(2)}:1, below ${MIN_TEXT_CONTRAST}:1`);
    return `${recipe.name} ${ratio.toFixed(2)}:1`;
  });
  console.log(`Patterns / ${mode.name}: ${results.join(' · ')}`);
}
assert.deepEqual([...cssErrors, ...contrastErrors], [], `Pattern recipe contract violations:\n${[...cssErrors, ...contrastErrors].join('\n')}`);
console.log(`Patterns OK: ${recipes.length} CSS recipes match the measured semantic pairs; text contrast ≥ ${MIN_TEXT_CONTRAST}:1 across ${MODES.length} modes.`);
