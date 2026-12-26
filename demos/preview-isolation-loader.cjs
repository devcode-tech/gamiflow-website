/**
 * Build-time TypeScript AST isolation loader strictly for static Website demo bundles.
 *
 * Keeps `TapReactionGame.tsx`, `BrandQuizGame.tsx`, and `EngageClaimView.tsx`
 * 100% unmodified in App (`c328a561`) while guaranteeing zero `fetch()` calls
 * and zero `/api/public/engage/...` strings enter static website demo chunks.
 */
const ts = require('C:/gamiflow/.worktrees/app-w8a-r1-preview/node_modules/typescript');

module.exports = function previewIsolationLoader(source) {
  if (!source.includes('/api/public/engage/') && !source.includes('fetch(') && !/\bfetch\s*\(/.test(source)) {
    return source;
  }

  const sf = ts.createSourceFile(this.resourcePath, source, ts.ScriptTarget.Latest, true);
  const edits = [];

  function visit(node) {
    if (
      ts.isCallExpression(node) &&
      ts.isIdentifier(node.expression) &&
      node.expression.text === 'fetch'
    ) {
      edits.push({
        start: node.getStart(sf),
        end: node.getEnd(),
        text: 'Promise.reject(new Error("Preview demo blocks live network fetch"))',
      });
      return; // Do not recurse inside replaced call arguments
    }
    ts.forEachChild(node, visit);
  }

  visit(sf);

  let out = source;
  // Apply AST call replacements from end to start to preserve offsets
  edits.sort((a, b) => b.start - a.start);
  for (const edit of edits) {
    out = out.slice(0, edit.start) + edit.text + out.slice(edit.end);
  }

  // Neutralize any remaining literal `/api/public/engage/` string references outside the replaced fetch()
  out = out.replace(/\/api\/public\/engage\//g, '/preview-isolated/');
  return out;
};
