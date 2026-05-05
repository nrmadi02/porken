import { useQuery } from '@tanstack/react-query'
import { getCategories, getCategoriesPaginated } from '#/lib/server/categories.functions'
import type { CategoriesSearch } from '#/lib/server/schemas/categories.schemas'
import { queryKeys } from './query-keys'

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories.list(),
    queryFn: () => getCategories(),
  })
}

export function useCategoriesPaginated(search: CategoriesSearch) {
  return useQuery({
    queryKey: queryKeys.categories.paginated(search),
    queryFn: () => getCategoriesPaginated({ data: search }),
  })
}
