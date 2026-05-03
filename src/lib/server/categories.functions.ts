import { createServerFn } from '@tanstack/react-start'
import * as server from './categories.server'
import { getAuthedUserId } from './with-auth'

export const getCategories = createServerFn({ method: 'GET' }).handler(async () => {
  const userId = await getAuthedUserId()
  return server.getCategoriesFromDB(userId)
})
