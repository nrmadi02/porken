import type { z } from 'zod'
import { db } from '#/db/index'
import type {
  categoriesSearchSchema,
  createCategorySchema,
  updateCategorySchema,
} from './schemas/categories.schemas'

export async function getCategoriesFromDB(userId: string) {
  return db.category.findMany({
    where: { userId },
    orderBy: { name: 'asc' },
  })
}

export async function getCategoriesPaginatedFromDB(
  userId: string,
  data: z.infer<typeof categoriesSearchSchema>,
) {
  const where: Record<string, unknown> = { userId }
  if (data.type) where.type = data.type

  const orderBy: Record<string, string>[] = []
  if (data.sortField) {
    orderBy.push({ [data.sortField]: data.sortOrder ?? 'asc' })
  } else {
    orderBy.push({ name: 'asc' })
  }

  const [categories, total] = await Promise.all([
    db.category.findMany({
      where,
      orderBy,
      skip: (data.page - 1) * data.pageSize,
      take: data.pageSize,
    }),
    db.category.count({ where }),
  ])

  return { data: categories, total }
}

export async function createCategoryInDB(
  userId: string,
  data: z.infer<typeof createCategorySchema>,
) {
  return db.category.create({
    data: {
      name: data.name,
      type: data.type,
      icon: data.icon || null,
      color: data.color || null,
      defaultAccountId: data.defaultAccountId || null,
      userId,
    },
  })
}

export async function updateCategoryInDB(
  userId: string,
  data: z.infer<typeof updateCategorySchema>,
) {
  const { id, ...updates } = data
  return db.category.update({
    where: { id, userId },
    data: updates,
  })
}

export async function deleteCategoryFromDB(userId: string, categoryId: string) {
  return db.category.delete({
    where: { id: categoryId, userId },
  })
}
