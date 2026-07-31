import { motion, useReducedMotion } from 'framer-motion'
import { FaStar, FaPhoneAlt } from 'react-icons/fa'
import Container from '../ui/Container'
import Button from '../ui/Button'
import { contact } from '../../data/contact'

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative bg-navy overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle_at_top_right,white,transparent_60%)]" />
      <Container className="relative grid md:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-gold text-xs font-semibold tracking-[0.25em] uppercase">
            Advocates of the High Court of Kenya
          </span>

          <h1 className="mt-5 font-display text-4xl md:text-5xl lg:text-[3.4rem] font-semibold text-white leading-[1.1] relative inline-block">
            Trusted Counsel for Life&apos;s Most Important Matters
            <svg
              className="absolute left-0 -bottom-2 w-full h-3"
              viewBox="0 0 300 12"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M2 8 C 80 2, 220 2, 298 8"
                fill="none"
                stroke="#C89B3C"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="240"
                strokeDashoffset={reduceMotion ? '0' : '240'}
                className={reduceMotion ? '' : 'animate-draw'}
              />
            </svg>
          </h1>

          <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-xl">
            Serving individuals, families, and businesses in Rungiri and Kiambu County with
            diligent, transparent legal representation — from land transfers to succession,
            family matters, and commercial disputes.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button as="a" href="/contact" variant="primary">
              Book a Consultation
            </Button>
            <Button as="a" href={`tel:${contact.phonePrimaryTel}`} variant="ghost">
              <FaPhoneAlt size={13} /> Call Now
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <div className="flex text-gold gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar key={i} size={15} />
              ))}
            </div>
            <p className="text-white/70 text-sm">
              Rated <span className="text-white font-semibold">5.0</span> on Google by clients across Kiambu
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-sm md:max-w-none"
        >
          <div className="absolute -inset-3 border border-gold/40 rounded-2xl" />
          <img
            src="/images/advocate-office.jpg"
            alt="Advocate Wanjiru Ng'ethe at her desk in the Rungiri office"
            className="relative rounded-2xl object-cover w-full h-[420px] md:h-[480px] shadow-soft"
          />
        </motion.div>
      </Container>
    </section>
  )
}