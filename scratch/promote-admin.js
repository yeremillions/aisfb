require('dotenv').config()
const { PrismaClient } = require('@prisma/client')
const { PrismaPg } = require('@prisma/adapter-pg')
const pg = require('pg')

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  const userId = 'd1e35dd6-cdc9-4adc-bdb9-dec53af6f8d7'
  
  try {
    const user = await prisma.user.update({
      where: { id: userId },
      data: { role: 'ADMIN' }
    })
    console.log(`✅ User ${user.email} has been promoted to ADMIN.`)
  } catch (error) {
    console.error('❌ Error updating user:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

main()
