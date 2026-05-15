'use client'

import { useMutation, useQueryClient, type QueryClient } from '@tanstack/react-query'
import { shellQueryKeys } from '@/core/api/queryKeys'
import { normalizeId } from '@/core/api/shellPermissionsModel'
import {
  interpretOverridesPatchResponse,
  interpretResetOverridesResponse,
  patchPermissionUserOverrides,
  postEscalationPreview,
  postPermissionUserReset,
  permissionOverridesIfMatch,
  type EscalationPreviewBody,
  type OverridesWriteBody,
} from '@/core/api/shellPermissionsWritesApi'

async function invalidateUserPermissionState(queryClient: QueryClient, userId: string) {
  const id = normalizeId(userId)
  if (!id) return
  const key = shellQueryKeys.permissionUserState(id || 'none')
  await queryClient.invalidateQueries({ queryKey: key })
  await queryClient.refetchQueries({ queryKey: key })
}

export function useShellPermissionMutations() {
  const queryClient = useQueryClient()

  const previewEscalation = useMutation({
    mutationFn: ({ userId, body }: { userId: string; body: EscalationPreviewBody }) =>
      postEscalationPreview(userId, body),
  })

  const patchOverrides = useMutation({
    mutationFn: async (vars: {
      userId: string
      body: OverridesWriteBody
      etag: string | null
      permissionRevision: number | null
    }) => {
      const endpoint = `/api/permission/user/${encodeURIComponent(vars.userId)}/overrides`
      const ifMatch = permissionOverridesIfMatch(vars.etag, vars.permissionRevision)
      const { status, payload } = await patchPermissionUserOverrides(vars.userId, vars.body, ifMatch)
      return interpretOverridesPatchResponse('saveOverrides', endpoint, status, payload)
    },
    onSuccess: async (data, vars) => {
      if (data.kind === 'success') {
        await invalidateUserPermissionState(queryClient, vars.userId)
      }
    },
  })

  const resetOverrides = useMutation({
    mutationFn: async (vars: {
      userId: string
      etag: string | null
      permissionRevision: number | null
    }) => {
      const endpoint = `/api/permission/user/${encodeURIComponent(vars.userId)}/reset`
      const ifMatch = permissionOverridesIfMatch(vars.etag, vars.permissionRevision)
      const { status, payload } = await postPermissionUserReset(vars.userId, ifMatch)
      return interpretResetOverridesResponse('resetOverrides', endpoint, status, payload)
    },
    onSuccess: async (data, vars) => {
      if (data.kind === 'success') {
        await invalidateUserPermissionState(queryClient, vars.userId)
      }
    },
  })

  return { previewEscalation, patchOverrides, resetOverrides }
}
