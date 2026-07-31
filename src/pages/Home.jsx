import SEO from '../components/seo/SEO'
import Hero from '../components/home/Hero'
import TrustBar from '../components/home/TrustBar'
import PracticeAreas from '../components/home/PracticeAreas'
import WhyChooseUs from '../components/home/WhyChooseUs'
import AdvocateIntro from '../components/home/AdvocateIntro'
import Process from '../components/home/Process'
import Testimonials from '../components/home/Testimonials'
import InsightsPreview from '../components/home/InsightsPreview'
import CTABanner from '../components/common/CTABanner'

export default function Home() {
  return (
    <>
      <SEO
        title="Trusted Advocates in Rungiri, Kiambu County"
        description="Wanjiru Ng'ethe & Co. Advocates offers expert legal representation in conveyancing, succession, family law, and corporate matters in Rungiri and Kiambu County, Kenya."
        path="/"
      />
      <Hero />
      <TrustBar />
      <PracticeAreas />
      <WhyChooseUs />
      <AdvocateIntro />
      <Process />
      <Testimonials />
      <InsightsPreview />
      <CTABanner />
    </>
  )
}