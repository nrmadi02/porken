import { createServerFn } from '@tanstack/react-start'
import * as server from './dashboard.server'
import { getAuthedUserId } from './with-auth'

export const getDashboardStats = createServerFn({ method: 'GET' }).handler(async () => {
  const userId = await getAuthedUserId()
  return server.getDashboardStatsFromDB(userId)
})

export const getRecentTransactions = createServerFn({ method: 'GET' }).handler(async () => {
  const userId = await getAuthedUserId()
  return server.getRecentTransactionsFromDB(userId)
})
