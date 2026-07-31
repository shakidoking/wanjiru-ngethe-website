import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { insights } from '../../data/insights'
import { staggerContainer, fadeUp, viewportOnce } from '../../lib/motion'

export default function InsightsPreview() {
  return (
    <section className="py-24 bg-ivory">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            eyebrow="Legal Insights"
            title="Guidance From Our Advocates"
            subtitle="Practical explainers on the legal matters that affect our community most."
          />
          <NavLink
            to="/insights"
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-forest shrink-0"
          >
            View All Insights <FaArrowRight size={12} />
          </NavLink>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          {insights.map((post, i) => (
            <motion.div key={post.slug} custom={i} variants={fadeUp}>
              <NavLink
                to={`/insights/${post.slug}`}
                className="group block rounded-2xl border border-navy/5 p-7 h-full bg-white shadow-soft hover:-translate-y-1 transition-transform duration-300"
              >
                <span className="text-xs font-semibold tracking-[0.15em] uppercase text-forest">
                  {post.category}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-navy leading-snug">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm text-ink/65 leading-relaxed">{post.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy group-hover:gap-3 transition-all">
                  Read More <FaArrowRight size={12} />
                </span>
              </NavLink>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}