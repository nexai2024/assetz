import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create default tenant
  const tenant = await prisma.tenant.create({
    data: {
      id: 'tenant_1',
      name: 'Acme Corporation',
      domain: 'acme.com',
      status: 'ACTIVE',
      settings: {
        maxAssets: 100,
        maxUsers: 10,
        features: ['monitoring', 'api_access', 'advanced_analytics']
      }
    }
  })

  // Create admin user
  const hashedPassword = await bcrypt.hash('password', 12)
  const user = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      name: 'John Doe',
      password: hashedPassword,
      role: 'ADMIN',
      tenantId: tenant.id
    }
  })

  // Create subscription
  const subscription = await prisma.subscription.create({
    data: {
      tenantId: tenant.id,
      plan: 'PRO',
      status: 'ACTIVE',
      billingCycle: 'MONTHLY',
      amount: 99.99,
      currency: 'USD',
      usage: {
        assets: 45,
        apiCalls: 8750,
        storage: 2.3
      },
      limits: {
        assets: 100,
        apiCalls: 10000,
        storage: 5
      },
      currentPeriodStart: new Date(),
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days from now
    }
  })

  // Create sample assets
  const assets = await Promise.all([
    prisma.asset.create({
      data: {
        name: 'acme.com',
        type: 'DOMAIN',
        url: 'https://acme.com',
        status: 'ACTIVE',
        tenantId: tenant.id,
        metadata: {
          registrar: 'GoDaddy',
          expiresAt: new Date('2025-12-01'),
          dnsSec: true
        }
      }
    }),
    prisma.asset.create({
      data: {
        name: 'Main Website',
        type: 'WEBSITE',
        url: 'https://acme.com',
        status: 'ACTIVE',
        tenantId: tenant.id,
        metadata: {
          platform: 'WordPress',
          version: '6.4.2',
          sslExpiry: new Date('2024-12-01')
        }
      }
    }),
    prisma.asset.create({
      data: {
        name: 'API Subdomain',
        type: 'SUBDOMAIN',
        url: 'https://api.acme.com',
        status: 'ACTIVE',
        tenantId: tenant.id,
        metadata: {
          purpose: 'REST API',
          version: 'v2'
        }
      }
    }),
    prisma.asset.create({
      data: {
        name: 'Payment Webhook',
        type: 'WEBHOOK',
        url: 'https://api.acme.com/webhooks/payment',
        status: 'ACTIVE',
        tenantId: tenant.id,
        metadata: {
          provider: 'Stripe',
          events: ['payment.succeeded', 'payment.failed']
        }
      }
    }),
    prisma.asset.create({
      data: {
        name: 'Google Workspace',
        type: 'SAAS',
        url: 'https://workspace.google.com',
        status: 'ACTIVE',
        tenantId: tenant.id,
        metadata: {
          users: 25,
          storage: '2TB',
          plan: 'Business Standard'
        }
      }
    })
  ])

  // Create monitoring configs for assets
  for (const asset of assets) {
    await prisma.monitoringConfig.create({
      data: {
        assetId: asset.id,
        isEnabled: true,
        checkInterval: 300, // 5 minutes
        timeout: 30,
        retryCount: 3,
        expectedStatus: 200,
        checkSsl: true,
        checkDns: true,
        alertThresholds: {
          responseTime: 2000,
          uptime: 95
        }
      }
    })

    // Create some sample health checks
    for (let i = 0; i < 5; i++) {
      await prisma.healthCheck.create({
        data: {
          assetId: asset.id,
          status: 'SUCCESS',
          responseTime: Math.floor(Math.random() * 200) + 50,
          statusCode: 200,
          checkedAt: new Date(Date.now() - i * 5 * 60 * 1000) // Every 5 minutes back
        }
      })
    }
  }

  // Create asset links
  await prisma.assetLink.create({
    data: {
      sourceAssetId: assets[0].id, // domain
      targetAssetId: assets[1].id, // website
      type: 'PARENT_CHILD'
    }
  })

  await prisma.assetLink.create({
    data: {
      sourceAssetId: assets[0].id, // domain
      targetAssetId: assets[2].id, // subdomain
      type: 'PARENT_CHILD'
    }
  })

  // Create API key
  await prisma.apiKey.create({
    data: {
      name: 'Production API Key',
      key: 'sk_live_1234567890abcdef',
      permissions: ['read:assets', 'write:assets', 'read:monitoring'],
      status: 'ACTIVE',
      tenantId: tenant.id,
      userId: user.id
    }
  })

  // Create system configs
  await prisma.systemConfig.createMany({
    data: [
      {
        key: 'app.name',
        value: 'AssetHub',
        category: 'application'
      },
      {
        key: 'app.version',
        value: '1.0.0',
        category: 'application'
      },
      {
        key: 'monitoring.default_interval',
        value: 300,
        category: 'monitoring'
      },
      {
        key: 'alerts.email_enabled',
        value: true,
        category: 'alerts'
      }
    ]
  })

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })