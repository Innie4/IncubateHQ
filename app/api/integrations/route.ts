import { NextRequest, NextResponse } from 'next/server'

// Integration API endpoints for third-party services
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const type = searchParams.get('type')

  // Mock integration data
  const integrations = [
    {
      id: 'salesforce',
      name: 'Salesforce',
      type: 'crm',
      status: 'connected',
      lastSync: new Date().toISOString(),
    },
    {
      id: 'hubspot',
      name: 'HubSpot',
      type: 'crm',
      status: 'connected',
      lastSync: new Date().toISOString(),
    },
    {
      id: 'quickbooks',
      name: 'QuickBooks',
      type: 'financial',
      status: 'connected',
      lastSync: new Date().toISOString(),
    },
  ]

  const filtered = type
    ? integrations.filter((int) => int.type === type)
    : integrations

  return NextResponse.json({ integrations: filtered })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { integrationId, apiKey, apiSecret, companyId } = body

    // In production, validate and store integration credentials securely
    // This is a mock implementation
    return NextResponse.json({
      success: true,
      message: `Integration ${integrationId} connected successfully`,
      integrationId,
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to connect integration' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const integrationId = searchParams.get('id')

  if (!integrationId) {
    return NextResponse.json(
      { error: 'Integration ID required' },
      { status: 400 }
    )
  }

  // In production, disconnect the integration
  return NextResponse.json({
    success: true,
    message: `Integration ${integrationId} disconnected`,
  })
}

