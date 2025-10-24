import { Controller, Get } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import * as http from 'http'
import * as https from 'https'
import * as net from 'net'

@Controller('health')
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async health() {
    const result: any = { db: null, redis: null, minio: null }

    // DB check
    try {
      await this.prisma.$queryRaw`SELECT 1`
      result.db = { status: 'ok' }
    } catch (e) {
      result.db = { status: 'error', error: (e as Error).message }
    }

    // Redis TCP check (no extra deps)
    try {
      const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379'
      // extract host and port
      const m = redisUrl.match(/^(?:redis:\/\/)?([^:\/]+)(?::(\d+))?/) || []
      const host = m[1] || 'localhost'
      const port = parseInt(m[2] || '6379', 10)
      result.redis = await new Promise((resolve) => {
        const socket = new net.Socket()
        const timeout = setTimeout(() => {
          socket.destroy()
          resolve({ status: 'error', error: 'timeout' })
        }, 2000)
        socket.once('error', (err) => {
          clearTimeout(timeout)
          const msg = err && (err.message || (err as any).code || String(err))
          resolve({ status: 'error', error: msg })
        })
        socket.connect(port, host, () => {
          clearTimeout(timeout)
          socket.end()
          resolve({ status: 'ok' })
        })
      })
    } catch (e) {
      result.redis = { status: 'error', error: (e as Error).message }
    }

    // MinIO HTTP check
    try {
      const minioBase = process.env.MINIO_URL || 'http://localhost:9000'
      // prefer ready endpoint if available
      const url = new URL('/minio/health/ready', minioBase)
      const client = url.protocol === 'https:' ? https : http
      result.minio = await new Promise((resolve) => {
        const req = client.get(url.href, (res) => {
          const ok = res.statusCode && res.statusCode >= 200 && res.statusCode < 400
          resolve({ status: ok ? 'ok' : 'error', statusCode: res.statusCode })
        })
        req.on('error', (err) => {
          const msg = err && (err.message || (err as any).code || String(err))
          resolve({ status: 'error', error: msg })
        })
        req.setTimeout(2000, () => {
          req.destroy()
          resolve({ status: 'error', error: 'timeout' })
        })
      })
    } catch (e) {
      result.minio = { status: 'error', error: (e as Error).message }
    }

    const healthy = result.db?.status === 'ok' && result.redis?.status === 'ok' && result.minio?.status === 'ok'
    return healthy ? { status: 'ok', checks: result } : { status: 'error', checks: result }
  }
}
