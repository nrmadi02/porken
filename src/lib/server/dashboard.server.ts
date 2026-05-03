import { db } from '#/db/index'

export interface DashboardStats {
  totalRevenue: number
  totalExpenses: number
  netIncome: number
  cashBalance: number
}

export interface RecentTransaction {
  id: string
  date: string
  description: string
  referenceNo: string | null
  totalDebit: number
  lines: {
    id: string
    accountId: string
    accountName: string
    accountCode: string
    debit: number
    credit: number
  }[]
}

export async function getDashboardStatsFromDB(userId: string): Promise<DashboardStats> {
  const now = new Date()
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999)

  const [revenueResult, expenseResult, assetDebitResult, assetCreditResult] = await Promise.all([
    db.transactionLine.aggregate({
      _sum: { credit: true },
      where: {
        account: { type: 'REVENUE', userId },
        transaction: { userId, date: { gte: monthStart, lte: monthEnd } },
      },
    }),
    db.transactionLine.aggregate({
      _sum: { debit: true },
      where: {
        account: { type: 'EXPENSE', userId },
        transaction: { userId, date: { gte: monthStart, lte: monthEnd } },
      },
    }),
    db.transactionLine.aggregate({
      _sum: { debit: true },
      where: {
        account: { type: 'ASSET', userId },
        transaction: { userId },
      },
    }),
    db.transactionLine.aggregate({
      _sum: { credit: true },
      where: {
        account: { type: 'ASSET', userId },
        transaction: { userId },
      },
    }),
  ])

  const totalRevenue = Number(revenueResult._sum.credit ?? 0)
  const totalExpenses = Number(expenseResult._sum.debit ?? 0)
  const totalAssetDebits = Number(assetDebitResult._sum.debit ?? 0)
  const totalAssetCredits = Number(assetCreditResult._sum.credit ?? 0)
  const cashBalance = totalAssetDebits - totalAssetCredits

  return {
    totalRevenue,
    totalExpenses,
    netIncome: totalRevenue - totalExpenses,
    cashBalance,
  }
}

export async function getRecentTransactionsFromDB(userId: string): Promise<RecentTransaction[]> {
  const transactions = await db.transaction.findMany({
    where: { userId },
    include: {
      lines: {
        include: {
          account: {
            select: { id: true, code: true, name: true },
          },
        },
      },
    },
    orderBy: { date: 'desc' },
    take: 5,
  })

  return transactions.map((tx) => ({
    id: tx.id,
    date: tx.date.toISOString(),
    description: tx.description,
    referenceNo: tx.referenceNo,
    totalDebit: tx.lines.reduce((sum, l) => sum + Number(l.debit), 0),
    lines: tx.lines.map((l) => ({
      id: l.id,
      accountId: l.accountId,
      accountName: l.account.name,
      accountCode: l.account.code,
      debit: Number(l.debit),
      credit: Number(l.credit),
    })),
  }))
}
