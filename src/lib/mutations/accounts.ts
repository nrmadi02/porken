import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createAccount, deleteAccount, updateAccount } from '#/lib/server/accounts.functions'
import { queryKeys } from '../queries/query-keys'

export function useCreateAccount() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (variables: { data: Parameters<typeof createAccount>[0]['data'] }) =>
      createAccount(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.accounts.all })
    },
  })
}

export function useUpdateAccount() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (variables: { data: Parameters<typeof updateAccount>[0]['data'] }) =>
      updateAccount(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.accounts.all })
    },
  })
}

export function useDeleteAccount() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (variables: { data: { id: string } }) => deleteAccount(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.accounts.all })
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all })
      queryClient.invalidateQueries({ queryKey: queryKeys.reports.all })
    },
  })
}
