import { useQuery } from '@tanstack/react-query'
import { getBalanceSheet, getCashFlow, getProfitLoss } from '#/lib/server/reports.functions'
import { queryKeys } from './query-keys'

export function useProfitLoss(dateFrom: string, dateTo: string, enabled = true) {
  return useQuery({
    queryKey: queryKeys.reports.profitLoss(dateFrom, dateTo),
    queryFn: () =>
      getProfitLoss({
        data: { dateFrom, dateTo },
      }),
    enabled,
  })
}

export function useBalanceSheet(asOfDate: string, enabled = true) {
  return useQuery({
    queryKey: queryKeys.reports.balanceSheet(asOfDate),
    queryFn: () =>
      getBalanceSheet({
        data: { asOfDate },
      }),
    enabled,
  })
}

export function useCashFlow(dateFrom: string, dateTo: string, enabled = true) {
  return useQuery({
    queryKey: queryKeys.reports.cashFlow(dateFrom, dateTo),
    queryFn: () =>
      getCashFlow({
        data: { dateFrom, dateTo },
      }),
    enabled,
  })
}
