import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { AssetFormData } from '@/types'
import { getUserFromStackAuth } from '@/lib/stackAuth'

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromStackAuth(request)

    const assets = await prisma.asset.findMany({
      where: { tenantId: user.tenantId },
      include: {
        tenant: true,
        monitoringConfig: true,
        healthChecks: {
          orderBy: { checkedAt: 'desc' },
          take: 1
        }
      },
      orderBy: { createdAt: 'desc' }
    })
    console.log('Assets:', assets)
    return NextResponse.json({
      success: true,
      data: assets
    })

  } catch (error) {
    console.error('Get assets error:', error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to fetch assets' },
      { status: 401 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromStackAuth(request)
    const assetData: AssetFormData = await request.json()

    const { name, type, url, description, metadata } = assetData

    if (!name || !type || !url) {
      return NextResponse.json(
        { success: false, error: 'Name, type, and URL are required' },
        { status: 400 }
      )
    }
    if (!user.tenantId) {
      console.log("Tenant ID is not valid", user.tenantId)
      throw new Error("Tenant Id is required")
    }
    console.log("Tenant ID: ", user.tenantId)
    const asset = await prisma.asset.create({
      data: {
        name,
        type: type as any,
        url,
        description,
        metadata: metadata || {},
        tenantId: user.tenantId
      },
      include: {
        tenant: true
      }
    })

    return NextResponse.json({
      success: true,
      data: asset
    })

  } catch (error) {
    console.error('Create asset error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create asset' },
      { status: 500 }
    )
  }
}
