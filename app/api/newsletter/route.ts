import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { newsletterSchema } from '@/lib/validations'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = newsletterSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 })
    }

    const { email, firstName } = parsed.data

    const existing = await prisma.newsletterSubscriber.findUnique({ where: { email } })
    if (existing) {
      if (existing.isActive) {
        return NextResponse.json({ message: 'Already subscribed!' })
      }
      await prisma.newsletterSubscriber.update({ where: { email }, data: { isActive: true } })
      return NextResponse.json({ message: 'Resubscribed successfully!' })
    }

    await prisma.newsletterSubscriber.create({ data: { email, firstName } })
    return NextResponse.json({ message: 'Subscribed successfully!' }, { status: 201 })
  } catch (error) {
    console.error('Newsletter error:', error)
    return NextResponse.json({ error: 'Subscription failed. Please try again.' }, { status: 500 })
  }
}
