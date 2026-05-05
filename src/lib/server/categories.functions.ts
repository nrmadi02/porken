import { createServerFn } from '@tanstack/react-start'
import * as server from './categories.server'
import {
  categoriesSearchSchema,
  createCategorySchema,
  deleteCategorySchema,
  updateCategorySchema,
} from './schemas/categories.schemas'
import { getAuthedUserId } from './with-auth'

export const getCategories = createServerFn({ method: 'GET' }).handler(async () => {
  const userId = await getAuthedUserId()
  return server.getCategoriesFromDB(userId)
})

export const getCategoriesPaginated = createServerFn({ method: 'POST' })
  .inputValidator(categoriesSearchSchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.getCategoriesPaginatedFromDB(userId, data)
  })

export const createCategory = createServerFn({ method: 'POST' })
  .inputValidator(createCategorySchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.createCategoryInDB(userId, data)
  })

export const updateCategory = createServerFn({ method: 'POST' })
  .inputValidator(updateCategorySchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.updateCategoryInDB(userId, data)
  })

export const deleteCategory = createServerFn({ method: 'POST' })
  .inputValidator(deleteCategorySchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.deleteCategoryFromDB(userId, data.id)
  })
