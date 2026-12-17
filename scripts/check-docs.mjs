import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { toId } from 'storybook/internal/csf';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const absolute = (file) => path.join(root, file);
const read = (file) => fs.readFileSync(absolute(file), 'utf8');
const walk = (directory) => fs.readdirSync(absolute(directory), { withFileTypes: true })
  .flatMap((entry) => entry.isDirectory() ? walk(`${directory}/${entry.name}`) : [`${directory}/${entry.name}`]);
const files = walk('src');
const pages = files.filter((file) => file.endsWith('.mdx'));
const stories = new Map();
const navigationRoots = new Set(['Get started', 'Foundations', 'Components', 'Patterns', 'Resources']);
const ids = new Set();
const errors = [];
const fail = (file, message) => errors.push(`${file}: ${message}`);
// Keep the documentation frame on the DS palette too, not just its samples.
for (const file of ['.storybook/editorial.css', '.storybook/theme.ts']) {
  if (/#[\da-f]{3,8}\b/i.test(read(file))) fail(file, 'Usa la paleta del DS: variables CSS o valores del snapshot, sin colores HEX editoriales propios.');
}
const unwrap = (node) => {
  while (node && (ts.isSatisfiesExpression(node) || ts.isAsExpression(node) || ts.isParenthesizedExpression(node))) node = node.expression;
  return node;
};

for (const file of files.filter((item) => item.endsWith('.stories.tsx'))) {
  const source = read(file);
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let title;
  const exports = new Set();
  for (const statement of ast.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      const object = unwrap(declaration.initializer);
      if (declaration.name.getText(ast) === 'meta' && object && ts.isObjectLiteralExpression(object)) {
        const property = object.properties.find((item) => ts.isPropertyAssignment(item) && item.name.getText(ast) === 'title');
        if (property && ts.isStringLiteral(property.initializer)) title = property.initializer.text;
      }
      if (statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)) exports.add(declaration.name.getText(ast));
    }
  }
  if (!title) { fail(file, 'Falta un título literal en meta.'); continue; }
  if (!navigationRoots.has(title.split('/')[0])) fail(file, `Sección de navegación no estándar: ${title}.`);
  stories.set(file, { title, exports });
  for (const name of exports) ids.add(toId(title, name));
}

const required = ['Uso', 'Ejemplos', 'Anatomía', 'Accesibilidad', 'Implementación', 'Relacionados', 'Referencia'];
const panelContract = [
  { id: 'overview', label: 'Overview', headings: ['Uso', 'Ejemplos', 'Anatomía'] },
  { id: 'accessibility', label: 'Accessibility', headings: ['Accesibilidad'] },
  { id: 'implementation', label: 'Implementation', headings: ['Implementación'] },
  { id: 'resources', label: 'Resources', headings: ['Relacionados', 'Referencia'] },
];
const documentedStories = new Set();
const snippets = new Map();
const links = [];

for (const file of pages) {
  const source = read(file);
  // Ignore code samples when examining headings, tags and navigation.
  const prose = source.replace(/^```[^\n]*\n[\s\S]*?^```/gm, '');
  const componentPage = file.startsWith('src/components/');
  if (!/<DocHeader\b/.test(prose)) fail(file, 'Falta el encabezado DocHeader.');
  if (/^# /m.test(prose)) fail(file, 'El h1 pertenece al DocHeader; usa ## para secciones.');
  if (/^\|.*\|$/m.test(prose)) fail(file, 'MDX no interpreta tablas GFM; usa DocTable para mostrar una tabla semántica.');
  if (componentPage) {
    const panels = [...prose.matchAll(/<DocPanel id="([^"]+)"/g)].map(match => match[1]);
    if (JSON.stringify(panels) !== JSON.stringify(['overview', 'accessibility', 'implementation', 'resources'])) fail(file, 'Faltan las cuatro pestañas editoriales en su orden común.');
    const panelBlocks = [...prose.matchAll(/<DocPanel id="([^"]+)" label="([^"]+)">([\s\S]*?)<\/DocPanel>/g)];
    for (const expected of panelContract) {
      const panel = panelBlocks.find(match => match[1] === expected.id);
      if (!panel || panel[2] !== expected.label) { fail(file, `Falta la pestaña ${expected.label} con su etiqueta común.`); continue; }
      const headings = [...panel[3].matchAll(/^## (.+)$/gm)].map(match => match[1]);
      if (JSON.stringify(headings) !== JSON.stringify(expected.headings)) fail(file, `${expected.label} debe contener: ${expected.headings.join(', ')}.`);
      if (expected.id === 'overview' && !/<Canvas\s+of=\{(\w+)\.Playground\}\s*\/>[\s\S]*?<Controls\s+of=\{\1\.Playground\}\s*\/>/.test(panel[3])) fail(file, 'Overview debe reunir el Playground y sus controles para probar el componente.');
    }
    const headings = [...prose.matchAll(/^## (.+)$/gm)].map((match) => match[1]);
    if (JSON.stringify(headings) !== JSON.stringify(required)) fail(file, `Secciones esperadas en orden: ${required.join(', ')}.`);
    if (!/^#### API & Props$/m.test(prose)) fail(file, 'Falta API & Props bajo el Playground.');
    if ([...prose.matchAll(/<Canvas\s+of=\{\w+\.Playground\}/g)].length !== 1) fail(file, 'Usa una sola vista del Playground, junto a sus controles en Overview.');
    if ([...prose.matchAll(/<Controls\s+of=\{\w+\.Playground\}/g)].length !== 1) fail(file, 'Usa un solo panel de controles del Playground.');
    if (!/<Controls\s+of=\{\w+\.Playground\}/.test(prose)) fail(file, 'Controls debe apuntar a Playground.');
    if (!/<Canvas\s+of=\{\w+\.Playground\}/.test(prose)) fail(file, 'Falta el ejemplo Playground.');
    if (!/```tsx\n/.test(source)) fail(file, 'Falta un ejemplo de implementación TSX.');
    if (!/https:\/\/www\.figma\.com\/design\/[^\s)]+node-id=/.test(prose)) fail(file, 'Falta el nodo Figma de referencia.');
  }

  const imports = new Map([...prose.matchAll(/import \* as (\w+) from ['"](.+?\.stories)['"]/g)]
    .map((match) => [match[1], path.posix.normalize(`${path.posix.dirname(file)}/${match[2]}.tsx`)]));
  const meta = prose.match(/<Meta\s+of=\{(\w+)\}/);
  const standalone = prose.match(/<Meta\s+title="([^"]+)"/);
  if (meta) {
    const storyFile = imports.get(meta[1]);
    const story = stories.get(storyFile);
    if (!story) fail(file, `Meta referencia stories inexistentes: ${meta[1]}.`);
    else {
      if (documentedStories.has(storyFile)) fail(file, `Página duplicada para ${storyFile}.`);
      documentedStories.add(storyFile);
      ids.add(toId(story.title, 'docs'));
    }
  } else if (standalone) {
    if (!navigationRoots.has(standalone[1].split('/')[0])) fail(file, `Sección de navegación no estándar: ${standalone[1]}.`);
    ids.add(toId(standalone[1], 'docs'));
  }
  else fail(file, 'Falta Meta asociado o título de guía.');

  for (const match of prose.matchAll(/<(?:Canvas|Controls)\s+of=\{(\w+)\.(\w+)\}/g)) {
    if (!stories.get(imports.get(match[1]))?.exports.has(match[2])) fail(file, `Story inexistente: ${match[1]}.${match[2]}.`);
  }
  let snippetIndex = 0;
  for (const match of source.matchAll(/^```tsx\n([\s\S]*?)^```/gm)) {
    const virtualFile = absolute(`.docs-example-${snippets.size}.tsx`);
    snippets.set(virtualFile, { code: match[1], file, number: ++snippetIndex });
  }
}

// Every pattern story group must have its own integration documentation.
for (const [file, story] of stories) {
  if (story.title.startsWith('Patterns/') && !documentedStories.has(file)) fail(file, 'Falta la documentación MDX del patrón.');
}

// Public runtime exports must have a story, an MDX page and a catalog card.
const catalogNames = [...read('src/docs/catalogData.ts').matchAll(/"name": "(\w+)"/g)].map(match => match[1]);
if (new Set(catalogNames).size !== catalogNames.length) fail('src/docs/catalogData.ts', 'Hay componentes duplicados en el catálogo.');
for (const match of read('src/components/index.ts').matchAll(/^export \{ (\w+) \} from '(.+)';/gm)) {
  if (!catalogNames.includes(match[1])) fail('src/docs/catalogData.ts', `Falta la tarjeta de ${match[1]}.`);
  const storyFile = `src/components/${match[2].replace(/^\.\//, '')}.stories.tsx`;
  if (!documentedStories.has(storyFile)) fail('src/components/index.ts', `Falta documentación de ${match[1]} (${storyFile}).`);
}

for (const file of files.filter((item) => /\.(mdx|stories\.tsx)$/.test(item) || item === 'src/docs/catalogData.ts')) {
  const source = read(file).replace(/^```[^\n]*\n[\s\S]*?^```/gm, '');
  for (const match of source.matchAll(/(?:\.\/|\/)?\?path=\/(docs|story)\/([^\s"')<>}#]+)/g)) {
    const id = decodeURIComponent(match[2]);
    links.push({ file, id, type: match[1] });
    if (match[0].startsWith('/?')) fail(file, `Usa ?path en lugar de /?path para alojar Storybook en subdirectorios: ${id}.`);
    if (!ids.has(id)) fail(file, `Destino interno inexistente: ${id}.`);
  }
}

// Typecheck the exact TSX shown to consumers without writing generated files.
const config = ts.readConfigFile(absolute('tsconfig.json'), ts.sys.readFile);
const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
const host = ts.createCompilerHost(parsed.options);
const originalGetSourceFile = host.getSourceFile.bind(host);
const originalFileExists = host.fileExists.bind(host);
host.fileExists = (file) => snippets.has(file) || originalFileExists(file);
host.getSourceFile = (file, languageVersion, onError, shouldCreateNewSourceFile) => snippets.has(file)
  ? ts.createSourceFile(file, snippets.get(file).code, languageVersion, true, ts.ScriptKind.TSX)
  : originalGetSourceFile(file, languageVersion, onError, shouldCreateNewSourceFile);
const program = ts.createProgram([...snippets.keys()], parsed.options, host);
for (const diagnostic of ts.getPreEmitDiagnostics(program)) {
  const snippet = diagnostic.file && snippets.get(diagnostic.file.fileName);
  const position = diagnostic.file && diagnostic.start !== undefined
    ? diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start) : null;
  const label = snippet ? `${snippet.file} (TSX ${snippet.number}, línea ${(position?.line ?? 0) + 1})` : diagnostic.file?.fileName ?? 'TypeScript';
  fail(label, ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'));
}

if (process.argv.includes('--built')) {
  const indexFile = absolute('storybook-static/index.json');
  if (!fs.existsSync(indexFile)) fail('storybook-static', 'Ejecuta build-storybook antes de comprobar el índice.');
  else {
    const entries = JSON.parse(fs.readFileSync(indexFile, 'utf8')).entries;
    for (const { file, id, type } of links) {
      if (!entries[id] || entries[id].type !== type) fail(file, `Destino ausente o de otro tipo en el índice compilado: ${id}.`);
    }
    for (const storyFile of documentedStories) {
      const id = toId(stories.get(storyFile).title, 'docs');
      if (entries[id]?.type !== 'docs') fail(storyFile, 'No se generó su página Docs.');
    }
  }
}

if (errors.length) {
  console.error(`Documentación: ${errors.length} problema(s).\n${errors.map((error) => `- ${error}`).join('\n')}`);
  process.exitCode = 1;
} else console.log(`Documentación OK: ${documentedStories.size} páginas asociadas, ${pages.length} MDX, ${snippets.size} ejemplos TSX y ${links.length} enlaces internos${process.argv.includes('--built') ? ' comprobados contra el índice compilado' : ''}.`);
