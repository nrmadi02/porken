import { createServerFn } from '@tanstack/react-start'
import * as server from './accounts.server'
import {
  accountTypeFilterSchema,
  accountsSearchSchema,
  createAccountSchema,
  deleteAccountSchema,
  updateAccountSchema,
} from './schemas/accounts.schemas'
import { getAuthedUserId } from './with-auth'

export const getAccounts = createServerFn({ method: 'POST' })
  .inputValidator(accountsSearchSchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.getAccountsFromDB(userId, data)
  })

export const getAccountsByType = createServerFn({ method: 'POST' })
  .inputValidator(accountTypeFilterSchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.getAccountsByTypeFromDB(userId, data)
  })

export const createAccount = createServerFn({ method: 'POST' })
  .inputValidator(createAccountSchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.createAccountInDB(userId, data)
  })

export const updateAccount = createServerFn({ method: 'POST' })
  .inputValidator(updateAccountSchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.updateAccountInDB(userId, data)
  })

export const deleteAccount = createServerFn({ method: 'POST' })
  .inputValidator(deleteAccountSchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.deleteAccountFromDB(userId, data.id)
  })
