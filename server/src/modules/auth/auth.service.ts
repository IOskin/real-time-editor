import bcrypt from 'bcrypt'
import { User } from './auth.model'
import type { FastifyInstance } from 'fastify'

const SALT_ROUNDS = 10

export class AuthService {
  constructor(private fastify: FastifyInstance) { }

  async register(username: string, email: string, password: string) {
    const existing = await User.findOne({ $or: [{ email }, { username }] })
    if (existing) {
      throw new Error('User with this email or username already exists')
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS)
    const user = await User.create({ username, email, password: hashedPassword })

    return { id: user._id, username: user.username, email: user.email }
  }

  async login(email: string, password: string) {
    const user = await User.findOne({ email })
    if (!user) {
      throw new Error('Invalid credentials')
    }

    const isValid = await bcrypt.compare(password, user.password)
    if (!isValid) {
      throw new Error('Invalid credentials')
    }

    const accessToken = this.fastify.jwt.sign(
      { id: user._id, username: user.username },
      { expiresIn: '15m' }
    )

    const refreshToken = this.fastify.jwt.sign(
      { id: user._id },
      { expiresIn: '7d' }
    )

    return { accessToken, refreshToken, user: { id: user._id, username: user.username, email: user.email } }
  }
}
