// Health check API endpoint
import { NextResponse } from 'next/server'
import { getBackendApiBaseUrl } from '@/lib/backend-api-config'

export async function GET() {
  try {
    const backendBaseUrl = getBackendApiBaseUrl()
    const healthCheck = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      service: 'shell',
      version: process.env.npm_package_version || '1.0.0',
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      /** Production me kaunsa backend URL use ho raha hai (build-time NEXT_PUBLIC_API_BASE_URL) */
      backendBaseUrl: backendBaseUrl || '(not set)',
      memory: {
        used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
        total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
      },
    }

    return NextResponse.json(healthCheck, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      {
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        service: 'shell',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
