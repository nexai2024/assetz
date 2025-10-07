import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { AssetFormData } from '@/types'
import { getUserFromStackAuth } from '@/lib/stackAuth'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getUserFromStackAuth(request)
    const { id } = params

    const asset = await prisma.asset.findFirst({
      where: { 
        id,
        tenantId: user.tenantId 
      },
      include: {
        tenant: true,
        monitoringConfig: true,
        healthChecks: {
          orderBy: { checkedAt: 'desc' },
          take: 10
        },
        notes: {
          orderBy: { createdAt: 'desc' }
        }
      }
    })

    if (!asset) {
      return NextResponse.json(
        { success: false, error: 'Asset not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: asset
    })

  } catch (error) {
    console.error('Get asset error:', error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to fetch asset' },
      { status: 401 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getUserFromStackAuth(request)
    const { id } = params
    const assetData: AssetFormData = await request.json()

    const { name, type, url, description, metadata } = assetData

    const asset = await prisma.asset.findFirst({
      where: { 
        id,
        tenantId: user.tenantId 
      }
    })

    if (!asset) {
      return NextResponse.json(
        { success: false, error: 'Asset not found' },
        { status: 404 }
      )
    }

    const updatedAsset = await prisma.asset.update({
      where: { id },
      data: {
        name,
        type: type as any,
        url,
        description,
        metadata: metadata || {}
      },
      include: {
        tenant: true
      }
    })

    return NextResponse.json({
      success: true,
      data: updatedAsset
    })

  } catch (error) {
    console.error('Update asset error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update asset' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getUserFromStackAuth(request)
    const { id } = params

    const asset = await prisma.asset.findFirst({
      where: { 
        id,
        tenantId: user.tenantId 
      }
    })

    if (!asset) {
      return NextResponse.json(
        { success: false, error: 'Asset not found' },
        { status: 404 }
      )
    }

    await prisma.asset.delete({
      where: { id }
    })

    return NextResponse.json({
      success: true,
      message: 'Asset deleted successfully'
    })

  } catch (error) {
    console.error('Delete asset error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete asset' },
      { status: 500 }
    )
  }
}
