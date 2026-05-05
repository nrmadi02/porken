import { z } from 'zod'
import { paginationSchema, sortSchema } from '#/lib/search-params'

export const lineSchema = z.object({
  accountId: z.string(),
  debit: z.number().min(0, 'Debit tidak boleh negatif'),
  credit: z.number().min(0, 'Kredit tidak boleh negatif'),
  description: z.string().optional(),
})

export const simpleTransactionSchema = z.object({
  date: z.string(),
  description: z.string().min(1, 'Deskripsi wajib diisi'),
  amount: z.number().positive('Jumlah harus positif'),
  type: z.enum(['income', 'expense']),
  targetAccountId: z.string(),
  categoryId: z.string().optional(),
  contactId: z.string().optional(),
  notes: z.string().optional(),
  referenceNo: z.string().optional(),
})

export const transactionsSearchSchema = paginationSchema.extend(sortSchema.shape).extend({
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  accountId: z.string().optional(),
  contactId: z.string().optional(),
})

export const idSchema = z.object({ id: z.string() })
export type TransactionsSearch = z.infer<typeof transactionsSearchSchema>

export interface ContactRaw {
  id: string
  name: string
  type: string
  email: string | null
  phone: string | null
  address: string | null
  notes: string | null
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface TransactionLineRaw {
  id: string
  transactionId: string
  accountId: string
  debit: { toNumber: () => number }
  credit: { toNumber: () => number }
  description: string | null
  account: { id: string; code: string; name: string; type: string }
}

export interface TransactionRaw {
  id: string
  date: Date
  description: string
  referenceNo: string | null
  notes: string | null
  contactId: string | null
  userId: string
  createdAt: Date
  updatedAt: Date
  lines: TransactionLineRaw[]
  contact?: ContactRaw | null
}
