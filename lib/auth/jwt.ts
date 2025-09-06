import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

// Environment variables needed:
// JWT_SECRET=your_secure_jwt_secret_here
// ADMIN_PASSWORD_HASH=your_bcrypt_hashed_password_here
// JWT_EXPIRES_IN=24h
// SALT_ROUNDS=12

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-change-in-production'
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '24h'
const SALT_ROUNDS = parseInt(process.env.SALT_ROUNDS || '12')

export interface AdminTokenPayload {
  isAdmin: boolean
  exp: number
  iat: number
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

export function generateAdminToken(): string {
  const payload = {
    isAdmin: true,
  }
  
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })
}

export function verifyAdminToken(token: string): AdminTokenPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as AdminTokenPayload
    if (decoded.isAdmin) {
      return decoded
    }
    return null
  } catch (error) {
    return null
  }
}

export function getTokenFromRequest(request: Request): string | null {
  // Check Authorization header
  const authHeader = request.headers.get('authorization')
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7)
  }
  
  // Check cookies
  const cookieHeader = request.headers.get('cookie')
  if (cookieHeader) {
    const cookies = cookieHeader.split(';').reduce((acc, cookie) => {
      const [name, value] = cookie.trim().split('=')
      acc[name] = value
      return acc
    }, {} as Record<string, string>)
    
    return cookies['admin-token'] || null
  }
  
  return null
}

// Default admin password hash for "admin123" - CHANGE THIS IN PRODUCTION!
export const DEFAULT_ADMIN_PASSWORD_HASH = '$2a$12$LyK8tY4QJqFqR3Nl8HdSbO8XdFp9B1K5vXzQ2rK6sP8mNcQ4tR7Ie'

export function getAdminPasswordHash(): string {
  // Temporary hardcoded hash for PW69 to bypass environment variable issues
  const TEMP_PW69_HASH = '$2b$12$cIujOYzeYTjJeTomxucktOdx/Aw8RSkDz14etTgSkLEJqNJ9Czdyi'
  return process.env.ADMIN_PASSWORD_HASH || TEMP_PW69_HASH
}
