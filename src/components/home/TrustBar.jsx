import { motion } from 'framer-motion'
import { staggerContainer, fadeUp, viewportOnce } from '../../lib/motion'
import Container from '../ui/Container'

const stats = [
  { value: '15+', label: 'Years Combined Experience' },
  { value: '500+', label: 'Matters Handled' },
  { value: '5.0', label: 'Google Rating' },
  { value: '24hr', label: 'Response Time' },
]

export default function TrustBar() {
  return (
    <section className="bg-forest">
      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10 py-8"
        >
          {stats.map((stat, i) => (
            <motion.div key={stat.label} custom={i} variants={fadeUp} className="text-center px-4">
              <p className="font-display text-3xl md:text-4xl font-semibold text-gold">{stat.value}</p>
              <p className="text-white/70 text-xs md:text-sm mt-1 tracking-wide">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}