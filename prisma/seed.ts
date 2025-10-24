/**
 * Minimal Prisma seed example (TypeScript). Run this from a backend folder after installing @prisma/client and prisma.
 *
 * Example run:
 *   NODE_ENV=development ts-node prisma/seed.ts
 */
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const org = await prisma.organization.create({
    data: { name: 'Demo Garage' }
  })

  const branch = await prisma.branch.create({
    data: { name: 'Main Branch', orgId: org.id }
  })

  const user = await prisma.user.create({
    data: { email: 'owner@demo.com', name: 'Owner', role: 'ORG_OWNER', orgId: org.id, branchId: branch.id }
  })

  const customer = await prisma.customer.create({
    data: { name: 'Jane Smith', orgId: org.id, email: 'jane@example.com', phone: '+155555501' }
  })

  const vehicle = await prisma.vehicle.create({
    data: { orgId: org.id, customerId: customer.id, vin: 'VIN1234567890', make: 'Toyota', model: 'Corolla', year: 2018 }
  })

  console.log({ org: org.id, branch: branch.id, user: user.id, customer: customer.id, vehicle: vehicle.id })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
