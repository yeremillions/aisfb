import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg'
import 'dotenv/config'

const databaseUrl = process.env.DATABASE_URL
const pool = new pg.Pool({ connectionString: databaseUrl })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log("Adding missing columns to Course table...")
  try {
    // Check if Course table exists first
    await prisma.$executeRawUnsafe(`ALTER TABLE "Course" ADD COLUMN IF NOT EXISTS "isFlagship" BOOLEAN DEFAULT false;`)
    await prisma.$executeRawUnsafe(`ALTER TABLE "Course" ADD COLUMN IF NOT EXISTS "upsellIds" TEXT[] DEFAULT ARRAY[]::TEXT[];`)
    await prisma.$executeRawUnsafe(`ALTER TABLE "Course" ADD COLUMN IF NOT EXISTS "downsellIds" TEXT[] DEFAULT ARRAY[]::TEXT[];`)
    console.log("Columns added successfully!")
  } catch (error) {
    console.error("Error adding columns:", error)
  } finally {
    await prisma.$disconnect()
  }
}

main()
