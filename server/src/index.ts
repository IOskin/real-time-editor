import Fastify from 'fastify'
import { connectDB } from './config/db'
import { redis } from './config/redis'
import { env } from './config/env'
import corsPlugin from './plugins/cors'
import cookiePlugin from './plugins/cookie'
import jwtPlugin from './plugins/jwt'

const fastify = Fastify({ logger: true })

const start = async () => {
  try {
    await connectDB()
    await redis.connect()

    await fastify.register(corsPlugin)
    await fastify.register(cookiePlugin)
    await fastify.register(jwtPlugin)

    await fastify.listen({ port: env.PORT })
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

start()
