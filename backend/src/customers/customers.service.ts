import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class CustomersService {
  constructor(private prisma: PrismaService) {}

  async findAll(orgId: string) {
    return this.prisma.customer.findMany({ where: { orgId } })
  }

  async findOne(orgId: string, id: string) {
    return this.prisma.customer.findFirst({ where: { id, orgId } })
  }
}
