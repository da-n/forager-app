import { Hono } from 'hono'
import type { HealthResponse } from '../shared/api.ts'

export const app = new Hono()

app.get('/api/health', (c) => c.json<HealthResponse>({ status: 'ok' }))
