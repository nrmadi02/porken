import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'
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

// --- Shared helpers ---

const INDIGO: [number, number, number] = [99, 102, 241]
const STRIPED: [number, number, number] = [245, 245, 245]

function getLastY(doc: jsPDF, fallback: number): number {
  return (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? fallback
}

function addHeader(doc: jsPDF, title: string, subtitle: string): void {
  doc.setFontSize(18)
  doc.text('Porken', 14, 20)

  doc.setFontSize(14)
  doc.text(title, 14, 30)

  doc.setFontSize(10)
  doc.setTextColor(100)
  doc.text(subtitle, 14, 38)
  doc.setTextColor(0)
}

function accountRows(items: AccountLine[]): string[][] {
  return items.map((item) => [item.code, item.name, formatRupiah(item.amount)])
}

// --- Profit & Loss PDF ---

export function exportProfitLossPDF(data: ProfitLossData): void {
  const doc = new jsPDF()
  const periodLabel = `Periode: ${formatDate(data.period.from)} - ${formatDate(data.period.to)}`

  addHeader(doc, 'Laporan Laba/Rugi', periodLabel)

  doc.setFontSize(12)
  doc.text('Pendapatan', 14, 48)
  autoTable(doc, {
    startY: 52,
    styles: { fontSize: 10, cellPadding: 4 },
    headStyles: { fillColor: INDIGO, textColor: 255 },
    alternateRowStyles: { fillColor: STRIPED },
    head: [['Kode', 'Nama Akun', 'Jumlah']],
    body: accountRows(data.revenue),
    foot: [['', 'Total Pendapatan', formatRupiah(data.totalRevenue)]],
    footStyles: { fillColor: INDIGO, textColor: 255, fontStyle: 'bold' },
  })

  const expenseStartY = getLastY(doc, 120)
  doc.setFontSize(12)
  doc.text('Beban', 14, expenseStartY + 14)
  autoTable(doc, {
    startY: expenseStartY + 18,
    styles: { fontSize: 10, cellPadding: 4 },
    headStyles: { fillColor: INDIGO, textColor: 255 },
    alternateRowStyles: { fillColor: STRIPED },
    head: [['Kode', 'Nama Akun', 'Jumlah']],
    body: accountRows(data.expenses),
    foot: [['', 'Total Beban', formatRupiah(data.totalExpenses)]],
    footStyles: { fillColor: INDIGO, textColor: 255, fontStyle: 'bold' },
  })

  const summaryY = getLastY(doc, 180)
  doc.setFontSize(12)
  doc.setFont('helvetica', 'bold')
  doc.text(`Laba/Rugi Bersih: ${formatRupiah(data.netIncome)}`, 14, summaryY + 16)

  doc.save('laporan-laba-rugi.pdf')
}

// --- Balance Sheet PDF ---

export function exportBalanceSheetPDF(data: BalanceSheetData): void {
  const doc = new jsPDF()
  const dateLabel = `Per Tanggal: ${formatDate(data.asOfDate)}`

  addHeader(doc, 'Neraca', dateLabel)

  doc.setFontSize(12)
  doc.text('Aset', 14, 48)
  autoTable(doc, {
    startY: 52,
    styles: { fontSize: 10, cellPadding: 4 },
    headStyles: { fillColor: INDIGO, textColor: 255 },
    alternateRowStyles: { fillColor: STRIPED },
    head: [['Kode', 'Nama Akun', 'Jumlah']],
    body: accountRows(data.assets),
    foot: [['', 'Total Aset', formatRupiah(data.totalAssets)]],
    footStyles: { fillColor: INDIGO, textColor: 255, fontStyle: 'bold' },
  })

  const liabilitiesY = getLastY(doc, 120)
  doc.setFontSize(12)
  doc.text('Kewajiban', 14, liabilitiesY + 14)
  autoTable(doc, {
    startY: liabilitiesY + 18,
    styles: { fontSize: 10, cellPadding: 4 },
    headStyles: { fillColor: INDIGO, textColor: 255 },
    alternateRowStyles: { fillColor: STRIPED },
    head: [['Kode', 'Nama Akun', 'Jumlah']],
    body: accountRows(data.liabilities),
    foot: [['', 'Total Kewajiban', formatRupiah(data.totalLiabilities)]],
    footStyles: { fillColor: INDIGO, textColor: 255, fontStyle: 'bold' },
  })

  const equityY = getLastY(doc, 180)
  doc.setFontSize(12)
  doc.text('Modal', 14, equityY + 14)
  autoTable(doc, {
    startY: equityY + 18,
    styles: { fontSize: 10, cellPadding: 4 },
    headStyles: { fillColor: INDIGO, textColor: 255 },
    alternateRowStyles: { fillColor: STRIPED },
    head: [['Kode', 'Nama Akun', 'Jumlah']],
    body: accountRows(data.equity),
    foot: [['', 'Total Modal', formatRupiah(data.totalEquity)]],
    footStyles: { fillColor: INDIGO, textColor: 255, fontStyle: 'bold' },
  })

  const balanceY = getLastY(doc, 240)
  doc.setFontSize(11)
  doc.setFont('helvetica', 'bold')
  const balanceStatus = data.isBalanced ? 'SEIMBANG' : 'TIDAK SEIMBANG'
  doc.text(`Neraca: ${balanceStatus}`, 14, balanceY + 16)
  doc.setFont('helvetica', 'normal')
  doc.text(
    `Kewajiban + Modal: ${formatRupiah(data.totalLiabilities + data.totalEquity)}`,
    14,
    balanceY + 26,
  )

  doc.save('neraca.pdf')
}

// --- Cash Flow PDF ---

function cashFlowRows(items: CashFlowItem[]): string[][] {
  return items.map((item) => [item.category, item.description ?? '-', formatRupiah(item.amount)])
}

export function exportCashFlowPDF(data: CashFlowData): void {
  const doc = new jsPDF()
  const periodLabel = `Periode: ${formatDate(data.period.from)} - ${formatDate(data.period.to)}`

  addHeader(doc, 'Laporan Arus Kas', periodLabel)

  doc.setFontSize(12)
  doc.text('Arus Kas Masuk', 14, 48)
  autoTable(doc, {
    startY: 52,
    styles: { fontSize: 10, cellPadding: 4 },
    headStyles: { fillColor: INDIGO, textColor: 255 },
    alternateRowStyles: { fillColor: STRIPED },
    head: [['Kategori', 'Keterangan', 'Jumlah']],
    body: cashFlowRows(data.inflows),
    foot: [['', 'Total Kas Masuk', formatRupiah(data.totalInflow)]],
    footStyles: { fillColor: INDIGO, textColor: 255, fontStyle: 'bold' },
  })

  const outflowY = getLastY(doc, 120)
  doc.setFontSize(12)
  doc.text('Arus Kas Keluar', 14, outflowY + 14)
  autoTable(doc, {
    startY: outflowY + 18,
    styles: { fontSize: 10, cellPadding: 4 },
    headStyles: { fillColor: INDIGO, textColor: 255 },
    alternateRowStyles: { fillColor: STRIPED },
    head: [['Kategori', 'Keterangan', 'Jumlah']],
    body: cashFlowRows(data.outflows),
    foot: [['', 'Total Kas Keluar', formatRupiah(data.totalOutflow)]],
    footStyles: { fillColor: INDIGO, textColor: 255, fontStyle: 'bold' },
  })

  const summaryY = getLastY(doc, 180)
  doc.setFontSize(12)
  doc.setFont('helvetica', 'bold')
  doc.text(`Arus Kas Bersih: ${formatRupiah(data.netOperatingCashFlow)}`, 14, summaryY + 16)

  doc.save('laporan-arus-kas.pdf')
}

export type { ProfitLossData, BalanceSheetData, CashFlowData }
