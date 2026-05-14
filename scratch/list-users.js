require('dotenv').config()
const { PrismaClient } = require('@prisma/client')
const { PrismaPg } = require('@prisma/adapter-pg')
const pg = require('pg')

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  try {
    const users = await prisma.user.findMany()
    console.log('--- Current Users ---')
    users.forEach(u => console.log(`${u.id} | ${u.email} | ${u.role}`))
    console.log('---------------------')
  } catch (error) {
    console.error('❌ Error fetching users:', error.message)
  } finally {
    await prisma.$disconnect()
  }
}

main()
