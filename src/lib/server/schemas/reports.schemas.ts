import { z } from 'zod'

export const dateRangeSchema = z.object({
  dateFrom: z.string(),
  dateTo: z.string(),
})

export const asOfDateSchema = z.object({
  asOfDate: z.string(),
})

export interface AccountBalance {
  accountId: string
  code: string
  name: string
  amount: number
}

export interface CashFlowItem {
  category: string
  description: string
  amount: number
}
