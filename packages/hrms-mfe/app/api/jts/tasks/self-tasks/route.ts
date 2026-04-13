import type { NextRequest } from 'next/server'

import { handleJtsCreateSelfTaskPost } from '@/lib/jts-create-self-task-proxy'

/** POST /api/jts/tasks/self-tasks — static segment wins over `tasks/[id]`. */
export async function POST(request: NextRequest) {
  return handleJtsCreateSelfTaskPost(request)
}
