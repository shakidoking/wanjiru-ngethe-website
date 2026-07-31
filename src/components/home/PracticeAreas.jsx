import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { practiceAreas } from '../../data/practiceAreas'
import { staggerContainer, fadeUp, viewportOnce } from '../../lib/motion'

export default function PracticeAreas() {
  return (
    <section className="py-24 bg-ivory">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title="Practice Areas Built Around Your Needs"
          subtitle="From land matters to family disputes, our practice is shaped by the everyday legal needs of Rungiri and Kiambu County."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {practiceAreas.map((area, i) => (
            <motion.div key={area.slug} custom={i} variants={fadeUp}>
              <NavLink
                to={`/practice-areas/${area.slug}`}
                className="group flex flex-col h-full rounded-2xl bg-white border border-navy/5 p-7 shadow-soft hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-sand flex items-center justify-center text-forest mb-5">
                  <area.icon size={20} />
                </div>
                <h3 className="font-display text-lg font-semibold text-navy mb-2">{area.title}</h3>
                <p className="text-sm text-ink/65 leading-relaxed flex-1">{area.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest group-hover:gap-3 transition-all">
                  Learn More <FaArrowRight size={12} />
                </span>
              </NavLink>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}