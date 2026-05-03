import type { z } from 'zod'
import { db } from '#/db/index'
import type { createContactSchema, updateContactSchema } from './schemas/contacts.schemas'

export async function getContactsFromDB(userId: string) {
  return db.contact.findMany({
    where: { userId },
    orderBy: { name: 'asc' },
  })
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
