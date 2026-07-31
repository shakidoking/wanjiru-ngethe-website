import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes, FaChevronDown } from 'react-icons/fa'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Seal from '../ui/Seal'
import { practiceAreas } from '../../data/practiceAreas'

const navLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Insights', to: '/insights' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact', to: '/contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [practiceOpen, setPracticeOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-ivory/90 backdrop-blur-md border-b border-navy/10">
      <Container className="flex items-center justify-between h-20">
        <NavLink to="/" className="flex items-center gap-3 text-navy">
          <Seal size={38} />
          <div className="leading-tight">
            <p className="font-display font-semibold text-lg">Wanjiru Ng'ethe</p>
            <p className="text-[11px] tracking-[0.2em] uppercase text-forest">& Co. Advocates</p>
          </div>
        </NavLink>

        <nav className="hidden lg:flex items-center gap-8">
          <div
            className="relative"
            onMouseEnter={() => setPracticeOpen(true)}
            onMouseLeave={() => setPracticeOpen(false)}
          >
            <button className="flex items-center gap-1.5 text-sm font-medium text-navy hover:text-forest transition-colors">
              Practice Areas <FaChevronDown size={10} />
            </button>
            <AnimatePresence>
              {practiceOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-80 bg-white rounded-xl shadow-soft border border-navy/5 p-3 grid gap-1"
                >
                  {practiceAreas.map((area) => (
                    <NavLink
                      key={area.slug}
                      to={`/practice-areas/${area.slug}`}
                      className="flex items-start gap-3 rounded-lg px-3 py-2.5 hover:bg-sand/60 transition-colors"
                    >
                      <area.icon className="mt-0.5 text-forest shrink-0" size={16} />
                      <span className="text-sm font-medium text-navy">{area.title}</span>
                    </NavLink>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-forest ${
                  isActive ? 'text-forest' : 'text-navy'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button as="a" href="/contact" variant="primary">
            Book a Consultation
          </Button>
        </div>

        <button
          className="lg:hidden text-navy p-2"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <FaBars size={22} />
        </button>
      </Container>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-navy/95 backdrop-blur-sm lg:hidden"
          >
            <div className="flex justify-between items-center px-6 h-20">
              <Seal size={34} className="text-white" />
              <button
                className="text-white p-2"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <FaTimes size={22} />
              </button>
            </div>
            <motion.nav
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col gap-6 px-6 mt-6"
            >
              <p className="text-gold text-xs tracking-[0.2em] uppercase">Practice Areas</p>
              {practiceAreas.map((area) => (
                <NavLink
                  key={area.slug}
                  to={`/practice-areas/${area.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="text-white/90 text-lg font-display"
                >
                  {area.title}
                </NavLink>
              ))}
              <div className="h-px bg-white/15 my-2" />
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className="text-white text-lg font-display"
                >
                  {link.label}
                </NavLink>
              ))}
              <Button as="a" href="/contact" variant="primary" className="mt-4 w-full">
                Book a Consultation
              </Button>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}