#!/usr/bin/env node
/**
 * Regenerates machine-backed manifests under docs/generated/:
 * - SOURCE_FILE_MANIFEST.txt
 * - MANIFEST_all_next_api_routes.txt
 * - MANIFEST_packages_<pkg>.txt (ts/tsx per workspace package)
 * - MANIFEST_<slug>_pages.txt / MANIFEST_<slug>_api_relative_paths.txt per app package
 * - CODE_MANIFEST_DASHBOARD.json (counts for CI / drift detection via git diff)
 *
 * Usage: node tools/generate-code-manifests.mjs
 * From repo root: `pnpm run docs:manifests` (manifests only) or `pnpm run docs:generated` (with Part 06b / 07b).
 *
 * CI: `pnpm run docs:generated:check` (regenerates then `git diff --exit-code docs/generated`).
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT = path.join(ROOT, 'docs', 'generated')

const SKIP_DIR_NAMES = new Set([
  'node_modules',
  '.git',
  '.next',
  'dist',
  '.turbo',
  'coverage',
])

const SOURCE_EXTENSIONS = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.jsx',
  '.mjs',
  '.cjs',
  '.json',
  '.css',
  '.yml',
  '.yaml',
])

/** @type {{ dir: string, pagesApiSlug: string, packagesSlug: string }[]} */
const APP_PACKAGES = [
  { dir: 'shell', pagesApiSlug: 'shell', packagesSlug: 'shell' },
  { dir: 'hrms-mfe', pagesApiSlug: 'hrms', packagesSlug: 'hrms_mfe' },
  { dir: 'financial-mfe', pagesApiSlug: 'financial_mfe', packagesSlug: 'financial_mfe' },
  { dir: 'inventory-mfe', pagesApiSlug: 'inventory_mfe', packagesSlug: 'inventory_mfe' },
  { dir: 'sales-mfe', pagesApiSlug: 'sales_mfe', packagesSlug: 'sales_mfe' },
  { dir: 'crm-mfe', pagesApiSlug: 'crm_mfe', packagesSlug: 'crm_mfe' },
  { dir: 'admin-mfe', pagesApiSlug: 'admin_mfe', packagesSlug: 'admin_mfe' },
]

/**
 * @param {string} dir
 * @param {(full: string, relFromRoot: string) => void} onFile - rel uses / from ROOT
 */
function walkFilesFromRoot(dir, onFile) {
  let entries
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true })
  } catch {
    return
  }
  for (const e of entries) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (SKIP_DIR_NAMES.has(e.name)) continue
      walkFilesFromRoot(full, onFile)
    } else if (e.isFile()) {
      const relFromRoot = path.relative(ROOT, full).split(path.sep).join('/')
      onFile(full, relFromRoot)
    }
  }
}

/**
 * @param {string} rootDir - `onFile` receives paths relative to this directory (always use package root here).
 * @param {string} dir
 * @param {(full: string, relFromRootDir: string) => void} onFile
 */
function walkFilesFromDir(rootDir, dir, onFile) {
  let entries
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true })
  } catch {
    return
  }
  for (const e of entries) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (SKIP_DIR_NAMES.has(e.name)) continue
      walkFilesFromDir(rootDir, full, onFile)
    } else if (e.isFile()) {
      const relFromRootDir = path.relative(rootDir, full).split(path.sep).join('/')
      onFile(full, relFromRootDir)
    }
  }
}

function ensureDir(d) {
  fs.mkdirSync(d, { recursive: true })
}

function writeSortedLines(filePath, lines) {
  const unique = [...new Set(lines)].sort((a, b) => a.localeCompare(b))
  fs.writeFileSync(filePath, unique.join('\n') + (unique.length ? '\n' : ''), 'utf8')
  return unique.length
}

/** @param {string} pkgRel path relative to package root */
function isNextAppPage(pkgRel) {
  return pkgRel.endsWith('/page.tsx') && (pkgRel.startsWith('app/') || pkgRel.startsWith('src/app/'))
}

/** @param {string} pkgRel path relative to package root */
function apiTailFromPkgRel(pkgRel) {
  if (!pkgRel.endsWith('/route.ts')) return null
  if (pkgRel.startsWith('src/app/api/')) return pkgRel.slice('src/app/api/'.length)
  if (pkgRel.startsWith('app/api/')) return pkgRel.slice('app/api/'.length)
  return null
}

function main() {
  ensureDir(OUT)

  /** @type {string[]} */
  const sourceLines = []
  walkFilesFromRoot(ROOT, (_full, rel) => {
    const ext = path.extname(rel).toLowerCase()
    if (!SOURCE_EXTENSIONS.has(ext)) return
    if (rel.startsWith('docs/generated/')) return
    sourceLines.push(rel)
  })
  const nSource = writeSortedLines(path.join(OUT, 'SOURCE_FILE_MANIFEST.txt'), sourceLines)

  /** @type {string[]} */
  const apiRoutesAll = []
  walkFilesFromRoot(path.join(ROOT, 'packages'), (_full, rel) => {
    if (!rel.endsWith('/route.ts')) return
    if (!rel.includes('/app/api/') && !rel.includes('/src/app/api/')) return
    apiRoutesAll.push(rel)
  })
  const nApiTotal = writeSortedLines(path.join(OUT, 'MANIFEST_all_next_api_routes.txt'), apiRoutesAll)

  /** @type {Record<string, { tsTsx: number; pages: number; apiRoutes: number }>} */
  const dashboardPackages = {}

  for (const { dir: pkg, pagesApiSlug, packagesSlug } of APP_PACKAGES) {
    const pkgRoot = path.join(ROOT, 'packages', pkg)
    if (!fs.existsSync(pkgRoot)) continue

    /** @type {string[]} */
    const tsLines = []
    walkFilesFromDir(pkgRoot, pkgRoot, (_full, rel) => {
      const ext = path.extname(rel).toLowerCase()
      if (ext !== '.ts' && ext !== '.tsx') return
      tsLines.push(`packages/${pkg}/${rel}`)
    })
    const nTs = writeSortedLines(path.join(OUT, `MANIFEST_packages_${packagesSlug}.txt`), tsLines)

    /** @type {string[]} */
    const pageLines = []
    walkFilesFromDir(pkgRoot, pkgRoot, (_full, rel) => {
      if (!isNextAppPage(rel)) return
      pageLines.push(rel)
    })
    const nPages = writeSortedLines(path.join(OUT, `MANIFEST_${pagesApiSlug}_pages.txt`), pageLines)

    /** @type {string[]} */
    const apiRel = []
    walkFilesFromDir(pkgRoot, pkgRoot, (_full, rel) => {
      const tail = apiTailFromPkgRel(rel)
      if (tail == null) return
      apiRel.push(tail)
    })
    const nPkgApi = writeSortedLines(path.join(OUT, `MANIFEST_${pagesApiSlug}_api_relative_paths.txt`), apiRel)

    dashboardPackages[pkg] = { tsTsx: nTs, pages: nPages, apiRoutes: nPkgApi }
  }

  const sharedRoot = path.join(ROOT, 'packages', 'shared')
  if (fs.existsSync(sharedRoot)) {
    const tsLines = []
    walkFilesFromDir(sharedRoot, sharedRoot, (_full, rel) => {
      const ext = path.extname(rel).toLowerCase()
      if (ext !== '.ts' && ext !== '.tsx') return
      tsLines.push(`packages/shared/${rel}`)
    })
    const nShared = writeSortedLines(path.join(OUT, 'MANIFEST_packages_shared.txt'), tsLines)
    dashboardPackages.shared = { tsTsx: nShared, pages: 0, apiRoutes: 0 }
  }

  const dashboard = {
    generatedAt: new Date().toISOString(),
    repoRoot: ROOT,
    outputDir: OUT,
    counts: {
      sourceFileManifestLines: nSource,
      nextApiRouteHandlers: nApiTotal,
    },
    packages: dashboardPackages,
  }

  fs.writeFileSync(path.join(OUT, 'CODE_MANIFEST_DASHBOARD.json'), JSON.stringify(dashboard, null, 2), 'utf8')

  console.log('Wrote manifests to', OUT)
  console.log(JSON.stringify(dashboard.counts, null, 2))
  console.log('Packages:', Object.keys(dashboard.packages).join(', '))
}

main()
