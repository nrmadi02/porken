import { z } from 'zod'
import { paginationSchema, sortSchema } from '#/lib/search-params'

export const categoryTypeEnum = z.enum(['income', 'expense'])

export const createCategorySchema = z.object({
  name: z.string().min(1, 'Nama kategori wajib diisi'),
  type: categoryTypeEnum,
  icon: z.string().optional().or(z.literal('')),
  color: z.string().optional().or(z.literal('')),
  defaultAccountId: z.string().optional(),
})

export const updateCategorySchema = z.object({
  id: z.string(),
  name: z.string().min(1).optional(),
  type: categoryTypeEnum.optional(),
  icon: z.string().optional().or(z.literal('')).optional(),
  color: z.string().optional().or(z.literal('')).optional(),
  defaultAccountId: z.string().optional(),
})

export const categoriesSearchSchema = paginationSchema.extend(sortSchema.shape).extend({
  type: categoryTypeEnum.optional(),
})

export const deleteCategorySchema = z.object({ id: z.string() })
export type CategoriesSearch = z.infer<typeof categoriesSearchSchema>
