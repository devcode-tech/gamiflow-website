const path = require('node:path');
const ts = require(path.resolve('C:/gamiflow/app/node_modules/typescript'));

module.exports = function tsTranspileLoader(source) {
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
