import { motion } from 'framer-motion'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { values } from '../../data/values'
import { staggerContainer, fadeUp, viewportOnce } from '../../lib/motion'

export default function CoreValues() {
  return (
    <section className="py-24 bg-sand/50">
      <Container>
        <SectionHeading eyebrow="What Guides Us" title="Our Core Values" align="center" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              custom={i}
              variants={fadeUp}
              className="bg-white rounded-2xl p-7 text-center shadow-soft"
            >
              <div className="w-12 h-12 mx-auto rounded-full bg-navy flex items-center justify-center text-gold mb-5">
                <value.icon size={18} />
              </div>
              <h3 className="font-display font-semibold text-navy mb-2">{value.title}</h3>
              <p className="text-sm text-ink/65 leading-relaxed">{value.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}