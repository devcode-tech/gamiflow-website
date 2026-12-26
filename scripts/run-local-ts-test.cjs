// Run local TypeScript contract tests offline without network or credentials.
const fs = require('fs')
const path = require('path')
const ts = require('typescript')
const Module = require('module')

const root = path.resolve(__dirname, '..')
const origResolve = Module._resolveFilename

Module._resolveFilename = function (id, parent, ...rest) {
  if (id.startsWith('@/')) {
    return origResolve.call(this, path.join(root, id.slice(2)), parent, ...rest)
  }
  return origResolve.call(this, id, parent, ...rest)
}

for (const ext of ['.ts', '.tsx']) {
  require.extensions[ext] = (mod, file) => {
    const out = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
      compilerOptions: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.CommonJS,
        esModuleInterop: true,
        jsx: ts.JsxEmit.ReactJSX,
      },
    }).outputText
    mod._compile(out, file)
  }
}

global.fetch = async () => {
  throw new Error('NETWORK_DISABLED_IN_LOCAL_TEST')
}

require(path.resolve(process.argv[2]))
