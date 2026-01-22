#!/usr/bin/env node
// Simple seed script to create a super-admin by setting the seed header
// Usage: node scripts/seed-superadmin.js --email admin@etelios.com --password Admin@123 --name "Super Admin" 
// Requires: NEXT_PUBLIC_API_BASE_URL or API_BASE_URL env var. Optional AUTH_TOKEN env for Authorization.

const https = require('https')
const http = require('http')
const { URL } = require('url')

function parseArgs() {
  const args = process.argv.slice(2)
  const out = {}
  for (let i = 0; i < args.length; i++) {
    const a = args[i]
    if (a.startsWith('--')) {
      const key = a.slice(2)
      const val = args[i+1] && !args[i+1].startsWith('--') ? args[i+1] : true
      out[key] = val
      if (val !== true) i++
    }
  }
  return out
}

async function main() {
  // CRITICAL: Disable SSL verification for self-signed certificates (development only!)
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'
  
  const args = parseArgs()
  const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL
  if (!apiBase) {
    console.error('ERROR: NEXT_PUBLIC_API_BASE_URL or API_BASE_URL must be set')
    process.exit(1)
  }

  const url = new URL(apiBase.endsWith('/') ? `${apiBase}api/admin/users` : `${apiBase}/api/admin/users`)
  const data = {
    name: args.name || 'Super Admin',
    email: args.email || 'admin@etelios.com',
    password: args.password || 'Admin@123456',
    role: 'super-admin'
  }

  const payload = JSON.stringify(data)
  const lib = url.protocol === 'https:' ? https : http

  const options = {
    hostname: url.hostname,
    port: url.port || (url.protocol === 'https:' ? 443 : 80),
    path: url.pathname + url.search,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload),
      'x-seed-creation': 'true'
    }
  }

  if (process.env.AUTH_TOKEN) {
    options.headers['Authorization'] = `Bearer ${process.env.AUTH_TOKEN}`
  }

  if (process.env.NODE_TLS_REJECT_UNAUTHORIZED === '0') {
    options.rejectUnauthorized = false
  }

  const req = lib.request(options, (res) => {
    let body = ''
    res.on('data', (chunk) => body += chunk)
    res.on('end', () => {
      console.log('Status:', res.statusCode)
      try {
        console.log('Response:', JSON.parse(body))
      } catch (e) {
        console.log('Response:', body)
      }
    })
  })

  req.on('error', (err) => {
    console.error('Request error:', err.message)
  })

  req.write(payload)
  req.end()
}

main()
