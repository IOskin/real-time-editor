import 'dotenv/config'

const getEnv = (key: string, fallback?: string): string => {
  const value = process.env[key] ?? fallback
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`)
  }
  return value
}

export const env = {
  NODE_ENV: getEnv('NODE_ENV', 'development'),
  PORT: Number(getEnv('PORT', '3000')),

  MONGODB_URI: getEnv('MONGODB_URI'),
  REDIS_URL: getEnv('REDIS_URL'),

  JWT_ACCESS_SECRET: getEnv('JWT_ACCESS_SECRET'),
  JWT_REFRESH_SECRET: getEnv('JWT_REFRESH_SECRET'),

  ACCESS_TOKEN_EXPIRES: getEnv('ACCESS_TOKEN_EXPIRES', '15m'),
  REFRESH_TOKEN_EXPIRES: getEnv('REFRESH_TOKEN_EXPIRES', '7d'),
}
