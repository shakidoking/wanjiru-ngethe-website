import { motion } from 'framer-motion'
import { FaHandshake, FaClock, FaMapMarkedAlt, FaBalanceScale } from 'react-icons/fa'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { staggerContainer, fadeUp, viewportOnce } from '../../lib/motion'

const reasons = [
  {
    icon: FaBalanceScale,
    title: 'Proven Track Record',
    text: 'Hundreds of matters resolved across property, family, and commercial law.',
  },
  {
    icon: FaClock,
    title: 'Fast, Transparent Response',
    text: 'We respond within 24 hours and keep you informed at every stage.',
  },
  {
    icon: FaMapMarkedAlt,
    title: 'Deep Local Knowledge',
    text: 'Based in Rungiri, with firsthand understanding of Kiambu County land and county matters.',
  },
  {
    icon: FaHandshake,
    title: 'Client-First Approach',
    text: 'Plain-language guidance — never jargon for jargon\u2019s sake.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-sand/50">
      <Container>
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Representation You Can Rely On"
          align="center"
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              custom={i}
              variants={fadeUp}
              className="bg-white rounded-2xl p-7 text-center shadow-soft"
            >
              <div className="w-12 h-12 mx-auto rounded-full bg-navy flex items-center justify-center text-gold mb-5">
                <reason.icon size={18} />
              </div>
              <h3 className="font-display font-semibold text-navy mb-2">{reason.title}</h3>
              <p className="text-sm text-ink/65 leading-relaxed">{reason.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}