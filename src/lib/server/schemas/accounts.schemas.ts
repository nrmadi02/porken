import { z } from 'zod'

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
  description: z.string().optional(),
  parentId: z.string().nullable().optional(),
})

export const deleteAccountSchema = z.object({ id: z.string() })

export const accountTypeFilterSchema = z.object({ type: accountTypeEnum })
