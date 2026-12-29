import { readdirSync, readFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import ts from 'typescript';

const projectRoot = process.cwd();
const allowed = {
  core: new Set(['core']),
  content: new Set(['core', 'content']),
  sim: new Set(['core', 'content', 'sim']),
  platform: new Set(['core', 'content', 'sim', 'platform']),
  view: new Set(['core', 'content', 'sim', 'view']),
  ui: new Set(['core', 'content', 'sim', 'ui']),
};
const failures = [];
const pureLayers = new Set(['core', 'content', 'sim']);
const config = ts.readConfigFile(resolve('tsconfig.json'), ts.sys.readFile);
if (config.error) throw new Error('Cannot read the TypeScript configuration for boundary validation.');
const compilerOptions = ts.parseJsonConfigFileContent(config.config, ts.sys, projectRoot).options;
function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const file = resolve(directory, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (/\.(?:[cm]?[jt]s|[jt]sx)$/.test(entry.name) && !entry.name.endsWith('.d.ts')) inspect(file);
  }
}
function inspect(file) {
  const path = relative(projectRoot, file).replaceAll('\\', '/');
  const layer = path.split('/')[1];
  if (!(layer in allowed)) return;
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  function visit(node) {
    if (pureLayers.has(layer) && ts.isIdentifier(node) && ['globalThis', 'window', 'self', 'document', 'indexedDB', 'localStorage', 'sessionStorage', 'navigator', 'performance', 'eval', 'Function'].includes(node.text)) {
      failures.push(`${path}: ${layer} cannot access ambient runtime ${node.text}`);
    }
    if (pureLayers.has(layer) && ts.isPropertyAccessExpression(node) && ts.isIdentifier(node.expression) && ((node.expression.text === 'Math' && node.name.text === 'random') || (node.expression.text === 'Date' && node.name.text === 'now'))) {
      failures.push(`${path}: ${layer} must use injected clocks and seeded randomness, not ${node.getText(source)}`);
    }
    let module;
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) module = node.moduleSpecifier.text;
    if (ts.isCallExpression(node) && (node.expression.kind === ts.SyntaxKind.ImportKeyword || (ts.isIdentifier(node.expression) && node.expression.text === 'require'))) {
      if (node.arguments[0] && ts.isStringLiteral(node.arguments[0])) module = node.arguments[0].text;
      else if (pureLayers.has(layer)) failures.push(`${path}: ${layer} cannot use a computed module import`);
    }
    if (module) {
      const resolved = ts.resolveModuleName(module, file, compilerOptions, ts.sys).resolvedModule;
      const target = resolved ? relative(projectRoot, resolved.resolvedFileName).replaceAll('\\', '/') : module.startsWith('.') ? relative(projectRoot, resolve(dirname(file), module)).replaceAll('\\', '/') : module;
      const destination = target.startsWith('src/') ? target.split('/')[1] : null;
      const canonicalJson = layer === 'content' && ['docs/economy/web-balance-v3.json', 'docs/design/world-layout.v3.json'].includes(target);
      const validProjectImport = destination && allowed[layer].has(destination);
      const disallowed = destination ? !validProjectImport : pureLayers.has(layer) && !canonicalJson;
      if (disallowed) failures.push(`${path}: ${layer} cannot import ${module} (resolved: ${target})`);
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}
walk(resolve('src'));
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else console.log('Module boundaries: PASS');
