/**
 * Rate Limiting & Caching Integration Examples
 * Complete examples showing how to integrate rate limiting and caching in Next.js API routes
 * 
 * @module IntegrationExamples
 * @author HRMS Team
 * @version 2.0.0
 */

/* ============================================================================
 * EXAMPLE 1: Basic Rate Limiting with Memory Store
 * ============================================================================
 * Use this for development or small-scale deployments
 */

// File: packages/hrms-mfe/app/api/employees/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { MemoryRateLimiter, RATE_LIMIT_PRESETS } from '@shared/lib/rate-limiter'
import { getRateLimitIdentifier } from '@shared/lib/rate-limiter'

// Create rate limiter instance
const rateLimiter = new MemoryRateLimiter({
  ...RATE_LIMIT_PRESETS.STANDARD,
  message: 'Too many requests to employees endpoint',
})

export async function GET(req: NextRequest) {
  // Check rate limit
  const identifier = getRateLimitIdentifier(req)
  const result = await rateLimiter.checkLimit(identifier)

  // Add rate limit headers
  const headers = new Headers()
  headers.set('X-RateLimit-Limit', '100')
  headers.set('X-RateLimit-Remaining', String(result.remaining))
  headers.set('X-RateLimit-Reset', String(result.resetTime))

  // If rate limited, return 429
  if (!result.allowed) {
    return NextResponse.json(
      { error: 'Too many requests' },
      { status: 429, headers }
    )
  }

  // Continue with normal request handling
  const employees = await fetchEmployees()
  
  return NextResponse.json(employees, { headers })
}

/* ============================================================================
 * EXAMPLE 2: Redis-based Rate Limiting (Production)
 * ============================================================================
 * Use this for production with multiple instances
 */

// File: packages/hrms-mfe/lib/redis-client.ts
import Redis from 'ioredis'

let redis: Redis | null = null

export function getRedisClient(): Redis {
  if (!redis) {
    redis = new Redis({
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379'),
      password: process.env.REDIS_PASSWORD,
      db: 0,
      retryStrategy: (times) => {
        const delay = Math.min(times * 50, 2000)
        return delay
      },
    })
  }
  return redis
}

// File: packages/hrms-mfe/app/api/auth/login/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { RedisRateLimiter } from '@shared/lib/rate-limiter'
import { getRedisClient } from '@/lib/redis-client'
import { RATE_LIMIT_CONFIG } from '@shared/config/rate-limit-config'

// Create Redis rate limiter
const redis = getRedisClient()
const loginRateLimiter = new RedisRateLimiter(redis, RATE_LIMIT_CONFIG.auth.login)

export async function POST(req: NextRequest) {
  // Get identifier (IP + username for login attempts)
  const body = await req.json()
  const ip = req.headers.get('x-forwarded-for') || 'unknown'
  const identifier = `login:${ip}:${body.email}`

  // Check rate limit
  const result = await loginRateLimiter.checkLimit(identifier)

  if (!result.allowed) {
    return NextResponse.json(
      {
        error: 'Too many login attempts',
        retryAfter: result.retryAfter,
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(result.retryAfter),
          'X-RateLimit-Limit': '5',
          'X-RateLimit-Remaining': '0',
        },
      }
    )
  }

  // Process login
  const user = await authenticateUser(body.email, body.password)
  
  return NextResponse.json({ user })
}

/* ============================================================================
 * EXAMPLE 3: Multi-tier Rate Limiting
 * ============================================================================
 * Combine per-second, per-minute, and per-hour limits
 */

// File: packages/hrms-mfe/app/api/reports/generate/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { RedisRateLimiter, MultiTierRateLimiter } from '@shared/lib/rate-limiter'
import { getRedisClient } from '@/lib/redis-client'

const redis = getRedisClient()

// Create multi-tier limiter
const reportRateLimiter = new MultiTierRateLimiter([
  {
    name: 'per-second',
    limiter: new RedisRateLimiter(redis, {
      windowMs: 1000,
      maxRequests: 2,
      keyPrefix: 'ratelimit:reports:second:',
    }),
  },
  {
    name: 'per-minute',
    limiter: new RedisRateLimiter(redis, {
      windowMs: 60 * 1000,
      maxRequests: 5,
      keyPrefix: 'ratelimit:reports:minute:',
    }),
  },
  {
    name: 'per-hour',
    limiter: new RedisRateLimiter(redis, {
      windowMs: 60 * 60 * 1000,
      maxRequests: 20,
      keyPrefix: 'ratelimit:reports:hour:',
    }),
  },
])

export async function POST(req: NextRequest) {
  const userId = req.headers.get('x-user-id') || 'unknown'
  const result = await reportRateLimiter.checkLimit(userId)

  if (!result.allowed) {
    return NextResponse.json(
      {
        error: `Rate limit exceeded: ${result.violatedTier}`,
        retryAfter: result.retryAfter,
      },
      { status: 429 }
    )
  }

  // Generate report
  const report = await generateReport(req)
  
  return NextResponse.json(report)
}

/* ============================================================================
 * EXAMPLE 4: Basic Caching with Memory Store
 * ============================================================================
 */

// File: packages/hrms-mfe/app/api/departments/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { MemoryCache, CACHE_TTL } from '@shared/lib/cache-manager'

const cache = new MemoryCache(CACHE_TTL.MEDIUM)

export async function GET(req: NextRequest) {
  const cacheKey = 'departments:list'

  // Use cache-aside pattern
  const departments = await cache.getOrSet(
    cacheKey,
    async () => {
      // Fetch from database
      return await fetchDepartmentsFromDB()
    },
    {
      ttl: CACHE_TTL.LONG,
      tags: ['department', 'list'],
    }
  )

  return NextResponse.json(departments)
}

// When department is updated, invalidate cache
export async function POST(req: NextRequest) {
  const body = await req.json()
  
  // Create department
  const department = await createDepartment(body)

  // Invalidate cache
  await cache.invalidateByTags(['department'])

  return NextResponse.json(department)
}

/* ============================================================================
 * EXAMPLE 5: Redis Caching (Production)
 * ============================================================================
 */

// File: packages/hrms-mfe/app/api/employees/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { RedisCache } from '@shared/lib/cache-manager'
import { getRedisClient } from '@/lib/redis-client'
import { CACHE_CONFIG } from '@shared/config/cache-config'

const redis = getRedisClient()
const cache = new RedisCache(redis, CACHE_CONFIG.employee.details.ttl)

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const cacheKey = `employee:${params.id}`

  // Try to get from cache
  const cached = await cache.get(cacheKey, CACHE_CONFIG.employee.details)
  if (cached) {
    return NextResponse.json(cached, {
      headers: { 'X-Cache': 'HIT' },
    })
  }

  // Fetch from database
  const employee = await fetchEmployeeById(params.id)

  // Store in cache
  await cache.set(cacheKey, employee, CACHE_CONFIG.employee.details)

  return NextResponse.json(employee, {
    headers: { 'X-Cache': 'MISS' },
  })
}

/* ============================================================================
 * EXAMPLE 6: Multi-tier Caching (Memory + Redis)
 * ============================================================================
 * L1: Memory cache (fastest), L2: Redis cache (shared)
 */

// File: packages/hrms-mfe/app/api/dashboard/metrics/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { MultiTierCache } from '@shared/lib/cache-manager'
import { getRedisClient } from '@/lib/redis-client'

const redis = getRedisClient()
const cache = new MultiTierCache(redis, {
  l1TTL: 60, // 1 minute in memory
  l2TTL: 300, // 5 minutes in Redis
})

export async function GET(req: NextRequest) {
  const cacheKey = 'dashboard:metrics'

  const metrics = await cache.getOrSet(
    cacheKey,
    async () => {
      // Expensive operation
      return await calculateDashboardMetrics()
    },
    {
      ttl: 300,
      tags: ['dashboard', 'metrics'],
    }
  )

  return NextResponse.json(metrics)
}

/* ============================================================================
 * EXAMPLE 7: HTTP Cache Headers
 * ============================================================================
 */

// File: packages/hrms-mfe/app/api/public/data/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { cacheStrategies } from '@shared/middleware/cache-middleware'

export async function GET(req: NextRequest) {
  const data = await fetchPublicData()

  const response = NextResponse.json(data)

  // Add cache headers
  const cacheControl = cacheStrategies.medium()
  response.headers.set(
    'Cache-Control',
    `public, max-age=${cacheControl.maxAge}, s-maxage=${cacheControl.sMaxAge}, stale-while-revalidate=${cacheControl.staleWhileRevalidate}`
  )

  return response
}

/* ============================================================================
 * EXAMPLE 8: Circuit Breaker Pattern
 * ============================================================================
 */

// File: packages/hrms-mfe/lib/api-client.ts
import { CircuitBreaker, CIRCUIT_BREAKER_PRESETS } from '@shared/lib/circuit-breaker'

// Create circuit breaker for external API
const externalApiBreaker = new CircuitBreaker({
  ...CIRCUIT_BREAKER_PRESETS.STANDARD,
  onStateChange: (from, to) => {
    console.log(`Circuit breaker state changed: ${from} -> ${to}`)
    // Send alert to monitoring system
  },
})

// Use circuit breaker in API calls
export async function callExternalAPI(endpoint: string) {
  return await externalApiBreaker.execute(
    async () => {
      const response = await fetch(endpoint)
      if (!response.ok) {
        throw new Error(`API call failed: ${response.status}`)
      }
      return await response.json()
    },
    // Fallback function if circuit is open
    async () => {
      console.log('Using fallback data')
      return getFallbackData()
    }
  )
}

/* ============================================================================
 * EXAMPLE 9: Request Queue
 * ============================================================================
 */

// File: packages/hrms-mfe/lib/batch-processor.ts
import { RequestQueue, RequestPriority } from '@shared/lib/request-queue'

const queue = new RequestQueue({
  maxConcurrent: 5, // Process 5 requests at a time
  defaultTimeout: 30000, // 30 seconds
})

// Enqueue employee sync with priority
export async function syncEmployeeData(employeeId: string, priority: RequestPriority) {
  return await queue.enqueue(
    async () => {
      return await syncEmployeeWithExternalSystem(employeeId)
    },
    {
      priority,
      timeout: 60000, // 1 minute for sync operation
      maxRetries: 3,
      id: `sync-employee-${employeeId}`,
    }
  )
}

// Process critical sync with high priority
await syncEmployeeData('emp-123', RequestPriority.HIGH)

// Process bulk sync with low priority
await syncEmployeeData('emp-456', RequestPriority.LOW)

/* ============================================================================
 * EXAMPLE 10: Complete Integration (Rate Limit + Cache + Circuit Breaker)
 * ============================================================================
 */

// File: packages/hrms-mfe/app/api/attendance/summary/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { RedisRateLimiter } from '@shared/lib/rate-limiter'
import { MultiTierCache } from '@shared/lib/cache-manager'
import { CircuitBreaker } from '@shared/lib/circuit-breaker'
import { getRedisClient } from '@/lib/redis-client'
import { RATE_LIMIT_CONFIG } from '@shared/config/rate-limit-config'
import { CACHE_CONFIG } from '@shared/config/cache-config'
import { CIRCUIT_BREAKER_PRESETS } from '@shared/lib/circuit-breaker'

const redis = getRedisClient()

// Setup rate limiter
const rateLimiter = new RedisRateLimiter(redis, RATE_LIMIT_CONFIG.attendance.list)

// Setup cache
const cache = new MultiTierCache(redis)

// Setup circuit breaker for database calls
const dbCircuitBreaker = new CircuitBreaker(CIRCUIT_BREAKER_PRESETS.STANDARD)

export async function GET(req: NextRequest) {
  // 1. Rate Limiting
  const userId = req.headers.get('x-user-id') || 'unknown'
  const rateLimitResult = await rateLimiter.checkLimit(userId)

  if (!rateLimitResult.allowed) {
    return NextResponse.json(
      { error: 'Rate limit exceeded' },
      {
        status: 429,
        headers: {
          'X-RateLimit-Remaining': '0',
          'Retry-After': String(rateLimitResult.retryAfter),
        },
      }
    )
  }

  // 2. Caching
  const cacheKey = `attendance:summary:${userId}`
  
  const summary = await cache.getOrSet(
    cacheKey,
    async () => {
      // 3. Circuit Breaker for database call
      return await dbCircuitBreaker.execute(
        async () => {
          return await fetchAttendanceSummaryFromDB(userId)
        },
        // Fallback to cached data
        async () => {
          console.log('Database unavailable, using stale cache')
          return await cache.get(cacheKey) || getDefaultSummary()
        }
      )
    },
    CACHE_CONFIG.attendance.summary
  )

  // Return with proper headers
  return NextResponse.json(summary, {
    headers: {
      'X-RateLimit-Remaining': String(rateLimitResult.remaining),
      'X-Cache': 'HIT',
      'Cache-Control': 'private, max-age=300',
    },
  })
}

/* ============================================================================
 * Helper Functions (Mock implementations)
 * ============================================================================
 */

async function fetchEmployees() {
  return []
}

async function authenticateUser(email: string, password: string) {
  return { id: '1', email }
}

async function generateReport(req: NextRequest) {
  return { id: '1', status: 'completed' }
}

async function fetchDepartmentsFromDB() {
  return []
}

async function createDepartment(data: any) {
  return { id: '1', ...data }
}

async function fetchEmployeeById(id: string) {
  return { id, name: 'John Doe' }
}

async function calculateDashboardMetrics() {
  return { totalEmployees: 100, activeToday: 80 }
}

async function fetchPublicData() {
  return { data: 'public' }
}

async function getFallbackData() {
  return { fallback: true }
}

async function syncEmployeeWithExternalSystem(employeeId: string) {
  return { synced: true, employeeId }
}

async function fetchAttendanceSummaryFromDB(userId: string) {
  return { userId, present: 20, absent: 2 }
}

function getDefaultSummary() {
  return { present: 0, absent: 0 }
}

export default {
  /* Examples exported for documentation */
}

