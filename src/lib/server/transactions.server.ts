import type { z } from 'zod'
import { db } from '#/db/index'
import type {
  TransactionLineRaw,
  TransactionRaw,
  simpleTransactionSchema,
  transactionsSearchSchema,
} from './schemas/transactions.schemas'

export function serializeLine(line: TransactionLineRaw) {
  return {
    ...line,
    debit: line.debit.toNumber(),
    credit: line.credit.toNumber(),
  }
}

export function serializeTransaction(tx: TransactionRaw) {
  return {
    ...tx,
    lines: tx.lines.map(serializeLine),
    contact: tx.contact ?? undefined,
  }
}

async function resolveCounterAccount(
  userId: string,
  type: 'income' | 'expense',
  categoryId?: string,
): Promise<string> {
  if (categoryId) {
    const category = await db.category.findFirst({
      where: { id: categoryId, userId },
      select: { defaultAccountId: true },
    })
    if (category?.defaultAccountId) {
      return category.defaultAccountId
    }
  }

  const accountType = type === 'income' ? 'REVENUE' : 'EXPENSE'
  const fallback = await db.ledgerAccount.findFirst({
    where: { userId, type: accountType, isActive: true },
    orderBy: { code: 'asc' },
    select: { id: true },
  })

  if (!fallback) {
    throw new Error(
      `Tidak ditemukan akun ${accountType === 'REVENUE' ? 'pendapatan' : 'beban'} aktif`,
    )
  }

  return fallback.id
}

export async function getTransactionsFilteredFromDB(
  userId: string,
  data: z.infer<typeof transactionsSearchSchema>,
) {
  const where: Record<string, unknown> = { userId }

  if (data.dateFrom || data.dateTo) {
    where.date = {
      ...(data.dateFrom ? { gte: new Date(data.dateFrom) } : {}),
      ...(data.dateTo ? { lte: new Date(data.dateTo) } : {}),
    }
  }

  if (data.contactId) {
    where.contactId = data.contactId
  }

  if (data.accountId) {
    where.lines = {
      some: { accountId: data.accountId },
    }
  }

  // Dynamic orderBy
  const orderBy: Record<string, string>[] = []
  if (data.sortField) {
    orderBy.push({ [data.sortField]: data.sortOrder ?? 'desc' })
  } else {
    orderBy.push({ date: 'desc' })
  }

  const [transactions, total] = await Promise.all([
    db.transaction.findMany({
      where,
      include: {
        lines: {
          include: {
            account: {
              select: { id: true, code: true, name: true, type: true },
            },
          },
        },
      },
      orderBy,
      skip: (data.page - 1) * data.pageSize,
      take: data.pageSize,
    }),
    db.transaction.count({ where }),
  ])

  return { data: transactions.map(serializeTransaction), total }
}

export async function getTransactionByIdFromDB(userId: string, transactionId: string) {
  const transaction = await db.transaction.findFirst({
    where: { id: transactionId, userId },
    include: {
      lines: {
        include: {
          account: {
            select: { id: true, code: true, name: true, type: true },
          },
        },
      },
      contact: true,
    },
  })

  if (!transaction) return null

  return serializeTransaction(transaction)
}

export async function createSimpleTransactionInDB(
  userId: string,
  data: z.infer<typeof simpleTransactionSchema>,
) {
  const counterAccountId = await resolveCounterAccount(userId, data.type, data.categoryId)

  const lines =
    data.type === 'income'
      ? [
          { accountId: data.targetAccountId, debit: data.amount, credit: 0 },
          { accountId: counterAccountId, debit: 0, credit: data.amount },
        ]
      : [
          { accountId: counterAccountId, debit: data.amount, credit: 0 },
          { accountId: data.targetAccountId, debit: 0, credit: data.amount },
        ]

  const transaction = await db.$transaction(async (tx) => {
    return tx.transaction.create({
      data: {
        date: new Date(data.date),
        description: data.description,
        referenceNo: data.referenceNo,
        notes: data.notes,
        contactId: data.contactId,
        userId,
        lines: {
          create: lines.map((line) => ({
            accountId: line.accountId,
            debit: String(line.debit),
            credit: String(line.credit),
          })),
        },
      },
      include: {
        lines: {
          include: {
            account: {
              select: { id: true, code: true, name: true, type: true },
            },
          },
        },
      },
    })
  })

  return serializeTransaction(transaction)
}

export async function deleteTransactionFromDB(userId: string, transactionId: string) {
  return db.transaction.delete({
    where: { id: transactionId, userId },
  })
}
