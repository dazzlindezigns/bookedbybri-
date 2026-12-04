export const dynamic = 'force-dynamic'

import { NextResponse } from 'next/server'

export async function GET() {
  const number = process.env.TELNYX_PHONE_NUMBER || null
  const configured = !!(process.env.TELNYX_API_KEY && number)
  return NextResponse.json({ configured, number })
}
