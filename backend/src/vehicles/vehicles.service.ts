import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class VehiclesService {
  constructor(private prisma: PrismaService) {}

  async findAll(orgId: string) {
    return this.prisma.vehicle.findMany({ where: { orgId } })
  }

  async findOne(orgId: string, id: string) {
    return this.prisma.vehicle.findFirst({ where: { id, orgId } })
  }
}
