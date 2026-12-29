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
function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const file = resolve(directory, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.name.endsWith('.ts') && !entry.name.endsWith('.d.ts')) inspect(file);
  }
}
function inspect(file) {
  const path = relative(projectRoot, file).replaceAll('\\', '/');
  const layer = path.split('/')[1];
  if (!(layer in allowed)) return;
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  function visit(node) {
    let module;
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) module = node.moduleSpecifier.text;
    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments[0] && ts.isStringLiteral(node.arguments[0])) module = node.arguments[0].text;
    if (module) {
      const target = module.startsWith('.') ? relative(projectRoot, resolve(dirname(file), module)).replaceAll('\\', '/') : module;
      const destination = target.startsWith('src/') ? target.split('/')[1] : null;
      if ((destination && !allowed[layer].has(destination)) || (['core', 'content', 'sim'].includes(layer) && (module.startsWith('pixi.js') || module.startsWith('node:')))) failures.push(`${path}: ${layer} cannot import ${module}`);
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
