#!/usr/bin/env node
// Etelios frontend audit indexer.
// Walks packages/{shared,shell,*-mfe}, extracts per-file metadata, writes CSV.

import { readdirSync, readFileSync, writeFileSync } from 'fs'
import { join, relative, extname } from 'path'

const ROOT = process.cwd()
const PACKAGE_ORDER = [
  'packages/shared',
  'packages/shell',
  'packages/crm-mfe',
  'packages/sales-mfe',
  'packages/inventory-mfe',
  'packages/hrms-mfe',
  'packages/financial-mfe',
  'packages/admin-mfe',
]

const SKIP_DIRS = new Set([
  'node_modules', '.next', 'dist', 'build', '.turbo', '.cache', 'coverage', '.git',
])
const SOURCE_EXTS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs'])

// ---------------------------------------------------------------------------
// File walking
// ---------------------------------------------------------------------------

function walk(dir, results = []) {
  let entries
  try {
    entries = readdirSync(dir, { withFileTypes: true })
  } catch {
    return results
  }
  for (const entry of entries) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue
      walk(full, results)
    } else if (entry.isFile()) {
      const ext = extname(entry.name)
      if (!SOURCE_EXTS.has(ext)) continue
      if (entry.name.endsWith('.d.ts')) continue
      results.push(full)
    }
  }
  return results
}

// ---------------------------------------------------------------------------
// Extractors
// ---------------------------------------------------------------------------

function extractExports(content) {
  const out = new Set()
  let m

  // export default function/class Name(...) {}
  const reDefault = /export\s+default\s+(?:async\s+)?(?:function\*?|class)\s+(\w+)/g
  while ((m = reDefault.exec(content)) !== null) out.add(`default:${m[1]}`)

  // export default <Identifier>;
  const reDefaultId = /export\s+default\s+([A-Za-z_]\w*)\s*(?:;|$)/gm
  while ((m = reDefaultId.exec(content)) !== null) out.add(`default:${m[1]}`)

  // export const|let|var|function|class|interface|type|enum Name
  const reNamed =
    /export\s+(?:async\s+)?(?:function\*?|const|let|var|class|interface|type|enum)\s+(\w+)/g
  while ((m = reNamed.exec(content)) !== null) out.add(m[1])

  // export { a, b as c }  and  export type { ... }
  const reList = /export\s+(?:type\s+)?\{([^}]+)\}/g
  while ((m = reList.exec(content)) !== null) {
    for (const part of m[1].split(',')) {
      const name = part.trim().split(/\s+as\s+/).pop().trim()
      if (name) out.add(name)
    }
  }

  return [...out]
}

function extractInternalImports(content) {
  const out = new Set()
  const re = /import\s+(?:[^'"]+\s+from\s+)?['"]([^'"]+)['"]/g
  let m
  while ((m = re.exec(content)) !== null) {
    const src = m[1]
    if (src.startsWith('.') || src.startsWith('@etelios/') || src.startsWith('@/')) {
      out.add(src)
    }
  }
  return [...out]
}

function extractApiEndpoints(content) {
  const out = new Set()
  const re = /['"`](\/api\/[^'"`\s]*)['"`]/g
  let m
  while ((m = re.exec(content)) !== null) out.add(m[1])
  return [...out]
}

function extractInterfacesAndTypes(content) {
  const interfaces = []
  const types = []
  let m
  const reI = /\binterface\s+(\w+)/g
  while ((m = reI.exec(content)) !== null) interfaces.push(m[1])
  const reT = /\btype\s+(\w+)\s*=/g
  while ((m = reT.exec(content)) !== null) types.push(m[1])
  return { interfaces, types }
}

function extractMockVars(content) {
  const out = new Set()
  const re = /\b(?:const|let|var)\s+(mock[A-Z]\w*|fake[A-Z]\w*|dummy[A-Z]\w*)/g
  let m
  while ((m = re.exec(content)) !== null) out.add(m[1])
  return [...out]
}

function deriveRoutePath(filePath) {
  // packages/<mfe>/(src/)?app/<segments>/page.(tsx|ts|jsx|js)
  const m = filePath.match(
    /packages\/([^/]+)\/(?:src\/)?app(\/.*?)\/page\.(tsx?|jsx?)$/,
  )
  if (!m) return ''
  let path = m[2]
  path = path.replace(/\/\([^)]+\)/g, '') // drop (group) segments
  return path || '/'
}

function detectSetTimeoutMock(content) {
  return /await\s+new\s+Promise\s*\(\s*\(?resolve\)?\s*=>\s*setTimeout\s*\(\s*resolve/.test(content)
}

function detectHardcodedArray(content) {
  // Heuristic: array with 3+ non-trivial object entries.
  return /\[\s*\{[^}]{10,}\}\s*,\s*\{[^}]{10,}\}\s*,\s*\{[^}]{10,}/.test(content)
}

function detectAuthGuard(content) {
  return /ProtectedRoute\b|withAuth\b|requireAuth\b|useAuth\s*\(|PermissionWrapper\b|redirectToShellLogin\b|getAccessToken\b/.test(content)
}

function countMatches(content, pattern) {
  return (content.match(pattern) || []).length
}

// ---------------------------------------------------------------------------
// Priority logic
// ---------------------------------------------------------------------------

function isPriorityFile(file, m) {
  if (/\/(?:src\/)?(?:app|pages)\/.*\/page\.(tsx?|jsx?)$/.test(file)) return true
  if (/\/(?:src\/)?(?:app|pages)\/.*\/route\.ts$/.test(file)) return true
  if (/\/core\/api\/.*\.ts$/.test(file)) return true
  if (/packages\/shared\/src\/api\//.test(file)) return true
  if (/packages\/shared\/src\/services\//.test(file)) return true
  if (/packages\/shared\/src\/components\//.test(file)) return true
  if (/packages\/shared\/src\/hooks\//.test(file)) return true
  if (/\/(?:stores|store)\/[^/]+\.tsx?$/.test(file)) return true
  if (/\/contexts?\//.test(file)) return true
  if (/middleware\.ts$/.test(file)) return true
  if (m.apiCallCount >= 5) return true
  if (m.mockIndicatorCount >= 3) return true
  return false
}

// ---------------------------------------------------------------------------
// CSV emission
// ---------------------------------------------------------------------------

function esc(value) {
  if (value === undefined || value === null) return ''
  const s = String(value)
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`
  }
  return s
}

const HEADERS = [
  'path', 'lines', 'exports', 'internal_imports', 'api_endpoints',
  'has_fetch', 'has_axios', 'has_useQuery', 'has_useMutation', 'has_fetchWithBrowserAuth',
  'api_call_count', 'interfaces', 'types',
  'has_setTimeout_mock', 'has_hardcoded_array',
  'has_TODO', 'has_FIXME', 'has_HACK', 'console_log_count', 'alert_count',
  'mock_vars', 'route_path', 'has_auth_guard', 'mock_indicator_count', 'is_priority',
]

const rows = [HEADERS.join(',')]
const stats = {}
const priorityList = []

for (const pkgPath of PACKAGE_ORDER) {
  const pkgFull = join(ROOT, pkgPath)
  const files = walk(pkgFull)
  stats[pkgPath] = files.length

  for (const file of files) {
    let content
    try {
      content = readFileSync(file, 'utf8')
    } catch {
      continue
    }
    const lines = content.split('\n').length

    const exportsList = extractExports(content)
    const internalImports = extractInternalImports(content)
    const apiEndpoints = extractApiEndpoints(content)

    const hasFetch = /\bfetch\s*\(/.test(content)
    const hasAxios = /\baxios\b/.test(content)
    const hasUseQuery = /\buseQuery\s*[(<]/.test(content)
    const hasUseMutation = /\buseMutation\s*[(<]/.test(content)
    const hasFetchWithBrowserAuth = /\bfetchWithBrowserAuth\b/.test(content)

    const apiCallCount =
      countMatches(content, /\bfetch\s*\(/g) +
      countMatches(content, /\baxios\.\w+\s*\(/g) +
      countMatches(content, /\buseQuery\s*[(<]/g) +
      countMatches(content, /\buseMutation\s*[(<]/g)

    const { interfaces, types } = extractInterfacesAndTypes(content)

    const hasSetTimeoutMock = detectSetTimeoutMock(content)
    const hasHardcodedArray = detectHardcodedArray(content)
    const hasTODO = /(?:\/\/|\/\*)\s*TODO\b/.test(content)
    const hasFIXME = /(?:\/\/|\/\*)\s*FIXME\b/.test(content)
    const hasHACK = /(?:\/\/|\/\*)\s*HACK\b/.test(content)
    const consoleLogCount = countMatches(content, /\bconsole\.log\s*\(/g)
    const alertCount = countMatches(content, /\balert\s*\(/g)
    const mockVars = extractMockVars(content)
    const routePath = deriveRoutePath(file)
    const hasAuthGuard = detectAuthGuard(content)

    let mockIndicatorCount = 0
    if (hasSetTimeoutMock) mockIndicatorCount++
    if (hasHardcodedArray) mockIndicatorCount++
    if (hasTODO) mockIndicatorCount++
    if (hasFIXME) mockIndicatorCount++
    if (hasHACK) mockIndicatorCount++
    if (consoleLogCount > 0) mockIndicatorCount++
    if (alertCount > 0) mockIndicatorCount++
    if (mockVars.length > 0) mockIndicatorCount++

    const metrics = { apiCallCount, mockIndicatorCount }
    const priority = isPriorityFile(file, metrics)
    if (priority) priorityList.push(relative(ROOT, file))

    const row = [
      relative(ROOT, file),
      lines,
      exportsList.join(';'),
      internalImports.join(';'),
      apiEndpoints.join(';'),
      hasFetch ? 'yes' : 'no',
      hasAxios ? 'yes' : 'no',
      hasUseQuery ? 'yes' : 'no',
      hasUseMutation ? 'yes' : 'no',
      hasFetchWithBrowserAuth ? 'yes' : 'no',
      apiCallCount,
      interfaces.join(';'),
      types.join(';'),
      hasSetTimeoutMock ? 'yes' : 'no',
      hasHardcodedArray ? 'yes' : 'no',
      hasTODO ? 'yes' : 'no',
      hasFIXME ? 'yes' : 'no',
      hasHACK ? 'yes' : 'no',
      consoleLogCount,
      alertCount,
      mockVars.join(';'),
      routePath,
      hasAuthGuard ? 'yes' : 'no',
      mockIndicatorCount,
      priority ? 'yes' : 'no',
    ].map(esc).join(',')

    rows.push(row)
  }
}

const csvPath = join(ROOT, 'etelios_frontend_index.csv')
writeFileSync(csvPath, rows.join('\n') + '\n')

const priorityPath = join(ROOT, 'etelios_frontend_priority.txt')
writeFileSync(priorityPath, priorityList.join('\n') + '\n')

// Console summary
console.log('=== INDEX STATS ===')
let total = 0
for (const [pkg, count] of Object.entries(stats)) {
  console.log(`${pkg.padEnd(28)} ${count} files`)
  total += count
}
console.log(`${'TOTAL'.padEnd(28)} ${total} files indexed`)
console.log(`${'PRIORITY'.padEnd(28)} ${priorityList.length} files flagged`)
console.log('')
console.log(`Output: ${csvPath}`)
console.log(`Priority list: ${priorityPath}`)
