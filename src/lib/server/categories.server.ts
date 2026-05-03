import { db } from '#/db/index'

export async function getCategoriesFromDB(userId: string) {
  return db.category.findMany({
    where: { userId },
    orderBy: { name: 'asc' },
  })
}
