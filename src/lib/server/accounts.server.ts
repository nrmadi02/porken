import type { z } from 'zod'
import { db } from '#/db/index'
import type {
  accountTypeFilterSchema,
  accountsSearchSchema,
  createAccountSchema,
  updateAccountSchema,
} from './schemas/accounts.schemas'

export async function getAccountsFromDB(
  userId: string,
  data: z.infer<typeof accountsSearchSchema>,
) {
  const where: Record<string, unknown> = { userId }
  if (data.type) where.type = data.type

  const orderBy: Record<string, string>[] = []
  if (data.sortField) {
    orderBy.push({ [data.sortField]: data.sortOrder ?? 'asc' })
  } else {
    orderBy.push({ code: 'asc' })
  }

  const [accounts, total] = await Promise.all([
    db.ledgerAccount.findMany({
      where,
      orderBy,
      skip: (data.page - 1) * data.pageSize,
      take: data.pageSize,
    }),
    db.ledgerAccount.count({ where }),
  ])

  return { data: accounts, total }
}

export async function getAccountsByTypeFromDB(
  userId: string,
  data: z.infer<typeof accountTypeFilterSchema>,
) {
  const where: Record<string, unknown> = { userId, isActive: true }
  if (data?.type) where.type = data.type

  return db.ledgerAccount.findMany({
    where,
    orderBy: { code: 'asc' },
  })
}

export async function createAccountInDB(userId: string, data: z.infer<typeof createAccountSchema>) {
  return db.ledgerAccount.create({
    data: {
      code: data.code,
      name: data.name,
      type: data.type,
      description: data.description,
      parentId: data.parentId,
      userId,
    },
  })
}

export async function updateAccountInDB(userId: string, data: z.infer<typeof updateAccountSchema>) {
  const { id, ...updates } = data
  return db.ledgerAccount.update({
    where: { id, userId },
    data: updates,
  })
}

export async function deleteAccountFromDB(userId: string, accountId: string) {
  const lineCount = await db.transactionLine.count({
    where: { accountId },
  })

  if (lineCount > 0) {
    throw new Error('Akun tidak dapat dihapus karena sudah memiliki transaksi')
  }

  return db.ledgerAccount.delete({
    where: { id: accountId, userId },
  })
}
