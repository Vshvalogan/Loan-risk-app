import { useQuery } from '@tanstack/react-query'
import { getAllBatches } from '../api/batches'

export function useAllBatches() {
  return useQuery({
    queryKey: ['batches'],
    queryFn: getAllBatches,
  })
}