import { Module } from '@nestjs/common'
import { PrismaModule } from './prisma/prisma.module'
import { CustomersModule } from './customers/customers.module'
import { VehiclesModule } from './vehicles/vehicles.module'
import { HealthModule } from './health/health.module'

@Module({
  imports: [PrismaModule, CustomersModule, VehiclesModule, HealthModule],
})
export class AppModule {}
