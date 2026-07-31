import { motion } from 'framer-motion'
import Container from '../ui/Container'

export default function AboutHero() {
  return (
    <section className="bg-navy pt-16 pb-20 md:pt-20 md:pb-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="text-gold text-xs font-semibold tracking-[0.25em] uppercase">
            About the Firm
          </span>
          <h1 className="mt-5 font-display text-4xl md:text-5xl font-semibold text-white leading-tight">
            Built on Trust, Diligence, and Local Roots
          </h1>
          <p className="mt-6 text-white/70 text-lg leading-relaxed">
            Wanjiru Ng&apos;ethe & Co. Advocates was founded to give the Rungiri and Kiambu
            County community access to the same caliber of legal counsel found in Nairobi&apos;s
            largest firms — without losing the personal attention every client deserves.
          </p>
        </motion.div>
      </Container>
    </section>
  )
}