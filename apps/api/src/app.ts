import { Hono } from 'hono'
import { getApiEnv, ApiEnv } from './env'
import { BizCode, buildFailure, buildSuccess, createMeta, PingRequestSchema } from '@repo/contracts'
import { validator } from 'hono/validator'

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
  }).post('/rpc/system/ping', validator('json', (value, c) => {
    const parsed = PingRequestSchema.safeParse(value)
    
    if (!parsed.success) {
      return c.json(
        buildFailure(
          {
            code: BizCode.COMMON_INVALID_REQUEST,
            message: 'Invalid request payload',
            details: parsed.error.flatten(),
          },
          createMeta()
        ),
        400
      )
    }

    return parsed.data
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