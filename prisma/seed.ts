import 'dotenv/config'
import { PrismaPg } from '@prisma/adapter-pg'
import { betterAuth } from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import { PrismaClient } from '../src/generated/prisma/client'

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL ?? '',
})

const db = new PrismaClient({ adapter })

const auth = betterAuth({
  database: prismaAdapter(db, {
    provider: 'postgresql',
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [],
})

async function main() {
  const email = 'user@user.com'
  const password = 'password'
  const name = 'User Demo'

  try {
    const result = await auth.api.signUpEmail({
      body: {
        email,
        password,
        name,
      },
    })

    console.info('Seeder: User created successfully')
    console.info('  Email:', email)
    console.info('  Name:', result.user.name)
    console.info('  ID:', result.user.id)
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    if (
      message.includes('already') ||
      message.includes('unique') ||
      message.includes('duplicate')
    ) {
      console.info('Seeder: User already exists, skipping.')
      console.info('  Email:', email)
    } else {
      console.error('Seeder error:', message)
      process.exit(1)
    }
  } finally {
    await db.$disconnect()
  }
}

main()
