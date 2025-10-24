import { Controller, Get, Param, Req } from '@nestjs/common'
import { CustomersService } from './customers.service'

@Controller('api/customers')
export class CustomersController {
  constructor(private service: CustomersService) {}

  @Get()
  async list(@Req() req: any) {
    const orgId = req.headers['x-org-id'] || req.user?.orgId
    return this.service.findAll(orgId)
  }

  @Get(':id')
  async get(@Req() req: any, @Param('id') id: string) {
    const orgId = req.headers['x-org-id'] || req.user?.orgId
    return this.service.findOne(orgId, id)
  }
}
