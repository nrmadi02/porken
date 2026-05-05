import { useQuery } from '@tanstack/react-query'
import { getContacts } from '#/lib/server/contacts.functions'
import type { ContactsSearch } from '../server/schemas/contacts.schemas'
import { queryKeys } from './query-keys'

export function useContacts(search: ContactsSearch) {
  return useQuery({
    queryKey: queryKeys.contacts.list(search),
    queryFn: () => getContacts({ data: search }),
  })
}
