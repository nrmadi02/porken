import { z } from 'zod'

export const contactTypeEnum = z.enum(['CUSTOMER', 'SUPPLIER', 'BOTH'])

export const createContactSchema = z.object({
  name: z.string().min(1, 'Nama kontak wajib diisi'),
  type: contactTypeEnum,
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional(),
  address: z.string().optional(),
  notes: z.string().optional(),
})

export const updateContactSchema = z.object({
  id: z.string(),
  name: z.string().min(1).optional(),
  type: contactTypeEnum.optional(),
  email: z.string().email().optional().or(z.literal('')).optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
  notes: z.string().optional(),
})

export const deleteContactSchema = z.object({ id: z.string() })
