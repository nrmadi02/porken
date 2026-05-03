import type { PrismaClient } from '../src/generated/prisma/client'

interface COAEntry {
  code: string
  name: string
  type: 'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE'
  description: string
}

const DEFAULT_COA: COAEntry[] = [
  // ASSET (Aset)
  { code: '1-1000', name: 'Kas', type: 'ASSET', description: 'Kas di tangan' },
  { code: '1-1100', name: 'Bank BCA', type: 'ASSET', description: 'Rekening Bank BCA' },
  { code: '1-1200', name: 'Bank Mandiri', type: 'ASSET', description: 'Rekening Bank Mandiri' },
  { code: '1-2000', name: 'Piutang Usaha', type: 'ASSET', description: 'Piutang dari pelanggan' },

  // LIABILITY (Kewajiban)
  { code: '2-1000', name: 'Utang Usaha', type: 'LIABILITY', description: 'Utang ke pemasok' },
  { code: '2-2000', name: 'Utang Gaji', type: 'LIABILITY', description: 'Gaji yang belum dibayar' },

  // EQUITY (Ekuitas)
  {
    code: '3-1000',
    name: 'Modal Disetor',
    type: 'EQUITY',
    description: 'Modal yang disetor oleh pemilik',
  },
  {
    code: '3-2000',
    name: 'Laba Ditahan',
    type: 'EQUITY',
    description: 'Laba yang belum dibagikan',
  },

  // REVENUE (Pendapatan)
  {
    code: '4-1000',
    name: 'Pendapatan Penjualan',
    type: 'REVENUE',
    description: 'Pendapatan dari penjualan produk',
  },
  {
    code: '4-2000',
    name: 'Pendapatan Jasa',
    type: 'REVENUE',
    description: 'Pendapatan dari jasa layanan',
  },

  // EXPENSE (Beban)
  { code: '5-1000', name: 'Beban Gaji', type: 'EXPENSE', description: 'Gaji karyawan' },
  { code: '5-2000', name: 'Beban Sewa', type: 'EXPENSE', description: 'Sewa tempat usaha' },
  { code: '5-3000', name: 'Beban Listrik', type: 'EXPENSE', description: 'Biaya listrik' },
  { code: '5-4000', name: 'Beban ATK', type: 'EXPENSE', description: 'Alat tulis kantor' },
]

export async function seedCOA(userId: string, db: PrismaClient): Promise<void> {
  const existing = await db.ledgerAccount.count({
    where: { userId },
  })

  if (existing > 0) {
    console.info('Seeder COA: Akun sudah ada untuk user, skipping.')
    return
  }

  await db.ledgerAccount.createMany({
    data: DEFAULT_COA.map((entry) => ({
      code: entry.code,
      name: entry.name,
      type: entry.type,
      description: entry.description,
      isSystem: true,
      userId,
    })),
    skipDuplicates: true,
  })

  console.info(`Seeder COA: ${DEFAULT_COA.length} akun default berhasil dibuat.`)
}
