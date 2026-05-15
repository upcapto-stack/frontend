#!/usr/bin/env node
// Enhanced deep audit for complex Tier 1 files (components, services, hooks,
// contexts, stores, middleware, providers, api). Reads each file's full source
// and emits a structured entry with JSX UI extraction and handler analysis.

import { readFileSync, appendFileSync } from 'fs'
import { join, basename, dirname, relative } from 'path'

const args = process.argv.slice(2)
const LIST = args[0] || '/tmp/shared_manual.txt'
const OUT = args[1] || 'etelios_frontend_deep_audit.md'
const MFE = args[2] || 'shared'
const HEADING = args[3] || ''

const files = readFileSync(LIST, 'utf8').trim().split('\n').filter(Boolean)

function safeRead(p) { try { return readFileSync(p, 'utf8') } catch { return '' } }

// Regex extractors
function extractExports(c) {
  const out = new Set()
  let m
  const defaultFn = /export\s+default\s+(?:async\s+)?(?:function\*?|class)\s+(\w+)/g
  while ((m = defaultFn.exec(c)) !== null) out.add(`default: ${m[1]}`)
  const defaultId = /export\s+default\s+([A-Za-z_]\w*)\s*(?:;|$)/gm
  while ((m = defaultId.exec(c)) !== null) out.add(`default: ${m[1]}`)
  const named = /export\s+(?:async\s+)?(?:function\*?|const|let|var|class|interface|type|enum)\s+(\w+)/g
  while ((m = named.exec(c)) !== null) out.add(m[1])
  const list = /export\s+(?:type\s+)?\{([^}]+)\}/g
  while ((m = list.exec(c)) !== null) {
    for (const p of m[1].split(',')) {
      const n = p.trim().split(/\s+as\s+/).pop().trim()
      if (n) out.add(n)
    }
  }
  return [...out]
}

function extractInterfaces(c) {
  const re = /\b(?:export\s+)?interface\s+(\w+)(?:\s+extends\s+[^{]+)?\s*\{([\s\S]*?)\n\}/g
  const out = []
  let m
  while ((m = re.exec(c)) !== null) {
    const fields = m[2].split('\n')
      .map(s => s.trim())
      .filter(s => s && !s.startsWith('//') && !s.startsWith('*'))
      .slice(0, 25)
    out.push({ name: m[1], fields })
  }
  return out
}

function extractTypes(c) {
  const re = /\b(?:export\s+)?type\s+(\w+)\s*=\s*([^\n;]+)/g
  const out = []
  let m
  while ((m = re.exec(c)) !== null) {
    out.push({ name: m[1], def: m[2].slice(0, 200) })
  }
  return out
}

function extractInternalImports(c) {
  const re = /import\s+(?:[^'"]+\s+from\s+)?['"]([^'"]+)['"]/g
  const out = new Set()
  let m
  while ((m = re.exec(c)) !== null) {
    const src = m[1]
    if (src.startsWith('.') || src.startsWith('@etelios/') || src.startsWith('@/')) {
      out.add(src)
    }
  }
  return [...out]
}

function extractApiCalls(c) {
  const out = []
  let m
  const re1 = /\b(?:fetchWithBrowserAuth|cachedFetch|apiClient\.[a-zA-Z]+|fetch)\s*\(\s*[`'"]([^`'")\s,]+)[`'"]?/g
  while ((m = re1.exec(c)) !== null) {
    // Determine method from surrounding context (look ahead for 'method:' in init object)
    const ctx = c.slice(m.index, m.index + 400)
    const methodMatch = ctx.match(/method\s*:\s*['"]([A-Z]+)['"]/)
    out.push({ method: methodMatch ? methodMatch[1] : 'GET', endpoint: m[1] })
  }
  const re2 = /\baxios\.(get|post|put|patch|delete)\s*\(\s*[`'"]([^`'"]+)[`'"]/g
  while ((m = re2.exec(c)) !== null) {
    out.push({ method: m[1].toUpperCase(), endpoint: m[2] })
  }
  // useQuery / useMutation with queryFn callback containing fetch
  return out
}

function extractHooks(c) {
  const out = new Set()
  const re = /\b(use[A-Z][a-zA-Z]*)\s*[(<]/g
  let m
  while ((m = re.exec(c)) !== null) out.add(m[1])
  return [...out]
}

function extractUseStates(c) {
  const out = []
  const re = /const\s*\[\s*(\w+)\s*,\s*set\w+\s*\]\s*=\s*useState\s*(?:<([^>]+)>)?\s*\(\s*([^)]*)\)/g
  let m
  while ((m = re.exec(c)) !== null) {
    out.push({ name: m[1], type: m[2] || 'inferred', initial: (m[3] || '').slice(0, 60) })
  }
  return out
}

function extractUseQueries(c) {
  const out = []
  const re = /useQuery\s*(?:<[^>]+>)?\s*\(\s*\{[\s\S]{0,400}?queryKey\s*:\s*(\[[^\]]+\])/g
  let m
  while ((m = re.exec(c)) !== null) {
    out.push({ key: m[1].slice(0, 120) })
  }
  return out
}

function extractUseMutations(c) {
  return (c.match(/useMutation\s*[(<]/g) || []).length
}

function extractUIElements(c) {
  // JSX section detection (must be a .tsx/.jsx file with JSX)
  return {
    tables: (c.match(/<table\b/g) || []).length,
    forms: (c.match(/<form\b/g) || []).length,
    modals: (c.match(/<(Modal|Dialog|Sheet|Drawer)\b/g) || []).length,
    cards: (c.match(/<Card\b/g) || []).length,
    tabs: (c.match(/<Tabs\b|<TabsList\b/g) || []).length,
    buttons: (c.match(/<Button\b/g) || []).length,
    inputs: (c.match(/<Input\b|<TextField\b|<input\b/g) || []).length,
    selects: (c.match(/<Select\b|<select\b/g) || []).length,
    headings: [...new Set([...c.matchAll(/<h[1-3][^>]*>\s*([^<{]+?)\s*</g)].map(m => m[1].trim()).filter(s => s.length < 80 && s.length > 2))].slice(0, 10),
  }
}

function extractHandlers(c) {
  // onClick={handleX} or onClick={() => doSomething()}
  const out = new Set()
  const re1 = /on(?:Click|Submit|Change|Select|Open|Close|Toggle|Save|Delete)\s*=\s*\{(\w+)\}/g
  let m
  while ((m = re1.exec(c)) !== null) out.add(m[1])
  // router.push targets
  const reRouter = /router\.(?:push|replace|back|forward)\s*\(\s*[`'"]?([^`'")]+)[`'"]?/g
  while ((m = reRouter.exec(c)) !== null) out.add(`router.push(${m[1].slice(0, 80)})`)
  return [...out].slice(0, 15)
}

function detectMockSignals(c) {
  return {
    setTimeoutMock: /await\s+new\s+Promise\s*\(\s*\(?resolve\)?\s*=>\s*setTimeout\s*\(\s*resolve/.test(c),
    hardcodedArray: /\[\s*\{[^}]{10,}\}\s*,\s*\{[^}]{10,}\}\s*,\s*\{[^}]{10,}/.test(c),
    todos: [...c.matchAll(/(?:\/\/|\/\*)\s*(?:TODO|FIXME|HACK)\b[^\n*]{0,160}/g)].map(m => m[0].trim().slice(0, 180)).slice(0, 5),
    consoleLogs: (c.match(/\bconsole\.log\s*\(/g) || []).length,
    alerts: (c.match(/\balert\s*\(/g) || []).length,
    mockVars: [...new Set([...c.matchAll(/\b(?:const|let|var)\s+(mock[A-Z]\w*|fake[A-Z]\w*|dummy[A-Z]\w*)/g)].map(m => m[1]))],
  }
}

function inferType(f) {
  if (f.includes('/middleware') || f.endsWith('middleware.ts')) return 'Middleware'
  if (f.includes('/contexts/') || f.includes('/context/')) return 'Context'
  if (f.includes('/stores/') || f.includes('/store/')) return 'Store'
  if (f.includes('/providers/')) return 'Provider'
  if (f.includes('/api/')) return 'API'
  if (f.includes('/hooks/')) return 'Hook'
  if (f.includes('/services/')) return 'Service'
  if (f.includes('/components/')) return 'Component'
  if (f.endsWith('/page.tsx') || f.endsWith('/page.ts')) return 'Page'
  if (f.endsWith('/layout.tsx')) return 'Layout'
  if (f.endsWith('/route.ts')) return 'Route'
  return 'Util'
}

function leadingComment(c) {
  const m = c.match(/^(?:\/\*\*?([\s\S]*?)\*\/|\/\/\s*(.+))/m)
  if (!m) return ''
  const t = (m[1] || m[2] || '').replace(/\n\s*\*\s?/g, ' ').replace(/\s+/g, ' ').trim()
  return t.length > 10 ? t.slice(0, 500) : ''
}

function inferStatus(mock, content, type) {
  if (mock.setTimeoutMock || mock.hardcodedArray || mock.mockVars.length > 0) return 'MOCK'
  if (mock.alerts > 0 && type !== 'Util') return 'PARTIAL'
  if (mock.todos.length > 0) return 'PARTIAL'
  if (content.trim().length < 80) return 'SKELETON'
  return 'COMPLETE'
}

const sep = '━'.repeat(64)

let buf = ''
if (HEADING) buf += `\n## ${HEADING}\n\n`

let count = 0
for (const f of files) {
  const c = safeRead(f)
  if (!c) continue
  const lines = c.split('\n').length
  const type = inferType(f)
  const exports = extractExports(c)
  const interfaces = extractInterfaces(c)
  const types = extractTypes(c)
  const imports = extractInternalImports(c)
  const apiCalls = extractApiCalls(c)
  const hooks = extractHooks(c)
  const useStates = extractUseStates(c)
  const useQueries = extractUseQueries(c)
  const useMutationsCount = extractUseMutations(c)
  const ui = extractUIElements(c)
  const handlers = extractHandlers(c)
  const mock = detectMockSignals(c)
  const purpose = leadingComment(c) || `${type} module: ${basename(f, f.endsWith('.tsx') ? '.tsx' : '.ts')}`
  const status = inferStatus(mock, c, type)

  buf += sep + '\n'
  buf += `FILE: ${f}\nMFE: ${MFE}\nTYPE: ${type}\nLINES: ${lines}\n`
  buf += sep + '\n\n'

  buf += `PURPOSE:\n${purpose}\n\n`

  if (exports.length) {
    buf += `EXPORTS:\n`
    for (const e of exports) buf += `- ${e}\n`
    buf += '\n'
  }

  if (interfaces.length || types.length) {
    buf += `PROPS / TYPES:\n`
    for (const iface of interfaces) {
      buf += `interface ${iface.name} {\n`
      for (const fld of iface.fields) buf += `  ${fld}\n`
      buf += `}\n`
    }
    for (const t of types) buf += `type ${t.name} = ${t.def.trim()}\n`
    buf += '\n'
  }

  // STATE section
  if (useStates.length || useQueries.length || useMutationsCount > 0 || hooks.length) {
    buf += `STATE:\n`
    for (const s of useStates) {
      buf += `- useState ${s.name}: ${s.type} = ${s.initial}\n`
    }
    for (const q of useQueries) {
      buf += `- useQuery queryKey: ${q.key}\n`
    }
    if (useMutationsCount > 0) buf += `- useMutation calls: ${useMutationsCount}\n`
    const reactHooks = hooks.filter(h => /^(useState|useEffect|useMemo|useCallback|useRef|useReducer|useContext|useId|useDeferredValue|useTransition|useLayoutEffect)$/.test(h))
    const customHooks = hooks.filter(h => !reactHooks.includes(h) && h !== 'useQuery' && h !== 'useMutation' && h !== 'useQueryClient')
    if (reactHooks.length) buf += `- React hooks: ${[...new Set(reactHooks)].join(', ')}\n`
    if (customHooks.length) buf += `- Custom hooks called: ${[...new Set(customHooks)].slice(0, 12).join(', ')}\n`
    buf += '\n'
  }

  if (apiCalls.length) {
    buf += `API CALLS:\n`
    for (const a of apiCalls) {
      buf += `┌─ METHOD: ${a.method}\n│  ENDPOINT: ${a.endpoint}\n└─ STATUS: REAL\n`
    }
    buf += '\n'
  }

  // UI sections (only if any JSX detected)
  const hasUI = ui.tables + ui.forms + ui.modals + ui.cards + ui.tabs + ui.buttons + ui.inputs > 0 || ui.headings.length > 0
  if (hasUI) {
    buf += `UI SECTIONS:\n`
    if (ui.headings.length) buf += `▸ Section headings: ${ui.headings.join(' | ')}\n`
    if (ui.tables) buf += `▸ Tables: ${ui.tables}\n`
    if (ui.forms) buf += `▸ Forms: ${ui.forms}\n`
    if (ui.modals) buf += `▸ Modals/Dialogs: ${ui.modals}\n`
    if (ui.tabs) buf += `▸ Tabs: ${ui.tabs}\n`
    if (ui.cards) buf += `▸ Cards: ${ui.cards}\n`
    if (ui.buttons) buf += `▸ Buttons: ${ui.buttons}\n`
    if (ui.inputs) buf += `▸ Inputs: ${ui.inputs}\n`
    if (ui.selects) buf += `▸ Selects: ${ui.selects}\n`
    buf += '\n'
  }

  if (handlers.length) {
    buf += `USER INTERACTIONS:\n`
    for (const h of handlers) buf += `- ${h}\n`
    buf += '\n'
  }

  if (imports.length) {
    buf += `INTERNAL IMPORTS:\n`
    for (const i of imports.slice(0, 25)) buf += `- ${i}\n`
    if (imports.length > 25) buf += `  ...(+${imports.length - 25} more)\n`
    buf += '\n'
  }

  buf += `FEATURE STATUS:\n`
  if (mock.todos.length) {
    buf += `□ TODO/FIXME quotes:\n`
    for (const t of mock.todos) buf += `   "${t}"\n`
  }
  if (mock.setTimeoutMock) buf += `□ Fake API delay via setTimeout present\n`
  if (mock.hardcodedArray) buf += `□ Hardcoded array (likely mock data)\n`
  if (mock.mockVars.length) buf += `□ Mock vars: ${mock.mockVars.join(', ')}\n`
  if (mock.consoleLogs > 0) buf += `□ console.log: ${mock.consoleLogs} calls\n`
  if (mock.alerts > 0) buf += `□ alert(): ${mock.alerts} calls\n`
  if (mock.todos.length === 0 && !mock.setTimeoutMock && !mock.hardcodedArray && mock.mockVars.length === 0 && mock.consoleLogs === 0 && mock.alerts === 0) {
    buf += `□ Clean: no mock signals detected\n`
  }
  buf += `→ STATUS: ${status}\n\n`

  count++
}

appendFileSync(OUT, buf)
console.log(`Wrote ${count} entries to ${OUT}`)
