import { db } from '#/db/index'
import type { AccountBalance, CashFlowItem } from './schemas/reports.schemas'

function computeBalance(
  lines: Array<{ debit: { toNumber: () => number }; credit: { toNumber: () => number } }>,
  normalSide: 'debit' | 'credit',
): number {
  const totalDebit = lines.reduce((sum, l) => sum + l.debit.toNumber(), 0)
  const totalCredit = lines.reduce((sum, l) => sum + l.credit.toNumber(), 0)
  return normalSide === 'credit' ? totalCredit - totalDebit : totalDebit - totalCredit
}

export async function getProfitLossFromDB(userId: string, dateFrom: Date, dateTo: Date) {
  const [revenueAccounts, expenseAccounts] = await Promise.all([
    db.ledgerAccount.findMany({
      where: { userId, type: 'REVENUE', isActive: true },
      include: {
        lines: {
          where: {
            transaction: { date: { gte: dateFrom, lte: dateTo } },
          },
          select: { debit: true, credit: true },
        },
      },
      orderBy: { code: 'asc' },
    }),
    db.ledgerAccount.findMany({
      where: { userId, type: 'EXPENSE', isActive: true },
      include: {
        lines: {
          where: {
            transaction: { date: { gte: dateFrom, lte: dateTo } },
          },
          select: { debit: true, credit: true },
        },
      },
      orderBy: { code: 'asc' },
    }),
  ])

  const revenue: AccountBalance[] = revenueAccounts.map((acc) => ({
    accountId: acc.id,
    code: acc.code,
    name: acc.name,
    amount: computeBalance(acc.lines, 'credit'),
  }))

  const expenses: AccountBalance[] = expenseAccounts.map((acc) => ({
    accountId: acc.id,
    code: acc.code,
    name: acc.name,
    amount: computeBalance(acc.lines, 'debit'),
  }))

  const totalRevenue = revenue.reduce((sum, r) => sum + r.amount, 0)
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0)
  const netIncome = totalRevenue - totalExpenses

  return {
    revenue,
    expenses,
    totalRevenue,
    totalExpenses,
    netIncome,
  }
}

export async function getBalanceSheetFromDB(userId: string, asOfDate: Date) {
  const [assetAccounts, liabilityAccounts, equityAccounts] = await Promise.all([
    db.ledgerAccount.findMany({
      where: { userId, type: 'ASSET', isActive: true },
      include: {
        lines: {
          where: { transaction: { date: { lte: asOfDate } } },
          select: { debit: true, credit: true },
        },
      },
      orderBy: { code: 'asc' },
    }),
    db.ledgerAccount.findMany({
      where: { userId, type: 'LIABILITY', isActive: true },
      include: {
        lines: {
          where: { transaction: { date: { lte: asOfDate } } },
          select: { debit: true, credit: true },
        },
      },
      orderBy: { code: 'asc' },
    }),
    db.ledgerAccount.findMany({
      where: { userId, type: 'EQUITY', isActive: true },
      include: {
        lines: {
          where: { transaction: { date: { lte: asOfDate } } },
          select: { debit: true, credit: true },
        },
      },
      orderBy: { code: 'asc' },
    }),
  ])

  const [revenueForPL, expensesForPL] = await Promise.all([
    db.ledgerAccount.findMany({
      where: { userId, type: 'REVENUE', isActive: true },
      include: {
        lines: {
          where: { transaction: { date: { lte: asOfDate } } },
          select: { debit: true, credit: true },
        },
      },
    }),
    db.ledgerAccount.findMany({
      where: { userId, type: 'EXPENSE', isActive: true },
      include: {
        lines: {
          where: { transaction: { date: { lte: asOfDate } } },
          select: { debit: true, credit: true },
        },
      },
    }),
  ])

  const totalRevenueForPL = revenueForPL.reduce(
    (sum, acc) => sum + computeBalance(acc.lines, 'credit'),
    0,
  )
  const totalExpensesForPL = expensesForPL.reduce(
    (sum, acc) => sum + computeBalance(acc.lines, 'debit'),
    0,
  )
  const netIncome = totalRevenueForPL - totalExpensesForPL

  const assets: AccountBalance[] = assetAccounts.map((acc) => ({
    accountId: acc.id,
    code: acc.code,
    name: acc.name,
    amount: computeBalance(acc.lines, 'debit'),
  }))

  const liabilities: AccountBalance[] = liabilityAccounts.map((acc) => ({
    accountId: acc.id,
    code: acc.code,
    name: acc.name,
    amount: computeBalance(acc.lines, 'credit'),
  }))

  const equity: AccountBalance[] = [
    ...equityAccounts.map((acc) => ({
      accountId: acc.id,
      code: acc.code,
      name: acc.name,
      amount: computeBalance(acc.lines, 'credit'),
    })),
  ]

  equity.push({
    accountId: '__net_income__',
    code: '',
    name: 'Laba Berjalan',
    amount: netIncome,
  })

  const totalAssets = assets.reduce((sum, a) => sum + a.amount, 0)
  const totalLiabilities = liabilities.reduce((sum, l) => sum + l.amount, 0)
  const totalEquity = equity.reduce((sum, e) => sum + e.amount, 0)

  return {
    assets,
    liabilities,
    equity,
    totalAssets,
    totalLiabilities,
    totalEquity,
    isBalanced: Math.abs(totalAssets - (totalLiabilities + totalEquity)) < 0.01,
  }
}

export async function getCashFlowFromDB(
  userId: string,
  dateFrom: Date,
  dateTo: Date,
  dateFromStr: string,
  dateToStr: string,
) {
  const cashAccounts = await db.ledgerAccount.findMany({
    where: {
      userId,
      type: 'ASSET',
      isActive: true,
      code: { startsWith: '1-1' },
    },
    select: { id: true },
  })

  const cashAccountIds = cashAccounts.map((a) => a.id)

  if (cashAccountIds.length === 0) {
    return {
      period: { from: dateFromStr, to: dateToStr },
      inflows: [],
      outflows: [],
      netOperatingCashFlow: 0,
      totalInflow: 0,
      totalOutflow: 0,
    }
  }

  const cashLines = await db.transactionLine.findMany({
    where: {
      accountId: { in: cashAccountIds },
      transaction: { date: { gte: dateFrom, lte: dateTo }, userId },
    },
    include: {
      transaction: {
        include: {
          lines: {
            include: {
              account: {
                select: { id: true, code: true, name: true, type: true },
              },
            },
          },
        },
      },
      account: {
        select: { id: true, code: true, name: true, type: true },
      },
    },
  })

  const inflows: CashFlowItem[] = []
  const outflows: CashFlowItem[] = []

  for (const line of cashLines) {
    const counterLines = line.transaction.lines.filter((l) => l.accountId !== line.accountId)
    if (counterLines.length === 0) continue

    const primaryCounter = counterLines[0]
    const counterType = primaryCounter.account.type
    const lineDebit = line.debit.toNumber()
    const lineCredit = line.credit.toNumber()

    if (lineDebit > 0) {
      if (counterType === 'REVENUE') {
        inflows.push({
          category: 'Aktivitas Operasi - Pendapatan',
          description: `${line.transaction.description} (${primaryCounter.account.name})`,
          amount: lineDebit,
        })
      } else if (counterType === 'LIABILITY' || counterType === 'EQUITY') {
        inflows.push({
          category: 'Aktivitas Pendanaan',
          description: `${line.transaction.description} (${primaryCounter.account.name})`,
          amount: lineDebit,
        })
      } else if (counterType === 'ASSET') {
        inflows.push({
          category: 'Aktivitas Investasi',
          description: `${line.transaction.description} (${primaryCounter.account.name})`,
          amount: lineDebit,
        })
      }
    } else if (lineCredit > 0) {
      if (counterType === 'EXPENSE') {
        outflows.push({
          category: 'Aktivitas Operasi - Beban',
          description: `${line.transaction.description} (${primaryCounter.account.name})`,
          amount: lineCredit,
        })
      } else if (counterType === 'ASSET') {
        outflows.push({
          category: 'Aktivitas Investasi',
          description: `${line.transaction.description} (${primaryCounter.account.name})`,
          amount: lineCredit,
        })
      } else if (counterType === 'LIABILITY' || counterType === 'EQUITY') {
        outflows.push({
          category: 'Aktivitas Pendanaan',
          description: `${line.transaction.description} (${primaryCounter.account.name})`,
          amount: lineCredit,
        })
      }
    }
  }

  const totalInflow = inflows.reduce((sum, i) => sum + i.amount, 0)
  const totalOutflow = outflows.reduce((sum, o) => sum + o.amount, 0)

  return {
    period: { from: dateFromStr, to: dateToStr },
    inflows,
    outflows,
    netOperatingCashFlow: totalInflow - totalOutflow,
    totalInflow,
    totalOutflow,
  }
}
