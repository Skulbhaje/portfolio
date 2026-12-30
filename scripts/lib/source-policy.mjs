import ts from 'typescript';

/** A deliberately narrow, testable policy for this static portfolio, not ESLint. */
export function checkSourcePolicy(filename, source) {
  const file = filename.replaceAll('\\', '/');
  const diagnostics = [];
  const report = (rule, message, position = 0) => {
    const { line } = ast.getLineAndCharacterOfPosition(position);
    diagnostics.push({ file, line: line + 1, rule, message });
  };
  const kind = file.endsWith('.tsx') ? ts.ScriptKind.TSX :
    file.endsWith('.jsx') ? ts.ScriptKind.JSX :
    /\.[cm]?js$/.test(file) ? ts.ScriptKind.JS : ts.ScriptKind.TS;
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, kind);
  for (const issue of ast.parseDiagnostics) {
    report('syntax', ts.flattenDiagnosticMessageText(issue.messageText, ' '), issue.start ?? 0);
  }
  if (/^(?:src\/)?(?:middleware|proxy)\.[cm]?[jt]sx?$/.test(file) ||
      /^src\/app\/api(?:\/|$)/.test(file) ||
      /^src\/app\/.*(?:^|\/)route\.[cm]?[jt]sx?$/.test(file) ||
      /^src\/app\/route\.[cm]?[jt]sx?$/.test(file)) {
    report('static-export', 'Runtime API/route handler, middleware or proxy is outside the static hosting contract.');
  }
  // Compiler suppressions in comment lines; do not match quoted tutorial text.
  for (const match of source.matchAll(/^\s*\/\/\s*@ts-(?:ignore|nocheck)\b.*$/gm)) {
    report('type-suppression', 'Do not suppress TypeScript errors to bypass a check.', match.index);
  }
  const callName = expression => ts.isIdentifier(expression) ? expression.text :
    ts.isPropertyAccessExpression(expression) ? expression.name.text : undefined;
  const isFixedPreferenceBootstrap = node => {
    if (file !== 'src/app/layout.tsx' || !node.initializer || !ts.isJsxExpression(node.initializer)) return false;
    const expression = node.initializer.expression;
    if (!expression || !ts.isObjectLiteralExpression(expression) || expression.properties.length !== 1) return false;
    const [property] = expression.properties;
    if (!ts.isPropertyAssignment(property) || property.name.getText(ast) !== '__html' ||
        !ts.isIdentifier(property.initializer) || property.initializer.text !== 'boot' ||
        !ts.isJsxSelfClosingElement(node.parent.parent) ||
        node.parent.parent.tagName.getText(ast) !== 'script') return false;
    // Allow only the existing top-level constant, with no template substitutions.
    return ast.statements.some(statement => ts.isVariableStatement(statement) &&
      Boolean(statement.declarationList.flags & ts.NodeFlags.Const) &&
      statement.declarationList.declarations.some(declaration =>
        ts.isIdentifier(declaration.name) && declaration.name.text === 'boot' &&
        declaration.initializer && (ts.isStringLiteral(declaration.initializer) ||
          ts.isNoSubstitutionTemplateLiteral(declaration.initializer))));
  };
  function visit(node) {
    if (node.kind === ts.SyntaxKind.AnyKeyword) {
      report('explicit-any', 'Use a concrete type or unknown with narrowing.', node.getStart(ast));
    }
    if (ts.isExpressionStatement(node) && ts.isStringLiteral(node.expression) &&
        node.expression.text === 'use server') {
      report('static-export', 'Server actions require a runtime server.', node.getStart(ast));
    }
    if ((ts.isCallExpression(node) || ts.isNewExpression(node)) &&
        ['eval', 'Function'].includes(callName(node.expression))) {
      report('dynamic-code', 'Do not execute dynamically constructed source.', node.getStart(ast));
    }
    if (ts.isJsxAttribute(node) && node.name.getText(ast) === 'dangerouslySetInnerHTML' &&
        !isFixedPreferenceBootstrap(node)) {
      report('raw-html', 'Render escaped React content; raw HTML needs explicit review.', node.getStart(ast));
    }
    ts.forEachChild(node, visit);
  }
  visit(ast);
  return diagnostics;
}
