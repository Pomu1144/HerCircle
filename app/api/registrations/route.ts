import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { eventRegistrationSchema } from '@/lib/validations'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { eventId, ...registrationData } = body

    if (!eventId) {
      return NextResponse.json({ error: 'Event ID is required' }, { status: 400 })
    }

    const parsed = eventRegistrationSchema.safeParse(registrationData)
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })
    }

    const event = await prisma.event.findUnique({ where: { id: eventId } })
    if (!event) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 })
    }
    if (event.status !== 'PUBLISHED') {
      return NextResponse.json({ error: 'Registration is not available for this event' }, { status: 400 })
    }

    // Check for existing registration
    const existing = await prisma.eventRegistration.findFirst({
      where: { eventId, email: parsed.data.email },
    })
    if (existing) {
      if (existing.status === 'CANCELLED') {
        const updated = await prisma.eventRegistration.update({
          where: { id: existing.id },
          data: { status: 'REGISTERED' },
        })
        return NextResponse.json({ registration: updated })
      }
      return NextResponse.json({ error: 'You are already registered for this event.' }, { status: 409 })
    }

    // Check capacity
    const isFull = event.capacity !== null && event.currentCount >= event.capacity
    const status = isFull ? 'WAITLISTED' : 'REGISTERED'

    const registration = await prisma.eventRegistration.create({
      data: { eventId, ...parsed.data, status },
    })

    if (!isFull) {
      await prisma.event.update({
        where: { id: eventId },
        data: { currentCount: { increment: 1 } },
      })
    } else {
      await prisma.event.update({
        where: { id: eventId },
        data: { waitlistCount: { increment: 1 } },
      })
    }

    return NextResponse.json({ registration, status }, { status: 201 })
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json({ error: 'Registration failed. Please try again.' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const eventId = searchParams.get('eventId')
    const page = parseInt(searchParams.get('page') ?? '1')
    const limit = parseInt(searchParams.get('limit') ?? '50')

    const where = eventId ? { eventId } : {}

    const [registrations, total] = await Promise.all([
      prisma.eventRegistration.findMany({
        where,
        include: { event: { select: { title: true } } },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.eventRegistration.count({ where }),
    ])

    return NextResponse.json({ registrations, total, page, pages: Math.ceil(total / limit) })
  } catch (error) {
    console.error('Registrations list error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
