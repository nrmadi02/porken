import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createSimpleTransaction, deleteTransaction } from '#/lib/server/transactions.functions'
import { queryKeys } from '../queries/query-keys'

export function useCreateTransaction() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (variables: { data: Parameters<typeof createSimpleTransaction>[0]['data'] }) =>
      createSimpleTransaction(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.transactions.all })
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all })
      queryClient.invalidateQueries({ queryKey: queryKeys.reports.all })
    },
  })
}

export function useDeleteTransaction() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (variables: { data: { id: string } }) => deleteTransaction(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.transactions.all })
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all })
      queryClient.invalidateQueries({ queryKey: queryKeys.reports.all })
    },
  })
}
