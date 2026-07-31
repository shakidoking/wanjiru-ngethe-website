import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../lib/motion'

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`flex flex-col gap-3 max-w-2xl ${alignment}`}
    >
      {eyebrow && (
        <span
          className={`text-xs font-semibold tracking-[0.2em] uppercase ${
            light ? 'text-gold' : 'text-forest'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl md:text-4xl font-semibold leading-tight ${
          light ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base md:text-lg leading-relaxed ${light ? 'text-white/75' : 'text-ink/70'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}