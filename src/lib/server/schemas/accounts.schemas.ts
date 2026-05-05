import { z } from 'zod'
import { paginationSchema, sortSchema } from '#/lib/search-params'

export const accountTypeEnum = z.enum(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'])

export const createAccountSchema = z.object({
  code: z.string().min(1, 'Kode akun wajib diisi'),
  name: z.string().min(1, 'Nama akun wajib diisi'),
  type: accountTypeEnum,
  description: z.string().optional(),
  parentId: z.string().optional(),
})

export const updateAccountSchema = z.object({
  id: z.string(),
  code: z.string().min(1).optional(),
  name: z.string().min(1).optional(),
  type: accountTypeEnum.optional(),
  description: z.string().optional(),
  parentId: z.string().nullable().optional(),
})

export const accountsSearchSchema = paginationSchema.extend(sortSchema.shape).extend({
  type: accountTypeEnum.optional(),
})

export const deleteAccountSchema = z.object({ id: z.string() })

export const accountTypeFilterSchema = z.object({ type: accountTypeEnum.optional() }).optional()
export type AccountsSearch = z.infer<typeof accountsSearchSchema>
