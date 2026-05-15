import type { NextRequest } from 'next/server'

import { handleJtsCreateSelfTaskPost } from '@/lib/jts-create-self-task-proxy'

/** POST /api/jts/tasks/self — static segment wins over `tasks/[id]` (avoids 405 on self-task create). */
export async function POST(request: NextRequest) {
  return handleJtsCreateSelfTaskPost(request)
}
