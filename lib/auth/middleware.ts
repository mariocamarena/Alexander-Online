import { NextRequest, NextResponse } from 'next/server'
import { verifyAdminToken, getTokenFromRequest } from './jwt'

export async function requireAdminAuth(request: NextRequest): Promise<NextResponse | null> {
  try {
    const token = getTokenFromRequest(request)
    
    if (!token) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }
    
    const payload = verifyAdminToken(token)
    
    if (!payload || !payload.isAdmin) {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      )
    }
    
    // Authentication successful
    return null
  } catch (error) {
    console.error('Admin auth middleware error:', error)
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 401 }
    )
  }
}

export function withAdminAuth(handler: (request: NextRequest) => Promise<NextResponse>) {
  return async (request: NextRequest): Promise<NextResponse> => {
    const authResult = await requireAdminAuth(request)
    if (authResult) {
      return authResult
    }
    
    return handler(request)
  }
}
