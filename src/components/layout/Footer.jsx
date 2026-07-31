import { NavLink } from 'react-router-dom'
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from 'react-icons/fa'
import Container from '../ui/Container'
import Seal from '../ui/Seal'
import { practiceAreas } from '../../data/practiceAreas'
import { contact } from '../../data/contact'

export default function Footer() {
  return (
    <footer className="bg-navy text-white/80">
      <Container className="py-16 grid gap-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3 text-white mb-4">
            <Seal size={36} />
            <div className="leading-tight">
              <p className="font-display font-semibold">Wanjiru Ng'ethe</p>
              <p className="text-[11px] tracking-[0.2em] uppercase text-gold">& Co. Advocates</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed">
            Trusted legal counsel serving Rungiri, Kiambu County, and greater Nairobi.
          </p>
        </div>

        <div>
          <p className="text-white font-display font-semibold mb-4">Practice Areas</p>
          <ul className="space-y-2.5 text-sm">
            {practiceAreas.map((area) => (
              <li key={area.slug}>
                <NavLink to={`/practice-areas/${area.slug}`} className="hover:text-gold transition-colors">
                  {area.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-white font-display font-semibold mb-4">Firm</p>
          <ul className="space-y-2.5 text-sm">
            <li><NavLink to="/about" className="hover:text-gold transition-colors">About Us</NavLink></li>
            <li><NavLink to="/insights" className="hover:text-gold transition-colors">Insights</NavLink></li>
            <li><NavLink to="/testimonials" className="hover:text-gold transition-colors">Testimonials</NavLink></li>
            <li><NavLink to="/contact" className="hover:text-gold transition-colors">Contact</NavLink></li>
            <li><NavLink to="/privacy-policy" className="hover:text-gold transition-colors">Privacy Policy</NavLink></li>
            <li><NavLink to="/terms" className="hover:text-gold transition-colors">Terms of Use</NavLink></li>
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <p className="text-white font-display font-semibold mb-1">Get in Touch</p>
          <p className="flex items-start gap-2"><FaMapMarkerAlt className="mt-1 text-gold shrink-0" /> {contact.address}</p>
<p className="flex items-center gap-2"><FaPhoneAlt className="text-gold shrink-0" /> {contact.phonePrimary} / {contact.phoneSecondary}</p>
<p className="flex items-center gap-2"><FaEnvelope className="text-gold shrink-0" /> {contact.email}</p>
<p className="flex items-center gap-2"><FaClock className="text-gold shrink-0" /> {contact.hours}</p>
        </div>
      </Container>

      <div className="border-t border-white/10 py-6">
        <Container className="flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/50">
          <p>&copy; {new Date().getFullYear()} Wanjiru Ng'ethe & Co. Advocates. All rights reserved.</p>
          <p>Admitted Advocates of the High Court of Kenya</p>
        </Container>
      </div>
    </footer>
  )
}