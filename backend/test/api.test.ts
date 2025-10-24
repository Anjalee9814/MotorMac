import http from 'http'

const BASE = process.env.BASE_URL || 'http://localhost:4000'

function request(path: string, timeout = 5000) {
  return new Promise<{ status: number; body: string }>((resolve, reject) => {
    const url = new URL(path, BASE)
    const client = url.protocol === 'https:' ? require('https') : require('http')
    const req = client.get(url.href, (res: any) => {
      let data = ''
      res.on('data', (c: any) => (data += c))
      res.on('end', () => resolve({ status: res.statusCode, body: data }))
    })
    req.on('error', (err: any) => reject(err))
    req.setTimeout(timeout, () => {
      req.destroy()
      reject(new Error('timeout'))
    })
  })
}

describe('integration: backend endpoints', () => {
  jest.setTimeout(20000)

  test('/api/customers returns 200 and an array', async () => {
    const r = await request('/api/customers')
    expect(r.status).toBe(200)
    const parsed = JSON.parse(r.body)
    expect(Array.isArray(parsed)).toBe(true)
  })

  test('/health returns ok structure', async () => {
    const r = await request('/health')
    expect(r.status).toBe(200)
    const parsed = JSON.parse(r.body)
    expect(parsed).toHaveProperty('status')
    expect(parsed).toHaveProperty('checks')
  })
})
