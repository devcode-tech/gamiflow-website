const path = require('node:path');

let cachedTs = null;
function resolveTypeScript(loaderCtx) {
  if (cachedTs) return cachedTs;
  const opts = typeof loaderCtx.getOptions === 'function' ? loaderCtx.getOptions() : {};
  const appRoot = opts.appRoot || process.env.GAMIFLOW_APP_DIR;
  if (!appRoot) {
    throw new Error('ts-loader requires loader option appRoot or GAMIFLOW_APP_DIR');
  }
  cachedTs = require(path.join(path.resolve(appRoot), 'node_modules/typescript'));
  return cachedTs;
}

module.exports = function tsTranspileLoader(source) {
  const ts = resolveTypeScript(this);
  const result = ts.transpileModule(source, {
    fileName: this.resourcePath,
    compilerOptions: {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.ESNext,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
      allowSyntheticDefaultImports: true,
      sourceMap: false,
      removeComments: true,
    },
  });
  return result.outputText;
};
