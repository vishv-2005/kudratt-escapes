import HeroSection from '@/components/sections/HeroSection'
import FeaturedTours from '@/components/sections/FeaturedTours'
import DestinationsHighlight from '@/components/sections/DestinationsHighlight'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import StatsCounter from '@/components/sections/StatsCounter'
import Testimonials from '@/components/sections/Testimonials'
import InstagramFeed from '@/components/sections/InstagramFeed'
import NewsletterSignup from '@/components/sections/NewsletterSignup'
import HowItWorks from '@/components/sections/HowItWorks'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedTours />
      <DestinationsHighlight />
      <WhyChooseUs />
      <StatsCounter />
      <HowItWorks />
      <Testimonials />
      <InstagramFeed />
      <NewsletterSignup />
    </>
  )
}
