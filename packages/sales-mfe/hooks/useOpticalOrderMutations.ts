'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { salesQueryKeys } from '@/core/api/queryKeys'
import {
  patchOpticalOrderCancel,
  patchOpticalOrderPayment,
  patchOpticalOrderStatus,
  postCreateOpticalOrder,
} from '@/core/api/salesOpticalOrdersApi'
import type { AddPaymentPayload, CreateOrderPayload, UpdateStatusPayload } from '@/types/opticalOrder'

export function useCreateOpticalOrder() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateOrderPayload) => postCreateOpticalOrder(payload),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['sales', 'optical-orders'] })
    },
  })
}

export function useUpdateOpticalOrderStatus(orderId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: UpdateStatusPayload) => patchOpticalOrderStatus(orderId, body),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: salesQueryKeys.opticalOrderDetail(orderId) })
      void qc.invalidateQueries({ queryKey: ['sales', 'optical-orders'] })
    },
  })
}

export function useAddOpticalOrderPayment(orderId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: AddPaymentPayload) => patchOpticalOrderPayment(orderId, body),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: salesQueryKeys.opticalOrderDetail(orderId) })
      void qc.invalidateQueries({ queryKey: ['sales', 'optical-orders'] })
    },
  })
}

export function useCancelOpticalOrder(orderId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (reason?: string) => patchOpticalOrderCancel(orderId, reason),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: salesQueryKeys.opticalOrderDetail(orderId) })
      void qc.invalidateQueries({ queryKey: ['sales', 'optical-orders'] })
    },
  })
}
