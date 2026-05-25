import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createBatch, analyzeBatch } from '../api/batches'
import { addCustomer, deleteCustomer } from '../api/customers'

export function useCreateBatch() {
  return useMutation({ mutationFn: createBatch })
}

export function useAddCustomer(batchId) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (formData) => addCustomer(batchId, formData),
    onSuccess: () => {
      qc.invalidateQueries(['customers', batchId])
      qc.invalidateQueries(['batch', batchId])
    },
  })
}

export function useStartAnalysis(batchId) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () => analyzeBatch(batchId),
    onSuccess: () => qc.invalidateQueries(['batch', batchId]),
  })
}

export function useDeleteCustomer(batchId) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (customerId) => deleteCustomer(batchId, customerId),
    onSuccess: () => {
      qc.invalidateQueries(['customers', batchId])
      qc.invalidateQueries(['batch', batchId])
    },
  })
}