import type { NextRequest } from 'next/server'

import { handleJtsCreateSelfTaskPost } from '@/lib/jts-create-self-task-proxy'

// POST /api/jts/self-tasks - Create self task (requires approval)
export async function POST(request: NextRequest) {
  return handleJtsCreateSelfTaskPost(request)
}
