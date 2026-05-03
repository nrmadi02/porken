import * as XLSX from 'xlsx'
import { formatDate, formatRupiah } from '#/lib/format'

// --- Types (mirrors server/reports return shapes) ---

interface AccountLine {
  accountId: string
  code: string
  name: string
  amount: number
}

interface ProfitLossData {
  period: { from: string; to: string }
  revenue: AccountLine[]
  expenses: AccountLine[]
  totalRevenue: number
  totalExpenses: number
  netIncome: number
}

interface BalanceSheetData {
  asOfDate: string
  assets: AccountLine[]
  liabilities: AccountLine[]
  equity: AccountLine[]
  totalAssets: number
  totalLiabilities: number
  totalEquity: number
  isBalanced: boolean
}

interface CashFlowItem {
  category: string
  description?: string
  amount: number
}

interface CashFlowData {
  period: { from: string; to: string }
  inflows: CashFlowItem[]
  outflows: CashFlowItem[]
  totalInflow: number
  totalOutflow: number
  netOperatingCashFlow: number
}

interface TransactionRow {
  date: string
  description: string
  debit: string
  credit: string
  [key: string]: string | number
}

// --- Shared helpers ---

function pushAccountSection(
  rows: (string | number)[][],
  title: string,
  items: AccountLine[],
  totalLabel: string,
  totalAmount: number,
): void {
  rows.push([title])
  rows.push(['Kode', 'Nama Akun', 'Jumlah'])
  for (const item of items) {
    rows.push([item.code, item.name, formatRupiah(item.amount)])
  }
  rows.push(['', totalLabel, formatRupiah(totalAmount)])
  rows.push([]) // blank separator
}

function buildWorkbook(sheetName: string, rows: (string | number)[][], filename: string): void {
  const wb = XLSX.utils.book_new()
  const ws = XLSX.utils.aoa_to_sheet(rows)

  // Auto-size columns (approximate)
  ws['!cols'] = rows.reduce<{ wch: number }[] | undefined>((max, row) => {
    if (!max) {
      return row.map((cell) => ({ wch: String(cell).length + 4 }))
    }
    return row.map((cell, i) => ({
      wch: Math.max(max[i]?.wch ?? 0, String(cell).length + 4),
    }))
  }, undefined)

  XLSX.utils.book_append_sheet(wb, ws, sheetName)
  XLSX.writeFile(wb, filename)
}

// --- Profit & Loss Excel ---

export function exportProfitLossExcel(data: ProfitLossData): void {
  const rows: (string | number)[][] = []

  rows.push(['Porken - Laporan Laba/Rugi'])
  rows.push(['Periode:', `${formatDate(data.period.from)} - ${formatDate(data.period.to)}`])
  rows.push([])

  pushAccountSection(rows, 'Pendapatan', data.revenue, 'Total Pendapatan', data.totalRevenue)
  pushAccountSection(rows, 'Beban', data.expenses, 'Total Beban', data.totalExpenses)

  rows.push(['Laba/Rugi Bersih', '', formatRupiah(data.netIncome)])

  buildWorkbook('Laporan Laba Rugi', rows, 'laporan-laba-rugi.xlsx')
}

// --- Balance Sheet Excel ---

export function exportBalanceSheetExcel(data: BalanceSheetData): void {
  const rows: (string | number)[][] = []

  rows.push(['Porken - Neraca'])
  rows.push(['Per Tanggal:', formatDate(data.asOfDate)])
  rows.push([])

  pushAccountSection(rows, 'Aset', data.assets, 'Total Aset', data.totalAssets)
  pushAccountSection(rows, 'Kewajiban', data.liabilities, 'Total Kewajiban', data.totalLiabilities)
  pushAccountSection(rows, 'Modal', data.equity, 'Total Modal', data.totalEquity)

  const balanceStatus = data.isBalanced ? 'SEIMBANG' : 'TIDAK SEIMBANG'
  rows.push(['Status Neraca:', balanceStatus])
  rows.push(['Kewajiban + Modal:', formatRupiah(data.totalLiabilities + data.totalEquity)])

  buildWorkbook('Neraca', rows, 'neraca.xlsx')
}

// --- Cash Flow Excel ---

function pushCashFlowSection(
  rows: (string | number)[][],
  title: string,
  items: CashFlowItem[],
  totalLabel: string,
  totalAmount: number,
): void {
  rows.push([title])
  rows.push(['Kategori', 'Keterangan', 'Jumlah'])
  for (const item of items) {
    rows.push([item.category, item.description ?? '-', formatRupiah(item.amount)])
  }
  rows.push(['', totalLabel, formatRupiah(totalAmount)])
  rows.push([])
}

export function exportCashFlowExcel(data: CashFlowData): void {
  const rows: (string | number)[][] = []

  rows.push(['Porken - Laporan Arus Kas'])
  rows.push(['Periode:', `${formatDate(data.period.from)} - ${formatDate(data.period.to)}`])
  rows.push([])

  pushCashFlowSection(rows, 'Arus Kas Masuk', data.inflows, 'Total Kas Masuk', data.totalInflow)
  pushCashFlowSection(rows, 'Arus Kas Keluar', data.outflows, 'Total Kas Keluar', data.totalOutflow)

  rows.push(['Arus Kas Bersih', '', formatRupiah(data.netOperatingCashFlow)])

  buildWorkbook('Arus Kas', rows, 'laporan-arus-kas.xlsx')
}

// --- Generic CSV Export ---

export function exportTransactionsCSV(data: TransactionRow[], filename?: string): void {
  if (data.length === 0) return

  const headers = Object.keys(data[0])
  const headerLabels = headers.map((h) => {
    const labelMap: Record<string, string> = {
      date: 'Tanggal',
      description: 'Keterangan',
      debit: 'Debit',
      credit: 'Kredit',
      accountCode: 'Kode Akun',
      accountName: 'Nama Akun',
      amount: 'Jumlah',
      reference: 'Referensi',
    }
    return labelMap[h] ?? h
  })

  const rows: (string | number)[][] = [headerLabels]
  for (const row of data) {
    rows.push(headers.map((h) => row[h]))
  }

  const wb = XLSX.utils.book_new()
  const ws = XLSX.utils.aoa_to_sheet(rows)
  XLSX.utils.book_append_sheet(wb, ws, 'Transaksi')
  XLSX.writeFile(wb, filename ?? 'transaksi.csv')
}
