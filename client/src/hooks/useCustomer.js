import { useQuery } from '@tanstack/react-query'
import { getCustomer } from '../api/customers'

export function useCustomer(batchId, customerId) {
  return useQuery({
    queryKey: ['customer', batchId, customerId],
    queryFn: () => getCustomer(batchId, customerId),
    enabled: !!batchId && !!customerId,
  })
}