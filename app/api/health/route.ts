import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    services: {
      supabase: 'connected',
      vercel: 'deployed',
      github: 'repository created',
      cost: '£0'
    }
  })
}