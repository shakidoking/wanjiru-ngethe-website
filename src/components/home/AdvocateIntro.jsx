import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../lib/motion'
import Container from '../ui/Container'
import Button from '../ui/Button'

export default function AdvocateIntro() {
  return (
    <section className="py-24 bg-ivory">
      <Container className="grid md:grid-cols-2 gap-14 items-center">
        <motion.img
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          src="/images/advocate-office.jpg"
          alt="Advocate Wanjiru Ng'ethe"
          className="rounded-2xl w-full h-[420px] object-cover shadow-soft order-2 md:order-1"
        />
        <motion.div
          variants={fadeUp}
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="order-1 md:order-2"
        >
          <span className="text-forest text-xs font-semibold tracking-[0.2em] uppercase">
            Meet Your Advocate
          </span>
          <h2 className="mt-4 font-display text-3xl md:text-4xl font-semibold text-navy leading-tight">
            Wanjiru Ng&apos;ethe
          </h2>
          <p className="mt-5 text-ink/70 leading-relaxed">
            An Advocate of the High Court of Kenya with over a decade of experience, Wanjiru
            founded the firm on a simple principle: every client deserves clear answers and
            unwavering diligence, whether the matter is a family estate or a commercial contract.
          </p>
          <p className="mt-4 text-ink/70 leading-relaxed">
            Based in Rungiri, she has built a practice rooted in the community she serves —
            combining courtroom experience with genuine, personal client care.
          </p>
          <Button as="a" href="/about" variant="ghostDark" className="mt-7">
            Read Full Profile
          </Button>
        </motion.div>
      </Container>
    </section>
  )
}