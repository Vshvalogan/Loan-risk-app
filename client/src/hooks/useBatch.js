import { useQuery } from '@tanstack/react-query'
import { getBatch } from '../api/batches'

export function useBatch(batchId, pollWhileProcessing = false) {
  return useQuery({
    queryKey: ['batch', batchId],
    queryFn: () => getBatch(batchId),
    enabled: !!batchId,
    refetchInterval: (data) => {
      if (!pollWhileProcessing) return false
      return data?.status === 'completed' || data?.status === 'failed' ? false : 3000
    },
  })
}