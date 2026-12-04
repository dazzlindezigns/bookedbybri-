export const dynamic = 'force-dynamic'

import { NextResponse } from 'next/server'

export async function GET() {
  const number = process.env.TELNYX_PHONE_NUMBER || null
  const configured = !!(process.env.TELNYX_API_KEY && number)
  const sipUsername = process.env.TELNYX_SIP_USERNAME || null
  const sipPassword = process.env.TELNYX_SIP_PASSWORD || null
  const sipReady = !!(sipUsername && sipPassword)
  return NextResponse.json({ configured, number, sipReady, sipUsername, sipPassword })
}
