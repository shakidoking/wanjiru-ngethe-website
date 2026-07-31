import { motion } from 'framer-motion'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { testimonials } from '../../data/testimonials'
import { staggerContainer, fadeUp, viewportOnce } from '../../lib/motion'

export default function Testimonials() {
  return (
    <section className="py-24 bg-sand/50">
      <Container>
        <SectionHeading eyebrow="Client Experiences" title="What Our Clients Say" align="center" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              custom={i}
              variants={fadeUp}
              className="bg-white rounded-2xl p-7 shadow-soft flex flex-col"
            >
              <FaQuoteLeft className="text-gold/50" size={22} />
              <p className="mt-4 text-ink/75 text-sm leading-relaxed flex-1">{t.text}</p>
              <div className="mt-6 flex items-center justify-between">
                <div>
                  <p className="font-display font-semibold text-navy text-sm">{t.name}</p>
                  <p className="text-xs text-ink/50">{t.location}</p>
                </div>
                <div className="flex text-gold gap-0.5">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <FaStar key={idx} size={12} />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}