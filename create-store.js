#!/usr/bin/env node
/**
 * create-store.js
 * Convenience console script to create a store in the backend used by this repo.
 *
 * Usage:
 *   node create-store.js                 # uses built-in example payload
 *   node create-store.js --file store.json
 *   node create-store.js --data '{"name":"..."}'
 *   NEXT_PUBLIC_API_BASE_URL=https://98.70.245.87 node create-store.js
 *
 * Notes:
 * - The script will attempt endpoints in this order (matching app behavior):
 *   1) ${NEXT_PUBLIC_HRMS_URL}/stores
 *   2) ${NEXT_PUBLIC_API_BASE_URL}/hr/stores (BACKEND_API_URL/hr/stores)
 *   3) ${NEXT_PUBLIC_API_BASE_URL}/api/hr/stores
 * - You can provide an Authorization header by setting AUTH_TOKEN env var.
 * - For local testing against self-signed TLS, set NODE_TLS_REJECT_UNAUTHORIZED=0
 */

const fs = require('fs')
const path = require('path')

// Try to load dotenv if present
try {
  require('dotenv').config({ path: path.resolve(process.cwd(), '.env.local') })
} catch (e) {
  // ignore if dotenv isn't installed
}

// Default example payload (from your message)
const defaultPayload = {
  name: 'Etelios Store - Mumbai',
  code: 'ETELIOS-MUM-001',
  address: {
    street: 'Shop No. 15, Nariman Point',
    city: 'Mumbai',
    state: 'Maharashtra',
    zipCode: '400021',
    country: 'India'
  },
  contact: {
    phone: '+91-9876543210',
    email: 'mumbai@etelios.com'
  },
  googleMapsUrl: 'https://maps.google.com/?q=18.9250,72.8258',
  geofenceRadius: 150,
  store_type: 'retail',
  status: 'active'
}

function parseArgs() {
  const argv = process.argv.slice(2)
  const out = { file: null, data: null, endpoint: null }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--file' && argv[i + 1]) { out.file = argv[++i] }
    else if (a === '--data' && argv[i + 1]) { out.data = argv[++i] }
    else if (a === '--endpoint' && argv[i + 1]) { out.endpoint = argv[++i] }
    else if (a === '--help' || a === '-h') {
      console.log('Usage: node create-store.js [--file store.json] [--data JSON] [--endpoint URL]')
      process.exit(0)
    }
  }
  return out
}

async function main() {
  const args = parseArgs()

  let payload = defaultPayload

  if (args.file) {
    try {
      const raw = fs.readFileSync(path.resolve(process.cwd(), args.file), 'utf8')
      payload = JSON.parse(raw)
    } catch (e) {
      console.error('Failed to read/parse file:', args.file, e.message)
      process.exit(2)
    }
  } else if (args.data) {
    try {
      payload = JSON.parse(args.data)
    } catch (e) {
      console.error('Failed to parse JSON passed with --data')
      process.exit(2)
    }
  }

  // Determine endpoints using env vars
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || ''
  const HRMS_URL = process.env.NEXT_PUBLIC_HRMS_URL || ''
  const BACKEND_API_URL = API_BASE_URL // reused as BACKEND_API_URL in many files

  const endpoints = []
  if (HRMS_URL) endpoints.push(`${HRMS_URL.replace(/\/+$/,'')}/stores`)
  if (BACKEND_API_URL) endpoints.push(`${BACKEND_API_URL.replace(/\/+$/,'')}/hr/stores`)
  if (API_BASE_URL) endpoints.push(`${API_BASE_URL.replace(/\/+$/,'')}/api/hr/stores`)

  // If user supplied explicit --endpoint, try it first
  if (args.endpoint) endpoints.unshift(args.endpoint)

  // Fallback: try localhost common dev ports if nothing configured
  if (!endpoints.length) {
    endpoints.push('http://localhost:3002/stores')
    endpoints.push('http://localhost:8000/hr/stores')
    endpoints.push('http://localhost:3000/api/hr/stores')
  }

  console.log('Using endpoints (in order):')
  endpoints.forEach((e, i) => console.log(` ${i + 1}. ${e}`))

  // Masked preview of payload
  console.log('\nPayload preview:')
  const preview = { ...payload }
  console.log(JSON.stringify(preview, null, 2))

  // Build headers
  const headers = {
    'Content-Type': 'application/json'
  }
  const authToken = process.env.AUTH_TOKEN || process.env.BEARER_TOKEN
  if (authToken) headers['Authorization'] = `Bearer ${authToken}`

  // Use global fetch (Node 18+). If not available, instruct user.
  if (typeof fetch !== 'function') {
    console.error('\nError: global fetch is not available in your Node.js runtime.')
    console.error('Please run this script with Node 18+ or set up a fetch polyfill (node-fetch/undici).')
    process.exit(3)
  }

  const timeoutMs = 15000

  for (const endpoint of endpoints) {
    console.log(`\nAttempting POST ${endpoint}`)
    try {
      const controller = new AbortController()
      const id = setTimeout(() => controller.abort(), timeoutMs)

      const res = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
        signal: controller.signal,
        // credentials: 'include' is a browser feature; in node we rely on Authorization header
      })
      clearTimeout(id)

      const contentType = res.headers.get('content-type') || ''
      let bodyText = await (contentType.includes('application/json') ? res.json() : res.text())

      console.log(`Response status: ${res.status} ${res.statusText}`)
      console.log('Response headers:', Object.fromEntries(res.headers.entries()))

      if (res.ok) {
        console.log('\n✅ Store created successfully. Response body:')
        console.log(JSON.stringify(bodyText, null, 2))
        process.exit(0)
      } else {
        console.error('\n❌ Failed to create store. Response body:')
        try { console.error(JSON.stringify(bodyText, null, 2)) } catch (e) { console.error(String(bodyText)) }
        // If 400/401/403, don't try next endpoints
        if ([400,401,403].includes(res.status)) {
          process.exit(4)
        }
        // otherwise, try next endpoint
        continue
      }
    } catch (e) {
      if (e.name === 'AbortError') {
        console.error(`Request timed out after ${timeoutMs}ms`)
      } else {
        console.error('Request error:', e.message || e)
      }
      // try next endpoint
      continue
    }
  }

  console.error('\nAll endpoints failed. Check your environment variables and network connectivity.')
  process.exit(5)
}

main()
