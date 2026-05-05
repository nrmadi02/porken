import { z } from 'zod'

export const DEFAULT_PAGE_SIZE = 20
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100]

export const paginationSchema = z.object({
  page: z.number().int().positive().default(1),
  pageSize: z.number().int().positive().max(100).default(DEFAULT_PAGE_SIZE),
})

export const sortSchema = z.object({
  sortField: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
})
