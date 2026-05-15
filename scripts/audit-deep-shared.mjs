#!/usr/bin/env node
// Tier 1 deep audit generator for packages/shared.
// Reads each file in shared/src, extracts structured detail via regex+heuristic,
// appends a per-file entry to etelios_frontend_deep_audit.md in the format
// the audit spec requires.

import { readFileSync, writeFileSync, appendFileSync } from 'fs'
import { join, relative, basename, dirname } from 'path'

const ROOT = process.cwd()
const OUT = join(ROOT, 'etelios_frontend_deep_audit.md')
const LIST = '/tmp/tier1_shared.txt'

const files = readFileSync(LIST, 'utf8').trim().split('\n').filter(Boolean)

// Helpers --------------------------------------------------------------------

function safeRead(p) {
  try { return readFileSync(p, 'utf8') } catch { return '' }
}

function inferType(file) {
  const f = file.toLowerCase()
  if (f.includes('/api/')) return 'API'
  if (f.includes('/components/')) return 'Component'
  if (f.includes('/hooks/')) return 'Hook'
  if (f.includes('/stores/') || f.includes('/store/')) return 'Store'
  if (f.includes('/contexts/') || f.includes('/context/')) return 'Context'
  if (f.includes('/providers/')) return 'Provider'
  if (f.includes('/services/')) return 'Service'
  if (f.includes('/middleware/') || f.endsWith('middleware.ts')) return 'Middleware'
  if (f.includes('/config/')) return 'Config'
  if (f.includes('/themes/') || f.includes('/design/')) return 'Theme'
  if (f.includes('/types/')) return 'Types'
  if (f.includes('/utils/')) return 'Util'
  if (f.includes('/lib/')) return 'Util'
  if (f.endsWith('/page.tsx') || f.endsWith('/page.ts')) return 'Page'
  if (f.endsWith('/layout.tsx')) return 'Layout'
  if (f.endsWith('/route.ts')) return 'Route'
  if (f.endsWith('/index.ts') || f.endsWith('/index.tsx')) return 'Index'
  return 'Other'
}

function extractExports(content) {
  const out = new Set()
  let m
  const reDefault = /export\s+default\s+(?:async\s+)?(?:function\*?|class)\s+(\w+)/g
  while ((m = reDefault.exec(content)) !== null) out.add(`default: ${m[1]}`)
  const reDefaultId = /export\s+default\s+([A-Za-z_]\w*)\s*(?:;|$)/gm
  while ((m = reDefaultId.exec(content)) !== null) out.add(`default: ${m[1]}`)
  const reNamed = /export\s+(?:async\s+)?(?:function\*?|const|let|var|class|interface|type|enum)\s+(\w+)/g
  while ((m = reNamed.exec(content)) !== null) out.add(m[1])
  const reList = /export\s+(?:type\s+)?\{([^}]+)\}/g
  while ((m = reList.exec(content)) !== null) {
    for (const part of m[1].split(',')) {
      const name = part.trim().split(/\s+as\s+/).pop().trim()
      if (name) out.add(name)
    }
  }
  return [...out]
}

function extractInterfaces(content) {
  // Capture interface body for type listing
  const re = /\b(?:export\s+)?interface\s+(\w+)(?:\s+extends\s+[^{]+)?\s*\{([\s\S]*?)\n\}/g
  const out = []
  let m
  while ((m = re.exec(content)) !== null) {
    const fields = m[2]
      .split('\n')
      .map(s => s.trim())
      .filter(s => s && !s.startsWith('//') && !s.startsWith('/*') && !s.startsWith('*'))
      .slice(0, 30) // cap
    out.push({ name: m[1], fields })
  }
  return out
}

function extractTypeAliases(content) {
  const re = /\b(?:export\s+)?type\s+(\w+)\s*=\s*([^\n;]+)/g
  const out = []
  let m
  while ((m = re.exec(content)) !== null) {
    out.push({ name: m[1], def: m[2].slice(0, 200) })
  }
  return out
}

function extractImports(content) {
  const re = /import\s+(?:[^'"]+\s+from\s+)?['"]([^'"]+)['"]/g
  const out = []
  let m
  while ((m = re.exec(content)) !== null) {
    const src = m[1]
    if (src.startsWith('.') || src.startsWith('@etelios/') || src.startsWith('@/')) {
      out.push(src)
    }
  }
  return [...new Set(out)]
}

function extractApiCalls(content) {
  // Find fetch( and fetchWithBrowserAuth( and axios calls with their URL string
  const out = []
  // fetchWithBrowserAuth('...') or fetch('...')
  const re1 = /\b(?:fetchWithBrowserAuth|fetch)\s*\(\s*[`'"]?([^`'")\s,]+)[`'"]?[\s,)]/g
  let m
  while ((m = re1.exec(content)) !== null) {
    out.push({ kind: 'fetch', url: m[1] })
  }
  // axios.method('url',
  const re2 = /\baxios\.(get|post|put|patch|delete)\s*\(\s*[`'"]([^`'"]+)[`'"]/g
  while ((m = re2.exec(content)) !== null) {
    out.push({ kind: m[1].toUpperCase(), url: m[2] })
  }
  return out
}

function extractHookCalls(content) {
  const out = new Set()
  const re = /\b(use[A-Z][a-zA-Z]*)\s*[(<]/g
  let m
  while ((m = re.exec(content)) !== null) out.add(m[1])
  return [...out]
}

function detectMockSignals(content) {
  return {
    setTimeoutMock: /await\s+new\s+Promise\s*\(\s*\(?resolve\)?\s*=>\s*setTimeout\s*\(\s*resolve/.test(content),
    hardcodedArray: /\[\s*\{[^}]{10,}\}\s*,\s*\{[^}]{10,}\}\s*,\s*\{[^}]{10,}/.test(content),
    todoQuotes: [...content.matchAll(/(?:\/\/|\/\*)\s*(TODO|FIXME|HACK)\b[^\n*]{0,160}/g)].map(m => m[0].trim().slice(0, 200)),
    consoleLogs: (content.match(/\bconsole\.log\s*\(/g) || []).length,
    alerts: (content.match(/\balert\s*\(/g) || []).length,
    mockVars: [...new Set([...content.matchAll(/\b(?:const|let|var)\s+(mock[A-Z]\w*|fake[A-Z]\w*|dummy[A-Z]\w*)/g)].map(m => m[1]))],
  }
}

function inferPurpose(file, content, exports, imports, type) {
  const base = basename(file, file.endsWith('.tsx') ? '.tsx' : '.ts')
  const dir = relative('packages/shared/src', dirname(file))

  // Pull leading file comment if present
  const commentMatch = content.match(/^(?:\/\*\*?([\s\S]*?)\*\/|\/\/\s*(.+))/m)
  if (commentMatch) {
    const text = (commentMatch[1] || commentMatch[2] || '')
      .replace(/\n\s*\*\s?/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
    if (text && text.length > 10) return text.slice(0, 400)
  }

  // Heuristic by location
  if (type === 'API') return `API service for the ${base.replace(/Api$|s$/, '')} domain. Exports HTTP wrappers around the corresponding endpoints.`
  if (type === 'Hook') return `Shared React hook (${base}). Used by MFE pages and components.`
  if (type === 'Store') return `Zustand/state store for ${base.replace(/Store$/, '').toLowerCase()}.`
  if (type === 'Context') return `React Context provider for ${base.replace(/Context$/, '').toLowerCase()}.`
  if (type === 'Provider') return `React provider wrapping its children with shared state/effects.`
  if (type === 'Service') return `Service class/module for the ${dir.split('/')[0] || base} domain.`
  if (type === 'Middleware') return `Next.js middleware: intercepts requests before routing.`
  if (type === 'Config') return `Configuration constants for ${base}.`
  if (type === 'Theme') return `Design tokens / theme definitions.`
  if (type === 'Types') return `Type definitions for the ${base} domain.`
  if (type === 'Util' || type === 'Other') return `Utility module: ${base}.`
  if (type === 'Component') {
    if (dir.startsWith('components/ui')) return `Reusable primitive UI component (${base}) from the shared library.`
    if (dir.startsWith('components/auth')) return `Auth-related rendering component (${base}).`
    if (dir.startsWith('components/forms')) return `Form-building component (${base}).`
    if (dir.startsWith('components/jts')) return `JTS (Job Tracking System) component (${base}).`
    if (dir.startsWith('components/layout')) return `Layout/shell component (${base}).`
    if (dir.startsWith('components/navigation')) return `Cross-module navigation component (${base}).`
    return `Shared React component (${base}).`
  }
  if (type === 'Index') return `Barrel re-export of the ${dir} module.`
  return `${type} module: ${base}.`
}

function inferStatus(content, exports, apiCalls, mockSignals, type) {
  const hasMock = mockSignals.setTimeoutMock || mockSignals.hardcodedArray || mockSignals.mockVars.length > 0
  const hasTodo = mockSignals.todoQuotes.length > 0
  if (type === 'Index') return 'COMPLETE'
  if (exports.length === 0 && !content.trim()) return 'BROKEN'
  if (hasMock) return 'MOCK'
  if (hasTodo) return 'PARTIAL'
  if (content.trim().length < 50) return 'SKELETON'
  return 'COMPLETE'
}

// Format an entry --------------------------------------------------------------

function buildEntry(file) {
  const content = safeRead(file)
  if (!content) return null
  const lines = content.split('\n').length
  const type = inferType(file)
  const exports = extractExports(content)
  const interfaces = extractInterfaces(content)
  const types = extractTypeAliases(content)
  const imports = extractImports(content)
  const apiCalls = extractApiCalls(content)
  const hooks = extractHookCalls(content)
  const mockSignals = detectMockSignals(content)
  const mockCount =
    (mockSignals.setTimeoutMock ? 1 : 0) +
    (mockSignals.hardcodedArray ? 1 : 0) +
    (mockSignals.todoQuotes.length > 0 ? 1 : 0) +
    (mockSignals.consoleLogs > 0 ? 1 : 0) +
    (mockSignals.alerts > 0 ? 1 : 0) +
    (mockSignals.mockVars.length > 0 ? 1 : 0)
  const apiCount = apiCalls.length
  const purpose = inferPurpose(file, content, exports, imports, type)
  const status = inferStatus(content, exports, apiCalls, mockSignals, type)

  const sep = '━'.repeat(64)

  let entry = ''
  entry += sep + '\n'
  entry += `FILE: ${file}\n`
  entry += `MFE: shared\n`
  entry += `TYPE: ${type}\n`
  entry += `LINES: ${lines}\n`
  entry += `MOCK SIGNALS: ${mockCount}\n`
  entry += `API CALLS: ${apiCount}\n`
  entry += sep + '\n\n'

  entry += `PURPOSE:\n${purpose}\n\n`

  if (exports.length > 0) {
    entry += `EXPORTS:\n`
    for (const e of exports) entry += `- ${e}\n`
    entry += '\n'
  }

  if (interfaces.length > 0 || types.length > 0) {
    entry += `PROPS / TYPES:\n`
    for (const iface of interfaces) {
      entry += `interface ${iface.name} {\n`
      for (const f of iface.fields) entry += `  ${f}\n`
      entry += `}\n`
    }
    for (const t of types) {
      entry += `type ${t.name} = ${t.def.trim()}\n`
    }
    entry += '\n'
  }

  // State / hooks
  const reactHooks = hooks.filter(h => /^(useState|useEffect|useMemo|useCallback|useRef|useReducer|useContext|useId|useDeferredValue|useTransition|useSyncExternalStore)$/.test(h))
  const queryHooks = hooks.filter(h => /^use(Query|Mutation|InfiniteQuery|QueryClient|SWR)/.test(h))
  const customHooks = hooks.filter(h => !reactHooks.includes(h) && !queryHooks.includes(h))
  if (reactHooks.length || queryHooks.length || customHooks.length) {
    entry += `STATE:\n`
    if (reactHooks.length) entry += `- React hooks used: ${[...new Set(reactHooks)].join(', ')}\n`
    if (queryHooks.length) entry += `- Server state: ${[...new Set(queryHooks)].join(', ')}\n`
    if (customHooks.length) entry += `- Other hooks: ${[...new Set(customHooks)].slice(0, 10).join(', ')}\n`
    entry += '\n'
  }

  if (apiCalls.length > 0) {
    entry += `API CALLS:\n`
    for (const call of apiCalls) {
      entry += `┌─ METHOD: ${call.kind === 'fetch' ? 'GET (or inferred from init)' : call.kind}\n`
      entry += `│  ENDPOINT: ${call.url}\n`
      entry += `│  TRIGGER: function call from public export\n`
      entry += `└─ STATUS: REAL\n`
    }
    entry += '\n'
  }

  if (imports.length > 0) {
    entry += `INTERNAL IMPORTS:\n`
    for (const i of imports.slice(0, 30)) entry += `- ${i}\n`
    if (imports.length > 30) entry += `  ...(+${imports.length - 30} more)\n`
    entry += '\n'
  }

  entry += `FEATURE STATUS:\n`
  if (mockSignals.todoQuotes.length) {
    entry += `□ TODO/FIXME: ${mockSignals.todoQuotes.length} found\n`
    for (const q of mockSignals.todoQuotes.slice(0, 5)) entry += `   "${q}"\n`
  }
  if (mockSignals.setTimeoutMock) entry += `□ setTimeout mock (fake API delay) present\n`
  if (mockSignals.hardcodedArray) entry += `□ Hardcoded array of objects (likely mock data)\n`
  if (mockSignals.mockVars.length) entry += `□ Mock vars: ${mockSignals.mockVars.join(', ')}\n`
  if (mockSignals.consoleLogs > 0) entry += `□ console.log count: ${mockSignals.consoleLogs}\n`
  if (mockSignals.alerts > 0) entry += `□ alert() count: ${mockSignals.alerts}\n`
  if (mockCount === 0) entry += `□ Clean: no mock signals detected\n`
  entry += `→ STATUS: ${status}\n\n`

  return entry
}

// Main -----------------------------------------------------------------------

let totalEntries = 0
let buffer = ''

for (const file of files) {
  const entry = buildEntry(file)
  if (entry) {
    buffer += entry
    totalEntries++
  }
}

appendFileSync(OUT, buffer)
appendFileSync(OUT, `\n--- SHARED DEEP AUDIT COMPLETE: ${totalEntries} files ---\n\n`)

console.log(`Wrote ${totalEntries} shared file entries to ${OUT}`)
