import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../lib/motion'
import Container from '../ui/Container'
import Button from '../ui/Button'
import { contact } from '../../data/contact'

export default function CTABanner({
  title = 'Ready to Discuss Your Legal Matter?',
  subtitle = 'Book a confidential consultation with our team today.',
}) {
  return (
    <section className="py-20 bg-forest">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left"
        >
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-white">
              {title}
            </h2>
            <p className="mt-2 text-white/70">{subtitle}</p>
          </div>
          <div className="flex gap-4 shrink-0">
            <Button as="a" href="/contact" variant="primary">
              Book a Consultation
            </Button>
            <Button as="a" href={`tel:${contact.phonePrimaryTel}`} variant="ghost">
              Call Now
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}