import { createServerFn } from '@tanstack/react-start'
import {
  idSchema,
  simpleTransactionSchema,
  transactionsSearchSchema,
} from './schemas/transactions.schemas'
import * as server from './transactions.server'
import { getAuthedUserId } from './with-auth'

export const getTransactionsFiltered = createServerFn({ method: 'POST' })
  .inputValidator(transactionsSearchSchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.getTransactionsFilteredFromDB(userId, data)
  })

export const getTransactionById = createServerFn({ method: 'POST' })
  .inputValidator(idSchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.getTransactionByIdFromDB(userId, data.id)
  })

export const createSimpleTransaction = createServerFn({ method: 'POST' })
  .inputValidator(simpleTransactionSchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.createSimpleTransactionInDB(userId, data)
  })

export const deleteTransaction = createServerFn({ method: 'POST' })
  .inputValidator(idSchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.deleteTransactionFromDB(userId, data.id)
  })
