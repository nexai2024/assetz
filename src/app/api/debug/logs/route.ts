import { NextRequest, NextResponse } from 'next/server'
import { errorLogger } from '@/lib/errorLogger'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '100')
    const level = searchParams.get('level') as any
    const source = searchParams.get('source') as any
    const resolved = searchParams.get('resolved')
    const startDate = searchParams.get('startDate') ? new Date(searchParams.get('startDate')!) : undefined
    const endDate = searchParams.get('endDate') ? new Date(searchParams.get('endDate')!) : undefined

    const filters = {
      level,
      source,
      resolved: resolved === 'true' ? true : resolved === 'false' ? false : undefined,
      startDate,
      endDate
    }

    const [errorLogs, apiCalls, clientErrors, metrics] = await Promise.all([
      errorLogger.getErrorLogs(limit, filters),
      errorLogger.getApiCalls(limit),
      errorLogger.getClientErrors(limit),
      Promise.resolve(errorLogger.getSystemMetrics())
    ])

    return NextResponse.json({
      success: true,
      data: {
        errorLogs,
        apiCalls,
        clientErrors,
        metrics
      }
    })

  } catch (error) {
    console.error('Debug logs API error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch debug logs' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { action, errorId } = await request.json()

    if (action === 'resolve' && errorId) {
      const success = errorLogger.resolveError(errorId, 'admin')
      return NextResponse.json({
        success,
        message: success ? 'Error resolved' : 'Error not found'
      })
    }

    if (action === 'resolve_client' && errorId) {
      const success = errorLogger.resolveClientError(errorId)
      return NextResponse.json({
        success,
        message: success ? 'Client error resolved' : 'Client error not found'
      })
    }

    return NextResponse.json(
      { success: false, error: 'Invalid action' },
      { status: 400 }
    )

  } catch (error) {
    console.error('Debug logs API error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process request' },
      { status: 500 }
    )
  }
}
