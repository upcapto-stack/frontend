/**
 * Custom HTTPS Agent for Next.js API routes
 * Handles SSL certificate validation with production-safe defaults
 * 
 * IMPORTANT:
 * - Production: SSL validation is ALWAYS enabled (security requirement)
 * - Development: Can bypass SSL if explicitly enabled via environment variable
 * 
 * Note: Next.js native fetch() doesn't support custom agents directly.
 * SSL validation is controlled by Node.js environment variables:
 * - NODE_TLS_REJECT_UNAUTHORIZED=0 (bypass SSL - development only)
 * - NODE_TLS_REJECT_UNAUTHORIZED not set (validate SSL - production default)
 */

import https from 'https'

/**
 * Creates an HTTPS agent with environment-aware SSL handling
 * 
 * Production Behavior:
 * - Always validates SSL certificates (rejectUnauthorized: true)
 * - Throws error if SSL certificate is invalid
 * - This is a security requirement for production
 * 
 * Development Behavior:
 * - Can bypass SSL if NODE_TLS_REJECT_UNAUTHORIZED=0 is set
 * - Useful for testing with self-signed certificates
 * 
 * @returns HTTPS Agent instance
 */
export const createHttpsAgent = (): https.Agent => {
  const isProduction = process.env.NODE_ENV === 'production'
  const tlsRejectDisabled = process.env.NODE_TLS_REJECT_UNAUTHORIZED === '0'
  
  // Production: Always validate SSL (security requirement)
  // Development: Can bypass if explicitly enabled
  const rejectUnauthorized = isProduction 
    ? true  // Production: always validate
    : !tlsRejectDisabled  // Development: validate unless explicitly disabled
  
  if (!rejectUnauthorized && isProduction) {
    console.error('⚠️  SECURITY WARNING: SSL validation disabled in production! This is a security risk!')
    console.error('   SSL validation will be enforced regardless of environment variable.')
    // Force SSL validation in production regardless of env var
    return new https.Agent({
      rejectUnauthorized: true,
      keepAlive: true,
      maxSockets: 50,
    })
  }
  
  if (!rejectUnauthorized) {
    console.warn('⚠️  SSL certificate validation is DISABLED (development mode only)')
    console.warn('   This should NEVER be used in production!')
  }
  
  return new https.Agent({
    rejectUnauthorized,
    keepAlive: true,
    maxSockets: 50,
  })
}

// Global agent instance (reuse for better performance)
let globalAgent: https.Agent | null = null

/**
 * Get or create the global HTTPS agent instance
 * @returns HTTPS Agent instance
 */
export const getHttpsAgent = (): https.Agent => {
  if (!globalAgent) {
    globalAgent = createHttpsAgent()
  }
  return globalAgent
}

