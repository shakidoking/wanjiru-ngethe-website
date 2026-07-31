import { motion } from 'framer-motion'
import { FaGraduationCap, FaBalanceScale, FaUniversity } from 'react-icons/fa'
import { fadeUp, viewportOnce } from '../../lib/motion'
import Container from '../ui/Container'
import Button from '../ui/Button'

const credentials = [
  { icon: FaUniversity, text: 'LLB, University of Nairobi' },
  { icon: FaGraduationCap, text: 'Diploma in Law, Kenya School of Law' },
  { icon: FaBalanceScale, text: 'Admitted Advocate, High Court of Kenya' },
]

export default function AdvocateProfile() {
  return (
    <section className="py-24 bg-ivory">
      <Container className="grid md:grid-cols-2 gap-14 items-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative mx-auto max-w-sm md:max-w-none"
        >
          <div className="absolute -inset-3 border border-gold/40 rounded-2xl" />
          <img
            src="/images/advocate-office.jpg"
            alt="Advocate Wanjiru Ng'ethe"
            className="relative rounded-2xl w-full h-[460px] object-cover shadow-soft"
          />
        </motion.div>

        <motion.div
          variants={fadeUp}
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <span className="text-forest text-xs font-semibold tracking-[0.2em] uppercase">
            Founding Advocate
          </span>
          <h2 className="mt-4 font-display text-3xl md:text-4xl font-semibold text-navy leading-tight">
            Wanjiru Ng&apos;ethe
          </h2>
          <p className="mt-5 text-ink/70 leading-relaxed">
            With over a decade of practice, Wanjiru has represented individuals, families, and
            businesses across Kiambu County in matters ranging from complex land disputes to
            business formation and succession planning.
          </p>
          <p className="mt-4 text-ink/70 leading-relaxed">
            She founded the firm on the belief that quality legal counsel shouldn&apos;t require
            a trip to the city — and that every client deserves to understand exactly where
            their matter stands, at every stage.
          </p>

          <ul className="mt-7 space-y-3">
            {credentials.map((c) => (
              <li key={c.text} className="flex items-center gap-3 text-sm text-navy font-medium">
                <span className="w-9 h-9 rounded-full bg-sand flex items-center justify-center text-forest shrink-0">
                  <c.icon size={15} />
                </span>
                {c.text}
              </li>
            ))}
          </ul>

          <Button as="a" href="/contact" variant="ghostDark" className="mt-8">
            Book a Consultation
          </Button>
        </motion.div>
      </Container>
    </section>
  )
}