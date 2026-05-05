import { useQuery } from '@tanstack/react-query'
import { getTransactionById, getTransactionsFiltered } from '#/lib/server/transactions.functions'
import type { TransactionsSearch } from '../server/schemas/transactions.schemas'
import { queryKeys } from './query-keys'

export function useTransactionsFiltered(search: TransactionsSearch) {
  return useQuery({
    queryKey: queryKeys.transactions.filtered(search),
    queryFn: () =>
      getTransactionsFiltered({
        data: {
          dateFrom: search.dateFrom,
          dateTo: search.dateTo,
          page: search.page,
          pageSize: search.pageSize,
          sortField: search.sortField,
          sortOrder: search.sortOrder,
        },
      }),
  })
}

export function useTransactionById(id: string) {
  return useQuery({
    queryKey: queryKeys.transactions.detail(id),
    queryFn: () => getTransactionById({ data: { id } }),
    enabled: !!id,
  })
}
