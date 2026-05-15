'use client'

import { useMutation } from '@tanstack/react-query'
import { runShellApiTesterBatch, type ShellApiProbeResult } from '@/core/api/shellApiDevProbeApi'

export function useShellApiTesterMutation() {
  return useMutation({
    mutationFn: async (input: {
      endpoints: { name: string; method: string; url: string }[]
      bearerToken: string | null
      onProgress: (partial: ShellApiProbeResult[]) => void
    }) => runShellApiTesterBatch(input.endpoints, input.bearerToken, input.onProgress),
  })
}
