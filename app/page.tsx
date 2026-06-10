import { HeroSection } from '@/components/home/HeroSection'
import { MissionSection } from '@/components/home/MissionSection'
import { StatsSection } from '@/components/home/StatsSection'
import { EventsPreview } from '@/components/home/EventsPreview'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'
import { CTASection } from '@/components/home/CTASection'
import { NewsletterSection } from '@/components/home/NewsletterSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MissionSection />
      <StatsSection />
      <EventsPreview />
      <TestimonialsSection />
      <CTASection />
      <NewsletterSection />
    </>
  )
}
