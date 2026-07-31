import { motion } from 'framer-motion'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { staggerContainer, fadeUp, viewportOnce } from '../../lib/motion'

const steps = [
  {
    number: '01',
    title: 'Consult',
    text: 'Share the details of your matter in a confidential initial consultation.',
  },
  {
    number: '02',
    title: 'Strategy',
    text: 'We assess your case and outline a clear, practical path forward.',
  },
  {
    number: '03',
    title: 'Resolution',
    text: 'We act decisively on your behalf, keeping you informed until it\u2019s resolved.',
  },
]

export default function Process() {
  return (
    <section className="py-24 bg-navy">
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title="A Clear Path From Consultation to Resolution"
          align="center"
          light
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid md:grid-cols-3 gap-10"
        >
          {steps.map((step, i) => (
            <motion.div key={step.number} custom={i} variants={fadeUp} className="relative">
              <span className="font-display text-6xl font-semibold text-white/10">{step.number}</span>
              <h3 className="font-display text-xl font-semibold text-white -mt-6">{step.title}</h3>
              <p className="mt-3 text-white/65 text-sm leading-relaxed">{step.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}