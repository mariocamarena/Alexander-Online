import { NextRequest, NextResponse } from 'next/server'
import { verifyPassword, generateAdminToken, getAdminPasswordHash } from '@/lib/auth/jwt'

// Rate limiting store (in production, use Redis or a proper store)
const loginAttempts = new Map<string, { count: number; lastAttempt: number }>()

function getClientIP(request: NextRequest): string {
  return request.headers.get('x-forwarded-for') || 
         request.headers.get('x-real-ip') || 
         'unknown'
}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const attempts = loginAttempts.get(ip)
  
  if (!attempts) {
    return false
  }
  
  // Reset after 15 minutes
  const windowMs = 15 * 60 * 1000
  if (now - attempts.lastAttempt > windowMs) {
    loginAttempts.delete(ip)
    return false
  }
  
  return attempts.count >= 5
}

function recordLoginAttempt(ip: string): void {
  const now = Date.now()
  const attempts = loginAttempts.get(ip) || { count: 0, lastAttempt: now }
  
  attempts.count += 1
  attempts.lastAttempt = now
  loginAttempts.set(ip, attempts)
}

function clearLoginAttempts(ip: string): void {
  loginAttempts.delete(ip)
}

export async function POST(request: NextRequest) {
  try {
    const clientIP = getClientIP(request)
    
    // Check rate limiting
    if (isRateLimited(clientIP)) {
      return NextResponse.json(
        { error: 'Too many login attempts. Please try again in 15 minutes.' },
        { status: 429 }
      )
    }
    
    const body = await request.json()
    const { password } = body
    
    if (!password || typeof password !== 'string') {
      recordLoginAttempt(clientIP)
      return NextResponse.json(
        { error: 'Password is required' },
        { status: 400 }
      )
    }
    
    // Verify password against stored hash
    const adminPasswordHash = getAdminPasswordHash()
    const isValid = await verifyPassword(password, adminPasswordHash)
    
    if (!isValid) {
      recordLoginAttempt(clientIP)
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }
    
    // Clear login attempts on successful login
    clearLoginAttempts(clientIP)
    
    // Generate JWT token
    const token = generateAdminToken()
    
    // Create response with secure cookie
    const response = NextResponse.json(
      { success: true, message: 'Login successful' },
      { status: 200 }
    )
    
    // Set secure httpOnly cookie
    response.cookies.set('admin-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60, // 24 hours
      path: '/',
    })
    
    return response
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
