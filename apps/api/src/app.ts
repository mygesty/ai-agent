import { Hono } from 'hono'
import { getApiEnv, ApiEnv } from './env'
import { BizCode, buildFailure, buildSuccess, createMeta, PingRequestSchema } from '@repo/contracts'
import { zValidator } from '@hono/zod-validator'

const app = new Hono<{
  Bindings: {
    APP_ENV: ApiEnv
  }
}>()

const routes = app
  .get('/health', (c) => {
    const env = getApiEnv(c.env)

    return c.json(
      buildSuccess(
        {
          service: 'api',
          env: env.APP_ENV,
        },
        createMeta()
      )
    )
  }).post('/rpc/system/ping', zValidator('json', PingRequestSchema, (result, c) => {
    
    if (result.success) {
      return
    }

    return c.json(
      buildFailure(
        {
          code: BizCode.COMMON_INVALID_REQUEST,
          message: 'Invalid request payload',
          details: result.error.message,
        },
        createMeta()
      ),
      400
    )
  }),
  (c) => {
    const payload = c.req.valid('json')
    const env = getApiEnv(c.env)

    return c.json(
      buildSuccess(
        {
          service: 'api',
          message: `pong, ${payload.name}`,
          env: env.APP_ENV,
        },
        createMeta()
      )
    )
  }
)

export type AppType = typeof routes

export default app