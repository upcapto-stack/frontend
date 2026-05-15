// Health check API endpoint
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const healthCheck = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      service: 'hrms',
      version: process.env.npm_package_version || '1.0.0',
      buildId: process.env.BUILD_ID || process.env.BUILD_NUMBER || 'unknown',
      buildNumber: process.env.BUILD_NUMBER || 'unknown',
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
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
        service: 'hrms',
        error: error instanceof Error ? (error as Error)?.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
