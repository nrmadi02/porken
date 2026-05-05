import { useQuery } from '@tanstack/react-query'
import { getDashboardStats, getRecentTransactions } from '#/lib/server/dashboard.functions'
import { queryKeys } from './query-keys'

export function useDashboardStats() {
  return useQuery({
    queryKey: queryKeys.dashboard.stats(),
    queryFn: () => getDashboardStats(),
  })
}

export function useRecentTransactions() {
  return useQuery({
    queryKey: queryKeys.dashboard.recentTransactions(),
    queryFn: () => getRecentTransactions(),
  })
}
