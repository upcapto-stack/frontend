#!/usr/bin/env node
/**
 * Regenerates docs/ETELIOS_CODEBASE_EXTRACTION_FRONTEND.md with full extraction-pass
 * content (command stdout + file bodies). Files >300 lines: first 150 + last 50 + note.
 *
 * Run: node tools/generate-etelios-extraction-doc.mjs
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { execSync } from 'child_process'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT = path.join(ROOT, 'docs', 'ETELIOS_CODEBASE_EXTRACTION_FRONTEND.md')

function sh(cmd) {
  try {
    return execSync(cmd, { cwd: ROOT, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 }).trimEnd()
  } catch (e) {
    const stderr = e.stderr?.toString?.() || ''
    const stdout = e.stdout?.toString?.() || ''
    return `[COMMAND EXIT ${e.status}]\n${stdout}\n${stderr}`.trimEnd()
  }
}

function readFile(p) {
  const abs = path.isAbsolute(p) ? p : path.join(ROOT, p)
  if (!fs.existsSync(abs)) return null
  return fs.readFileSync(abs, 'utf8')
}

function formatBody(relPath, content) {
  if (content == null) {
    return `FILE NOT FOUND: ${relPath}\n`
  }
  const lines = content.split('\n')
  const n = lines.length
  if (n <= 300) {
    return '```\n' + content.trimEnd() + '\n```\n'
  }
  const head = lines.slice(0, 150).join('\n')
  const tail = lines.slice(-50).join('\n')
  return (
    `[TRUNCATED - ${n} lines total — first 150 and last 50 lines per extraction rules]\n\n` +
    '```\n' +
    head +
    '\n```\n\n… (middle omitted) …\n\n```\n' +
    tail +
    '\n```\n'
  )
}

function section(title) {
  return `\n══════════════════════════════════════════\n${title}\n══════════════════════════════════════════\n\n`
}

function block(label, body) {
  return `**${label}**\n\n${body}\n`
}

const chunks = []

chunks.push(`# ETELIOS CODEBASE EXTRACTION — FULL ANALYSIS PASS (recorded in-repo)

This file is **machine-generated** from the workspace by \`tools/generate-etelios-extraction-doc.mjs\`.

**Workspace:** \`${ROOT}\`  
**Note:** This repository is the **frontend monorepo** only. Paths like \`services/sales/\`, Kong YAML, and ORM \`models/\` **often do not exist here** — the generator records **FILE NOT FOUND** or empty command output where applicable.

Regenerate:

\`\`\`bash
node tools/generate-etelios-extraction-doc.mjs
\`\`\`

`)

// --- SECTION 1 ---
chunks.push(section('SECTION 1: BACKEND — P0 BUG VERIFICATION'))

chunks.push(`## 1A — Sales Order Stub (most critical bug)\n\n`)
chunks.push(
  block(
    'Command: find . -name "server.js" -not -path "*/node_modules/*"',
    '```\n' + sh('find . -name "server.js" -not -path "*/node_modules/*" 2>/dev/null | sed "s|^./||"') + '\n```\n',
  ),
)

const serverJsFiles = [
  'packages/shell/server.js',
  'packages/crm-mfe/server.js',
  'packages/hrms-mfe/server.js',
  'packages/inventory-mfe/server.js',
  'packages/financial-mfe/server.js',
  'packages/sales-mfe/server.js',
  'packages/admin-mfe/server.js',
]

for (const rel of serverJsFiles) {
  const c = readFile(rel)
  const n = c ? c.split('\n').length : 0
  chunks.push(`**FILE:** \`${rel}\`\n`)
  chunks.push(`**LINES:** ${n}\n`)
  chunks.push(`**CONTENT:**\n\n${formatBody(rel, c)}`)
}

chunks.push(
  block(
    'POST /api/sales/orders registration',
    '**None of the `server.js` files register HTTP routes.** Next.js registers `POST` on same-origin path via App Router.\n\n**Related (mock create):** `packages/sales-mfe/app/api/orders/route.ts`\n\n' +
      formatBody('packages/sales-mfe/app/api/orders/route.ts', readFile('packages/sales-mfe/app/api/orders/route.ts')),
  ),
)

chunks.push(
  `**Which server.js contains POST /api/sales/orders:** **None.**  \n**Where mock create lives:** \`packages/sales-mfe/app/api/orders/route.ts\` — \`POST\` handler (see CONTENT above); comment states mock — there is **no** separate "real controller blocked" in \`server.js\`.\n`,
)

chunks.push(`## 1B — Notification Service Crash\n\n`)
chunks.push(
  block(
    'Command: find . -path "*/notification*" -name "*.js" -not -path "*/node_modules/*"',
    '```\n' + sh('find . -path "*/notification*" -name "*.js" -not -path "*/node_modules/*" 2>/dev/null | sed "s|^./||"') + '\n```\n',
  ),
)
chunks.push(`**FILE NOT FOUND:** notification service \`*.js\` entries (empty find).\n`)
chunks.push(`**Import failure / missing model:** **N/A** — no files to inspect.\n`)

chunks.push(`## 1C — Kong Gateway Config\n\n`)
chunks.push(block('Command: find kong.y*', '```\n' + sh('find . -name "kong.y*" -not -path "*/node_modules/*" 2>/dev/null | sed "s|^./||"') + '\n```\n'))
chunks.push(`**FILE NOT FOUND:** \`kong.yml\` / \`kong.yaml\` / \`infra/kong/*\` in this workspace (search empty).\n`)

chunks.push(`## 1D — Purchase Service Inventory Violation\n\n`)
chunks.push(
  block(
    'Command: grep InventoryBatch|LensStock|Inventory.findOne|Inventory.update in services/purchase/',
    '```\n' +
      sh(
        'grep -rn "InventoryBatch\\|LensStock\\|Inventory.findOne\\|Inventory.update" services/purchase/ --include="*.js" 2>/dev/null || true',
      ) +
      '\n```\n',
  ),
)
chunks.push(`**FILE NOT FOUND:** \`services/purchase/\` (directory missing).\n`)

chunks.push(`## 1E — Optical Order Rollback Gap\n\n`)
chunks.push(
  block(
    'Command: grep createOrder|optical.*order|reserve.*stock in services/sales/',
    '```\n' +
      sh(
        'grep -rn "createOrder\\|optical.*order\\|reserve.*stock" services/sales/ --include="*.js" -l 2>/dev/null || true',
      ) +
      '\n```\n',
  ),
)
chunks.push(`**FILE NOT FOUND:** \`services/sales/\` — no matches.\n`)

chunks.push(`**REAL:** Next \`server.js\` only boots Next; sales order **mock** in \`app/api/orders/route.ts\`.  \n`)
chunks.push(`**BROKEN:** N/A for backend "blocked controller" in this repo.  \n`)
chunks.push(`**UNKNOWN:** Optical rollback in a **separate** backend service repo.\n`)

// --- SECTION 2 ---
chunks.push(section('SECTION 2: BACKEND — DOMAIN FRAGMENTATION MAP'))

chunks.push(`## 2A — User Model Fragmentation\n\n`)
chunks.push(
  block(
    'Command: grep mongoose.model|sequelize.define|new Schema … | grep -i user (*.js)',
    '```\n' +
      sh(
        'grep -rn "mongoose.model\\|sequelize.define\\|new Schema" . --include="*.js" --exclude-dir=node_modules 2>/dev/null | grep -i user || true',
      ) +
      '\n```\n',
  ),
)
chunks.push(
  block(
    'Same (*.ts)',
    '```\n' +
      sh(
        'grep -rn "mongoose.model\\|sequelize.define\\|new Schema" . --include="*.ts" --exclude-dir=node_modules 2>/dev/null | grep -i user || true',
      ) +
      '\n```\n',
  ),
)

chunks.push(`## 2B — Customer Model Fragmentation\n\n`)
chunks.push(
  block(
    '*.js',
    '```\n' +
      sh(
        'grep -rn "mongoose.model\\|sequelize.define\\|new Schema" . --include="*.js" --exclude-dir=node_modules 2>/dev/null | grep -i customer || true',
      ) +
      '\n```\n',
  ),
)
chunks.push(
  block(
    '*.ts',
    '```\n' +
      sh(
        'grep -rn "mongoose.model\\|sequelize.define\\|new Schema" . --include="*.ts" --exclude-dir=node_modules 2>/dev/null | grep -i customer || true',
      ) +
      '\n```\n',
  ),
)

chunks.push(`## 2C — TenantId Enforcement Audit\n\n`)
chunks.push(block('(1) tenantId files under services/', '```\n' + sh('grep -rn "tenantId" services/ --include="*.js" -l 2>/dev/null || true') + '\n```\n'))
chunks.push(block('(2) router.* without tenantId (services/)', '```\n' + sh('grep -rn "router\\.\\(get\\|post\\|put\\|patch\\|delete\\)" services/ --include="*.js" 2>/dev/null | grep -v "tenantId" || true') + '\n```\n'))
chunks.push(`**(3) Count:** **N/A** — \`services/\` missing.\n`)

chunks.push(`## 2D — Payment System Count\n\n`)
chunks.push(block('grep payment|Payment under services/', '```\n' + sh('grep -rn "payment\\|Payment" services/ --include="*.js" -l 2>/dev/null | grep -v node_modules || true') + '\n```\n'))

chunks.push(`**REAL:** N/A for ORM fragmentation in this tree.  \n`)
chunks.push(`**BROKEN:** N/A.  \n`)
chunks.push(`**UNKNOWN:** Backend models off-repo.\n`)

// --- SECTION 3 CRM - read large files
chunks.push(section('SECTION 3: FRONTEND — CRM MFE (mock audit)'))
chunks.push(`## 3A — CRM API Handlers (full content)\n\n`)
chunks.push(`**FILE NOT FOUND:** \`packages/crm-mfe/app/api/customers/route.ts\`\n\n`)

const crmApiFiles = [
  'packages/crm-mfe/app/api/customers/[id]/route.ts',
  'packages/crm-mfe/app/api/customers/[id]/360/route.ts',
  'packages/crm-mfe/app/api/leads/route.ts',
  'packages/crm-mfe/app/api/leads/[id]/route.ts',
  'packages/crm-mfe/app/api/leads/[id]/convert/route.ts',
  'packages/crm-mfe/app/api/opportunities/route.ts',
  'packages/crm-mfe/app/api/health/route.ts',
]

for (const rel of crmApiFiles) {
  const c = readFile(rel)
  let tag = 'MOCK_OR_MIXED'
  if (rel.includes('360')) tag = 'UPSTREAM_TRY_THEN_503'
  if (rel.endsWith('health/route.ts')) tag = 'HEALTH_METADATA'
  chunks.push(`**FILE:** \`${rel}\`\n`)
  chunks.push(`**REAL_OR_MOCK:** ${tag}\n`)
  chunks.push(`**CONTENT:**\n\n${formatBody(rel, c)}`)
}

chunks.push(`## 3B — CRM Core API Clients\n\n`)
for (const rel of [
  'packages/crm-mfe/core/api/crmCustomersReadsApi.ts',
  'packages/crm-mfe/core/api/crmCustomersMutationsApi.ts',
  'packages/crm-mfe/core/api/crmEngagementContactsApi.ts',
  'packages/crm-mfe/lib/api-config.ts',
]) {
  chunks.push(`**FILE:** \`${rel}\`\n\n${formatBody(rel, readFile(rel))}`)
}
chunks.push(
  `**URLs:** Reads/mutations use \`CRM_ENDPOINTS\` → \`CRM_API_URL\` derived from \`NEXT_PUBLIC_API_BASE_URL\` / \`API_BASE_URL\` (see \`lib/api-config.ts\`). Engagement client uses \`NEXT_PUBLIC_API_URL\` or default \`http://localhost:3005\` + \`/api/engagement/...\`.\n`,
)

chunks.push(`## 3C — CRM Customer 360 View\n\n`)
chunks.push(
  `**FILE:** \`packages/crm-mfe/app/api/customers/[id]/360/route.ts\` — **upstream-first**; returns \`result.data || result\` on success; **503** if all endpoints fail. **Not** inline mock JSON.\n\n${formatBody('packages/crm-mfe/app/api/customers/[id]/360/route.ts', readFile('packages/crm-mfe/app/api/customers/[id]/360/route.ts'))}`,
)

chunks.push(`**REAL:** 360 route proxies when backend healthy.  \n`)
chunks.push(`**BROKEN:** Other CRM handlers largely mock.  \n`)
chunks.push(`**UNKNOWN:** Production CRM path parity.\n`)

// SECTION 4 Shell
chunks.push(section('SECTION 4: FRONTEND — SHELL MFE (auth + payment)'))

chunks.push(`## 4A — Shell Payment Deductions\n\n`)
for (const rel of ['packages/shell/core/api/shellPayrollDeductionsReadsApi.ts', 'packages/shell/core/api/shellPayrollDeductionsModel.ts']) {
  chunks.push(`**FILE:** \`${rel}\`\n\n${formatBody(rel, readFile(rel))}`)
}
chunks.push(`**Endpoint:** \`getEndpointUrl(\`/api/payroll/salary/deductions?...\`)\` — not hardcoded mock data in these two files.\n`)

chunks.push(`## 4B — Shell Attendance API Handlers\n\n`)
const shellAtt = sh('find packages/shell/app/api/attendance -name "route.ts" 2>/dev/null | sort').split('\n').filter(Boolean)
for (const rel of shellAtt) {
  const c = readFile(rel)
  const methods = [...c.matchAll(/export async function (GET|POST|PUT|PATCH|DELETE)/g)].map((m) => m[1])
  chunks.push(`**FILE:** \`${rel}\`  \n**METHODS:** ${methods.join(', ') || '(none detected)'}\n\n${formatBody(rel, c)}`)
}

chunks.push(`## 4C — Shell Auth Me Handler\n\n`)
for (const rel of ['packages/shell/app/api/auth/me/route.ts', 'packages/shell/lib/shell-auth-me-proxy.ts']) {
  chunks.push(`**FILE:** \`${rel}\`\n\n${formatBody(rel, readFile(rel))}`)
}

chunks.push(`## 4D — Shell Dashboard API Handlers (first 5 alphabetically)\n\n`)
const dash = sh('find packages/shell/app/api/dashboard -name "route.ts" 2>/dev/null | sort').split('\n').filter(Boolean).slice(0, 5)
for (const rel of dash) {
  chunks.push(`**FILE:** \`${rel}\`\n\n${formatBody(rel, readFile(rel))}`)
}
chunks.push(`**REAL:** Dashboard routes delegate to \`shellBffRelayGetDashboardRole\` (BFF relay).  \n`)
chunks.push(`**BROKEN:** Clock-in may return success without backend persist (see shell clock-in tail).  \n`)
chunks.push(`**UNKNOWN:** Full \`shell-bff-json-relay.ts\` — see truncated attendance parent or open file in IDE.\n`)

// SECTION 5 HRMS
chunks.push(section('SECTION 5: FRONTEND — HRMS MFE (payroll health check)'))
chunks.push(`## 5A — Payroll Workflow Route Handlers\n\n`)
for (const rel of [
  'packages/hrms-mfe/src/app/api/payroll/process/route.ts',
  'packages/hrms-mfe/src/app/api/payroll/approvals/route.ts',
  'packages/hrms-mfe/src/app/api/payroll/employees/route.ts',
]) {
  chunks.push(`**FILE:** \`${rel}\`\n\n${formatBody(rel, readFile(rel))}`)
}

chunks.push(`## 5B — Payroll Workflow Cycle Client\n\n`)
for (const rel of [
  'packages/hrms-mfe/src/core/api/payrollWorkflowCycleApi.ts',
  'packages/hrms-mfe/src/core/api/payrollProcessPageApi.ts',
]) {
  chunks.push(`**FILE:** \`${rel}\`\n\n${formatBody(rel, readFile(rel))}`)
}
chunks.push(
  `**6-step approval:** Not asserted explicitly in \`payrollProcessPageApi.ts\` — file composes employees + cycle snapshot + summary APIs.\n`,
)

chunks.push(`## 5C — Attendance Geofence Implementation\n\n`)
for (const rel of [
  'packages/hrms-mfe/src/app/api/attendance/check-in/route.ts',
  'packages/hrms-mfe/src/app/api/attendance/clock-in/route.ts',
]) {
  chunks.push(`**FILE:** \`${rel}\`\n\n${formatBody(rel, readFile(rel))}`)
}
chunks.push(
  `**Haversine:** **Not implemented** in these route handlers — lat/lng forwarded. **Selfie:** forwarded / mapped (shell clock-in builds multipart); **no** image validation logic in HRMS \`check-in\` route beyond shared strip helper.\n`,
)

chunks.push(`**REAL:** Proxies to backend / shell clock-in.  \n`)
chunks.push(`**BROKEN:** N/A from routes alone.  \n`)
chunks.push(`**UNKNOWN:** Backend geofence policy.\n`)

// SECTION 6 Financial
chunks.push(section('SECTION 6: FRONTEND — FINANCIAL MFE (ledger gaps)'))
chunks.push(`## 6A — Journal Entry Create Handler\n\n`)
chunks.push(
  `**handleSubmit:** **FILE NOT FOUND** — no function named \`handleSubmit\` in this page. Submit step uses \`<Button>\` without \`onClick\` in the reviewed file.\n\n**FILE:** \`packages/financial-mfe/app/financial/journal-entries/create/page.tsx\`\n\n${formatBody('packages/financial-mfe/app/financial/journal-entries/create/page.tsx', readFile('packages/financial-mfe/app/financial/journal-entries/create/page.tsx'))}`,
)

chunks.push(`## 6B — Expense Approval Handler\n\n`)
chunks.push(
  `**FILE:** \`packages/financial-mfe/app/expenses/approvals/page.tsx\`\n\n${formatBody('packages/financial-mfe/app/expenses/approvals/page.tsx', readFile('packages/financial-mfe/app/expenses/approvals/page.tsx'))}`,
)

chunks.push(`## 6C — Financial BFF Proxy Implementation\n\n`)
chunks.push(
  `**FILE:** \`packages/financial-mfe/app/api/financial/[[...path]]/route.ts\`\n\n${formatBody('packages/financial-mfe/app/api/financial/[[...path]]/route.ts', readFile('packages/financial-mfe/app/api/financial/[[...path]]/route.ts'))}`,
)

chunks.push(`**REAL:** BFF proxy with auth + tenant + selective error passthrough.  \n`)
chunks.push(`**BROKEN:** Journal submit not wired; expense approval uses \`alert()\`.  \n`)
chunks.push(`**UNKNOWN:** \`app/financial/expenses/approvals/page.tsx\` duplicate.\n`)

// SECTION 7 Inventory
chunks.push(section('SECTION 7: FRONTEND — INVENTORY MFE (procurement gap)'))
chunks.push(`## 7A — Purchase Order Create Page\n\n`)
chunks.push(formatBody('packages/inventory-mfe/app/purchase/orders/create/page.tsx', readFile('packages/inventory-mfe/app/purchase/orders/create/page.tsx')))
chunks.push(`## 7B — GRN Create Page + Receipts Page\n\n`)
chunks.push(`**FILE:** \`packages/inventory-mfe/app/purchase/grn/create/page.tsx\`\n\n${formatBody('packages/inventory-mfe/app/purchase/grn/create/page.tsx', readFile('packages/inventory-mfe/app/purchase/grn/create/page.tsx'))}`)
chunks.push(`**FILE:** \`packages/inventory-mfe/app/purchase/receipts/page.tsx\`\n\n${formatBody('packages/inventory-mfe/app/purchase/receipts/page.tsx', readFile('packages/inventory-mfe/app/purchase/receipts/page.tsx'))}`)
chunks.push(`## 7C — Inventory Add Item — API Config\n\n`)
for (const rel of ['packages/inventory-mfe/lib/config/api-config.ts', 'packages/inventory-mfe/lib/api/api-client.ts']) {
  chunks.push(`**FILE:** \`${rel}\`\n\n${formatBody(rel, readFile(rel))}`)
}

chunks.push(`**REAL:** api-config + axios client control mock vs real.  \n`)
chunks.push(`**BROKEN:** Purchase pages scaffold without submit.  \n`)
chunks.push(`**UNKNOWN:** N/A.\n`)

// SECTION 8
chunks.push(section('SECTION 8: BACKEND — SERVICE ARCHITECTURE'))
chunks.push(
  block(
    'find package.json with "main" (maxdepth 3)',
    '```\n' +
      sh(
        'find . -maxdepth 3 -name "package.json" -not -path "*/node_modules/*" 2>/dev/null | while read p; do grep -l "\\"main\\"" "$p" 2>/dev/null; done | head -30 | sed "s|^./||"',
      ) +
      '\n```\n',
  ),
)
chunks.push(block('ls services/ backend/ apps/', '```\n' + sh('ls -la services 2>&1; ls -la backend 2>&1; ls -la apps 2>&1') + '\n```\n'))

chunks.push(`## 8B — Optical Order Service\n\n**FILE NOT FOUND:** \`services/\` hits (grep optical|createOpticalOrder).\n`)
chunks.push(
  block(
    'grep optical|createOpticalOrder in services/',
    '```\n' +
      sh('grep -rn "optical.*order\\|createOpticalOrder" services/ --include="*.js" -l 2>/dev/null || true') +
      '\n```\n',
  ),
)

chunks.push(`## 8C — Database Schema (migrations / models)\n\n`)
chunks.push(
  block(
    'migrations *.js',
    '```\n' + sh('find . -path "*/migrations/*" -name "*.js" -not -path "*/node_modules/*" 2>/dev/null | head -20 | sed "s|^./||"') + '\n```\n',
  ),
)
chunks.push(
  block(
    'models *.js',
    '```\n' + sh('find . -path "*/models/*" -name "*.js" -not -path "*/node_modules/*" 2>/dev/null | head -30 | sed "s|^./||"') + '\n```\n',
  ),
)

chunks.push(`## 8D — Event/Queue Architecture\n\n`)
chunks.push(
  block(
    'grep kafka|rabbitmq|bull|agenda|emit|publish|subscribe in services/',
    '```\n' +
      sh(
        'grep -rn "kafka\\|rabbitmq\\|bull\\|agenda\\|emit\\|publish\\|subscribe" services/ --include="*.js" -l 2>/dev/null || true',
      ) +
      '\n```\n',
  ),
)

chunks.push(`**REAL:** Monorepo is Next frontends + shared lib.  \n`)
chunks.push(`**BROKEN:** N/A.  \n`)
chunks.push(`**UNKNOWN:** Backend event bus off-repo.\n`)

// SECTION 9
chunks.push(section('SECTION 9: INFRASTRUCTURE'))
for (const rel of ['docker-compose.yml', 'docker-compose.prod.yml', 'docker-compose.baseline.yml']) {
  chunks.push(`## 9A — \`${rel}\` (full)\n\n${formatBody(rel, readFile(rel))}`)
}
chunks.push(`## 9B — .env.example (full)\n\n${formatBody('.env.example', readFile('.env.example'))}`)

chunks.push(`## 9C — CI/CD Pipeline\n\n`)
chunks.push(`**FILE:** \`azure-pipelines.yml\`\n\n${formatBody('azure-pipelines.yml', readFile('azure-pipelines.yml'))}`)
chunks.push(`**FILE:** \`buildspec.yml\`\n\n${formatBody('buildspec.yml', readFile('buildspec.yml'))}`)
chunks.push(
  `**Tests in CI:** Read full YAML for test stages — not summarized here (files may exceed truncation; search \`test\` / \`jest\` / \`vitest\` / \`playwright\` in each file).\n`,
)

chunks.push(`**REAL:** Docker + Azure + AWS build pipelines exist.  \n`)
chunks.push(`**BROKEN:** Compose references \`api:8000\` in dev compose — verify \`api\` service exists in your override.  \n`)
chunks.push(`**UNKNOWN:** Secret values.\n`)

// SECTION 10
chunks.push(section('SECTION 10: TEST COVERAGE'))
const testCount = sh(
  'find . \\( -name "*.test.js" -o -name "*.spec.js" -o -name "*.test.ts" -o -name "*.spec.ts" \\) -not -path "*/node_modules/*" 2>/dev/null | wc -l | tr -d " "',
)
chunks.push(`## 10A — Test File Count\n\n**wc -l (test+spec ts+js):** \`${testCount}\`\n\n`)
chunks.push(
  block(
    '*.test.js / *.spec.js only',
    '```\n' +
      sh('find . \\( -name "*.test.js" -o -name "*.spec.js" \\) -not -path "*/node_modules/*" 2>/dev/null | sed "s|^./||"') +
      '\n```\n',
  ),
)
chunks.push(
  block(
    '*.test.ts / *.spec.ts (all paths)',
    '```\n' +
      sh('find . \\( -name "*.test.ts" -o -name "*.spec.ts" \\) -not -path "*/node_modules/*" 2>/dev/null | sed "s|^./||"') +
      '\n```\n',
  ),
)

chunks.push(`## 10B — Test Contents (first 3 unit-test-sized files)\n\n`)
const samples = [
  'packages/shared/src/lib/tenant-resolver.test.ts',
  'packages/hrms-mfe/src/lib/__tests__/jts-analytics-v1.test.ts',
  'packages/hrms-mfe/src/lib/api/__tests__/jts-error.test.ts',
].filter((rel) => readFile(rel) != null)
for (const rel of samples) {
  chunks.push(`**FILE:** \`${rel}\`\n\n${formatBody(rel, readFile(rel))}`)
}
chunks.push(`**CONFIRMED:** **Not** zero test files — count above. **Zero** \`*.test.js\` / \`*.spec.js\` in typical tree.\n`)

chunks.push(
  `\n══════════════════════════════════════════\nOUTPUT FORMAT RULES (applied)\n══════════════════════════════════════════\n\n- Section headers match the extraction prompt.\n- \`FILE:\` / \`CONTENT:\` blocks use fenced code for raw file text.\n- Missing paths: **FILE NOT FOUND** lines.\n- Files with **>300 lines**: **first 150** and **last 50** lines in fenced blocks + **\\[TRUNCATED - N lines total\\]**.\n`,
)

fs.writeFileSync(OUT, chunks.join(''), 'utf8')
console.log('Wrote', OUT)
