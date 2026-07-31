import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import SEO from '../components/seo/SEO'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import Seal from '../components/ui/Seal'
import { contact } from "../data/contact";

export default function ComingSoon({ label = 'This Page' }) {
  return (
    <>
      <SEO
        title={`${label} — Coming Soon`}
        description="This page is currently being built by Wanjiru Ng'ethe & Co. Advocates."
        path="/"
      />
      <section className="bg-navy min-h-[70vh] flex items-center py-24">
        <Container className="text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Seal size={56} className="text-gold mx-auto mb-6" />
            <span className="text-gold text-xs font-semibold tracking-[0.25em] uppercase">
              Under Construction
            </span>
            <h1 className="mt-5 font-display text-3xl md:text-4xl font-semibold text-white">
              {label} Is Coming Soon
            </h1>
            <p className="mt-4 text-white/70 max-w-md mx-auto leading-relaxed">
              We&apos;re putting the finishing touches on this page. In the meantime, feel free
              to explore the rest of the site or reach out directly.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <NavLink to="/">
                <Button variant="primary">Back to Home</Button>
              </NavLink>
              <Button as="a" href={`tel:${contact.phonePrimaryTel}`} variant="ghost">
                Call Now
              </Button>
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  )
}