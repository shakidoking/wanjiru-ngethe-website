import SEO from '../components/seo/SEO'
import AboutHero from '../components/about/AboutHero'
import OurStory from '../components/about/OurStory'
import CoreValues from '../components/about/CoreValues'
import AdvocateProfile from '../components/about/AdvocateProfile'
import OfficeGallery from '../components/about/OfficeGallery'
import CTABanner from '../components/common/CTABanner'

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Wanjiru Ng'ethe & Co. Advocates — a Rungiri-based law firm serving Kiambu County with integrity, diligence, and deep local expertise."
        path="/about"
      />
      <AboutHero />
      <OurStory />
      <CoreValues />
      <AdvocateProfile />
      <OfficeGallery />
      <CTABanner
        title="Have a Legal Matter to Discuss?"
        subtitle="Reach out to schedule a confidential consultation with our team."
      />
    </>
  )
}