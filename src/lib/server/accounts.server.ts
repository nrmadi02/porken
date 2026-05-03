import type { z } from 'zod'
import { db } from '#/db/index'
import type {
  accountTypeFilterSchema,
  createAccountSchema,
  updateAccountSchema,
} from './schemas/accounts.schemas'

export async function getAccountsFromDB(userId: string) {
  return db.ledgerAccount.findMany({
    where: { userId },
    orderBy: { code: 'asc' },
  })
}

export async function getAccountsByTypeFromDB(
  userId: string,
  data: z.infer<typeof accountTypeFilterSchema>,
) {
  return db.ledgerAccount.findMany({
    where: { userId, type: data.type, isActive: true },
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
