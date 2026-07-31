import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../lib/motion'
import Container from '../ui/Container'

export default function OurStory() {
  return (
    <section className="py-24 bg-ivory">
      <Container className="grid md:grid-cols-[1fr_1.3fr] gap-14 items-start">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <span className="text-forest text-xs font-semibold tracking-[0.2em] uppercase">
            Our Story
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-navy leading-tight">
            A Practice Rooted in Its Community
          </h2>
        </motion.div>

        <motion.div
          variants={fadeUp}
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="space-y-5 text-ink/70 leading-relaxed"
        >
          <p>
            Wanjiru Ng&apos;ethe & Co. Advocates opened its doors in Rungiri with a clear
            purpose: to close the gap between the legal expertise available in Nairobi&apos;s
            city center and the everyday needs of families and businesses in Kiambu County.
          </p>
          <p>
            What began as a small practice handling land and family matters has grown into a
            firm trusted across the region for conveyancing, succession, corporate, and
            litigation work — while never losing sight of the client relationships that built
            its reputation.
          </p>
          <p>
            Today, the firm is known for two things in equal measure: the quality of its legal
            work, and the clarity and warmth with which it&apos;s delivered.
          </p>
        </motion.div>
      </Container>
    </section>
  )
}