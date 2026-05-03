import { createServerFn } from '@tanstack/react-start'
import * as server from './reports.server'
import { asOfDateSchema, dateRangeSchema } from './schemas/reports.schemas'
import { getAuthedUserId } from './with-auth'

export const getProfitLoss = createServerFn({ method: 'POST' })
  .inputValidator(dateRangeSchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    const result = await server.getProfitLossFromDB(
      userId,
      new Date(data.dateFrom),
      new Date(data.dateTo),
    )
    return { period: { from: data.dateFrom, to: data.dateTo }, ...result }
  })

export const getBalanceSheet = createServerFn({ method: 'POST' })
  .inputValidator(asOfDateSchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    const result = await server.getBalanceSheetFromDB(userId, new Date(data.asOfDate))
    return { asOfDate: data.asOfDate, ...result }
  })

export const getCashFlow = createServerFn({ method: 'POST' })
  .inputValidator(dateRangeSchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.getCashFlowFromDB(
      userId,
      new Date(data.dateFrom),
      new Date(data.dateTo),
      data.dateFrom,
      data.dateTo,
    )
  })
