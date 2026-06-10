import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { eventSchema } from '@/lib/validations'
import { slugify } from '@/lib/utils'

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const status = searchParams.get('status')
    const category = searchParams.get('category')
    const featured = searchParams.get('featured')
    const page = parseInt(searchParams.get('page') ?? '1')
    const limit = parseInt(searchParams.get('limit') ?? '12')

    const where = {
      ...(status && { status: status as 'DRAFT' | 'PUBLISHED' | 'CANCELLED' | 'COMPLETED' }),
      ...(category && { category }),
      ...(featured === 'true' && { isFeatured: true }),
    }

    const [events, total] = await Promise.all([
      prisma.event.findMany({
        where,
        orderBy: { startDate: 'asc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.event.count({ where }),
    ])

    return NextResponse.json({ events, total, page, pages: Math.ceil(total / limit) })
  } catch (error) {
    console.error('Events list error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session || (session.user as { role?: string })?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const parsed = eventSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })
    }

    const slug = slugify(parsed.data.title) + '-' + Date.now()
    const event = await prisma.event.create({
      data: { ...parsed.data, slug, startDate: new Date(parsed.data.startDate), endDate: new Date(parsed.data.endDate) },
    })

    return NextResponse.json({ event }, { status: 201 })
  } catch (error) {
    console.error('Event create error:', error)
    return NextResponse.json({ error: 'Failed to create event' }, { status: 500 })
  }
}
