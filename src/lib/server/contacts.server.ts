import type { z } from 'zod'
import { db } from '#/db/index'
import type {
  contactsSearchSchema,
  createContactSchema,
  updateContactSchema,
} from './schemas/contacts.schemas'

export async function getContactsFromDB(
  userId: string,
  data: z.infer<typeof contactsSearchSchema>,
) {
  const where: Record<string, unknown> = { userId }
  if (data.type) where.type = data.type

  const orderBy: Record<string, string>[] = []
  if (data.sortField) {
    orderBy.push({ [data.sortField]: data.sortOrder ?? 'asc' })
  } else {
    orderBy.push({ name: 'asc' })
  }

  const [contacts, total] = await Promise.all([
    db.contact.findMany({
      where,
      orderBy,
      skip: (data.page - 1) * data.pageSize,
      take: data.pageSize,
    }),
    db.contact.count({ where }),
  ])

  return { data: contacts, total }
}

export async function createContactInDB(userId: string, data: z.infer<typeof createContactSchema>) {
  return db.contact.create({
    data: {
      name: data.name,
      type: data.type,
      email: data.email || null,
      phone: data.phone || null,
      address: data.address || null,
      notes: data.notes || null,
      userId,
    },
  })
}

export async function updateContactInDB(userId: string, data: z.infer<typeof updateContactSchema>) {
  const { id, ...updates } = data
  return db.contact.update({
    where: { id, userId },
    data: updates,
  })
}

export async function deleteContactFromDB(userId: string, contactId: string) {
  return db.contact.delete({
    where: { id: contactId, userId },
  })
}
