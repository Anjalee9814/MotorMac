// Minimal JS seed script using CommonJS so it can run with `node`.
const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  // idempotent upsert-style seed
  let org = await prisma.organization.findFirst({ where: { name: 'Demo Garage' } })
  if (!org) {
    org = await prisma.organization.create({ data: { name: 'Demo Garage' } })
  }

  let branch = await prisma.branch.findFirst({ where: { name: 'Main Branch', orgId: org.id } })
  if (!branch) {
    branch = await prisma.branch.create({ data: { name: 'Main Branch', orgId: org.id } })
  }

  let user = await prisma.user.findUnique({ where: { email: 'owner@demo.com' } }).catch(() => null)
  if (!user) {
    user = await prisma.user.create({ data: { email: 'owner@demo.com', name: 'Owner', role: 'ORG_OWNER', orgId: org.id, branchId: branch.id, password: 'changeme' } })
  }

  let customer = await prisma.customer.findFirst({ where: { email: 'jane@example.com', orgId: org.id } })
  if (!customer) {
    customer = await prisma.customer.create({ data: { name: 'Jane Smith', orgId: org.id, type: 'individual', email: 'jane@example.com', phone: '+155555501' } })
  }

  let vehicle = await prisma.vehicle.findFirst({ where: { vin: 'VIN1234567890', orgId: org.id } })
  if (!vehicle) {
    vehicle = await prisma.vehicle.create({ data: { orgId: org.id, customerId: customer.id, vin: 'VIN1234567890', make: 'Toyota', model: 'Corolla', year: 2018 } })
  }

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
