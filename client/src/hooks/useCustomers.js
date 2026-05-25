import { useQuery } from '@tanstack/react-query'
import { getCustomers } from '../api/customers'

export function useCustomers(batchId, poll = false) {
  return useQuery({
    queryKey: ['customers', batchId],
    queryFn: () => getCustomers(batchId),
    enabled: !!batchId,
    refetchInterval: poll ? 3000 : false,
  })
}