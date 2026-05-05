import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createContact, deleteContact, updateContact } from '#/lib/server/contacts.functions'
import { queryKeys } from '../queries/query-keys'

export function useCreateContact() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (variables: { data: Parameters<typeof createContact>[0]['data'] }) =>
      createContact(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.contacts.all })
    },
  })
}

export function useUpdateContact() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (variables: { data: Parameters<typeof updateContact>[0]['data'] }) =>
      updateContact(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.contacts.all })
    },
  })
}

export function useDeleteContact() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (variables: { data: { id: string } }) => deleteContact(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.contacts.all })
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all })
    },
  })
}
