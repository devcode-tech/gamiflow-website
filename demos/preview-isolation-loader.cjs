/**
 * Build-time TypeScript AST isolation loader strictly for static Website demo bundles.
 *
 * Keeps live participant components 100% unmodified in App while guaranteeing
 * zero `fetch()` calls and zero `/api/public/engage/...` strings enter static
 * website demo chunks. Resolves TypeScript from the configured App root.
 */
const path = require('node:path');

let cachedTs = null;
function resolveTypeScript(loaderCtx) {
  if (cachedTs) return cachedTs;
  const opts = typeof loaderCtx.getOptions === 'function' ? loaderCtx.getOptions() : {};
  const appRoot = opts.appRoot || process.env.GAMIFLOW_APP_DIR;
  if (!appRoot) {
    throw new Error('preview-isolation-loader requires loader option appRoot or GAMIFLOW_APP_DIR');
  }
  cachedTs = require(path.join(path.resolve(appRoot), 'node_modules/typescript'));
  return cachedTs;
}

module.exports = function previewIsolationLoader(source) {
  if (!source.includes('/api/public/engage/') && !source.includes('fetch(') && !/\bfetch\s*\(/.test(source)) {
    return source;
  }

  const ts = resolveTypeScript(this);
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
