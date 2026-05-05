import type { AccountsSearch } from '../server/schemas/accounts.schemas'
import type { CategoriesSearch } from '../server/schemas/categories.schemas'
import type { ContactsSearch } from '../server/schemas/contacts.schemas'
import type { TransactionsSearch } from '../server/schemas/transactions.schemas'

export const queryKeys = {
  dashboard: {
    all: ['dashboard'] as const,
    stats: () => [...queryKeys.dashboard.all, 'stats'] as const,
    recentTransactions: () => [...queryKeys.dashboard.all, 'recent-transactions'] as const,
  },
  accounts: {
    all: ['accounts'] as const,
    list: (search: AccountsSearch) => [...queryKeys.accounts.all, 'list', search] as const,
    byType: (type: string) => [...queryKeys.accounts.all, 'type', type] as const,
  },
  contacts: {
    all: ['contacts'] as const,
    list: (search: ContactsSearch) => [...queryKeys.contacts.all, 'list', search] as const,
  },
  categories: {
    all: ['categories'] as const,
    list: () => [...queryKeys.categories.all, 'list'] as const,
    paginated: (search: CategoriesSearch) =>
      [...queryKeys.categories.all, 'paginated', search] as const,
  },
  transactions: {
    all: ['transactions'] as const,
    filtered: (search: TransactionsSearch) =>
      [...queryKeys.transactions.all, 'filtered', search] as const,
    detail: (id: string) => [...queryKeys.transactions.all, 'detail', id] as const,
  },
  reports: {
    all: ['reports'] as const,
    profitLoss: (from: string, to: string) =>
      [...queryKeys.reports.all, 'profit-loss', { from, to }] as const,
    balanceSheet: (date: string) => [...queryKeys.reports.all, 'balance-sheet', { date }] as const,
    cashFlow: (from: string, to: string) =>
      [...queryKeys.reports.all, 'cash-flow', { from, to }] as const,
  },
} as const
