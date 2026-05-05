import { useQuery } from '@tanstack/react-query'
import { getAccounts, getAccountsByType } from '#/lib/server/accounts.functions'
import type { AccountsSearch } from '../server/schemas/accounts.schemas'
import { queryKeys } from './query-keys'

export function useAccounts(search: AccountsSearch) {
  return useQuery({
    queryKey: queryKeys.accounts.list(search),
    queryFn: () => getAccounts({ data: search }),
  })
}

export function useAccountsByType(type?: 'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE') {
  return useQuery({
    queryKey: queryKeys.accounts.byType(type ?? ''),
    queryFn: () =>
      getAccountsByType({
        data: { type },
      }),
  })
}
