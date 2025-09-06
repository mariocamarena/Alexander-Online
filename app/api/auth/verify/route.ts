import { NextRequest, NextResponse } from 'next/server'
import { verifyAdminToken, getTokenFromRequest } from '@/lib/auth/jwt'

export async function GET(request: NextRequest) {
  try {
    const token = getTokenFromRequest(request)
    
    if (!token) {
      return NextResponse.json(
        { authenticated: false, error: 'No token provided' },
        { status: 401 }
      )
    }
    
    const payload = verifyAdminToken(token)
    
    if (!payload) {
      return NextResponse.json(
        { authenticated: false, error: 'Invalid token' },
        { status: 401 }
      )
    }
    
    return NextResponse.json(
      { 
        authenticated: true, 
        isAdmin: payload.isAdmin,
        expiresAt: payload.exp * 1000 // Convert to milliseconds
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Token verification error:', error)
    return NextResponse.json(
      { authenticated: false, error: 'Token verification failed' },
      { status: 500 }
    )
  }
}
