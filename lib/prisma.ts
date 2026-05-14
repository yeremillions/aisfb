import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

const databaseUrl = process.env.DATABASE_URL

let prismaInstance: PrismaClient

if (databaseUrl?.startsWith('prisma+postgres://')) {
  // Use the new Prisma Postgres protocol (Accelerate-compatible)
  prismaInstance = globalForPrisma.prisma ?? new PrismaClient({
    accelerateUrl: databaseUrl,
  })
} else {
  // Use standard PostgreSQL with the Prisma 7 driver adapter
  const pool = new pg.Pool({ connectionString: databaseUrl })
  const adapter = new PrismaPg(pool)
  prismaInstance = globalForPrisma.prisma ?? new PrismaClient({ adapter })
}

export const prisma = prismaInstance

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
