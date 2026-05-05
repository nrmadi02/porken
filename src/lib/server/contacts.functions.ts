import { createServerFn } from '@tanstack/react-start'
import * as server from './contacts.server'
import {
  contactsSearchSchema,
  createContactSchema,
  deleteContactSchema,
  updateContactSchema,
} from './schemas/contacts.schemas'
import { getAuthedUserId } from './with-auth'

export const getContacts = createServerFn({ method: 'POST' })
  .inputValidator(contactsSearchSchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.getContactsFromDB(userId, data)
  })

export const createContact = createServerFn({ method: 'POST' })
  .inputValidator(createContactSchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.createContactInDB(userId, data)
  })

export const updateContact = createServerFn({ method: 'POST' })
  .inputValidator(updateContactSchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.updateContactInDB(userId, data)
  })

export const deleteContact = createServerFn({ method: 'POST' })
  .inputValidator(deleteContactSchema)
  .handler(async ({ data }) => {
    const userId = await getAuthedUserId()
    return server.deleteContactFromDB(userId, data.id)
  })
